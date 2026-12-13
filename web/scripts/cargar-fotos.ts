/**
 * Reemplaza fotos del almacén «place-images» con la misma clave y pone al día, en los registros del
 * gestor que las enlazan, solo sus medidas (`width` y `height`) y, si el plan lo pide, el crédito de
 * las fotos de ciertas piezas (`images[].credit`). Todo lo demás queda idéntico, y el script lo
 * comprueba antes de escribir. No publica: los registros cambiados quedan «en revisión» (un
 * borrador sigue siendo borrador) y se publican desde /admin/publicar.
 *
 * Con la sesión del gestor (GESTOR_EMAIL y GESTOR_PASSWORD de web/.env.local), nunca con
 * service_role. Las fotos de pódcast no guardan medidas ni crédito: de ellas solo cambia el archivo.
 *
 * Con `leyenda` en el plan (p. ej. " · Imagen mejorada con IA"), la añade al final del crédito de cada
 * foto reemplazada: `credit` en las fotos de piezas, `license` en las de lugares y paradas (su línea
 * de crédito es «autor · licencia»). No la repite si ya está.
 *
 * El plan es un JSON fuera del repo:
 *   { "fotos": [{ "clave": "place-images/piezas/x.jpg", "archivo": "/ruta/absoluta/x.jpg" }, …],
 *     "creditos": [{ "pieza": "piece-…", "credito": "Foto cedida al proyecto · Museo de Santa Cruz" }],
 *     "leyenda": " · Imagen mejorada con IA",
 *     "campos": [{ "registro": "site-…", "ruta": "image.focus", "antes": null, "despues": "50% 85%" }] }
 * Todo es opcional. `campos` cambia un campo de texto concreto solo si todavía tiene el valor `antes`
 * (null: no está); sirve para el encuadre de una foto o el crédito de un pódcast, sin subir archivos.
 * Las medidas se leen del propio archivo, no del plan.
 *
 * Uso (desde web/):
 *   npx tsx scripts/cargar-fotos.ts --plan <plan.json>             en seco (por defecto): no escribe ni sube
 *                                                                  nada; deja fuera del repo un informe, una copia
 *                                                                  de los registros y de los archivos actuales
 *   npx tsx scripts/cargar-fotos.ts --plan <plan.json> --aplicar   además sube (quitar + subir, como el importador)
 *                                                                  y escribe los registros, tras guardar las copias
 *     [--salida <carpeta>]   por defecto ~/Documents/visigodos-medios/fotos-cargadas (nunca dentro del repo)
 *
 * Nunca escribe valores de .env.local en la consola ni en el informe.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseRecordData, type RecordKind } from "@/domain/editorial/schema";
import { sameJson } from "@/domain/visit-data";

/* ---------- Opciones ---------- */

function salir(mensaje: string): never {
  console.error(mensaje);
  process.exit(1);
}

const opciones = new Map<string, string | true>();
{
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--aplicar") opciones.set("aplicar", true);
    else if (a === "--plan" || a === "--salida") {
      const valor = args[++i];
      if (!valor || valor.startsWith("--")) salir(`Falta el valor de ${a}.`);
      opciones.set(a.slice(2), valor);
    } else salir(`Opción desconocida: ${a}. Las opciones están al principio de scripts/cargar-fotos.ts.`);
  }
}
const aplicar = opciones.get("aplicar") === true;
const repo = path.resolve(process.cwd(), "..");
if (!opciones.has("plan")) salir("Falta --plan <plan.json>.");
const archivoPlan = path.resolve(String(opciones.get("plan")));
const carpeta = path.resolve(String(opciones.get("salida") ?? path.join(os.homedir(), "Documents/visigodos-medios/fotos-cargadas")));
for (const p of [carpeta, archivoPlan]) if (p === repo || p.startsWith(repo + path.sep)) salir(`${p}: tiene que quedar fuera del repositorio.`);

if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");

/* ---------- Plan ---------- */

interface Plan {
  fotos?: { clave: string; archivo: string }[];
  creditos?: { pieza: string; credito: string }[];
  /** Appended to the end of the credit of every replaced photo, e.g. " · Imagen mejorada con IA". */
  leyenda?: string;
  /**
   * Explicit changes of one text field of a record (e.g. a photo's `image.focus`, a podcast's
   * `podcasts[0].credit`): written only if the field still holds `antes` (null: absent).
   */
  campos?: { registro: string; ruta: string; antes: string | null; despues: string }[];
}
const plan = JSON.parse(fs.readFileSync(archivoPlan, "utf8")) as Plan;
const BUCKET = "place-images";

interface Foto {
  clave: string; // place-images/…
  objeto: string; // … (dentro del almacén)
  archivo: string;
  bytes: number;
  width: number;
  height: number;
}

async function leerFotos(): Promise<Foto[]> {
  const sharp = (await import("sharp")).default;
  const errores: string[] = [];
  const fotos: Foto[] = [];
  const vistas = new Set<string>();
  for (const f of plan.fotos ?? []) {
    if (!f.clave?.startsWith(`${BUCKET}/`)) errores.push(`${f.clave}: la clave tiene que empezar por ${BUCKET}/.`);
    else if (vistas.has(f.clave)) errores.push(`${f.clave}: repetida en el plan.`);
    else if (!fs.existsSync(f.archivo)) errores.push(`${f.clave}: no existe ${f.archivo}.`);
    else {
      const m = await sharp(f.archivo).metadata();
      if (m.format !== "jpeg" || !m.width || !m.height) errores.push(`${f.clave}: ${f.archivo} no es un JPEG.`);
      else if (m.orientation && m.orientation !== 1) errores.push(`${f.clave}: ${f.archivo} lleva orientación EXIF; las medidas no serían las que se ven.`);
      else fotos.push({ clave: f.clave, objeto: f.clave.slice(BUCKET.length + 1), archivo: f.archivo, bytes: fs.statSync(f.archivo).size, width: m.width, height: m.height });
    }
    vistas.add(f.clave);
  }
  if (errores.length) salir(`El plan tiene errores; no se lee el gestor:\n- ${errores.join("\n- ")}`);
  return fotos;
}

/* ---------- Gestor ---------- */

interface Fila {
  kind: RecordKind;
  id: string;
  status: string;
  rev: number;
  retire: boolean;
  data: Record<string, unknown>;
}

async function sesion() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const email = process.env.GESTOR_EMAIL;
  const password = process.env.GESTOR_PASSWORD;
  if (!url || !key || !email || !password) {
    salir("Faltan en web/.env.local NEXT_PUBLIC_SUPABASE_URL, la clave pública (PUBLISHABLE o ANON), GESTOR_EMAIL o GESTOR_PASSWORD.");
  }
  if (key.startsWith("sb_secret_")) salir("La clave de .env.local es secreta: este script solo usa la pública y la sesión del gestor.");
  const { createClient } = await import("@supabase/supabase-js");
  const db = createClient(url, key, { auth: { persistSession: false } });
  const login = await db.auth.signInWithPassword({ email, password });
  if (login.error) salir(`No se pudo iniciar sesión con el usuario del gestor: ${login.error.message}`);
  return db;
}

/* ---------- Cambios en los registros ---------- */

/** The store key a public URL points to ("place-images/…"), or undefined. */
function claveDe(src: string): string | undefined {
  const tras = src.split("?")[0].split("/storage/v1/object/public/")[1];
  return tras ? decodeURIComponent(tras) : undefined;
}

interface Recorrido {
  porClave: Map<string, Foto>;
  leyenda: string;
  medidas: string[];
  creditos: string[];
  enlazadas: Set<string>;
  /** Replaced photos with no credit field to carry the legend (podcast images: {src, alt}). */
  sinCredito: Set<string>;
}

/**
 * Sets the size of every image the plan replaces and appends the legend to the end of its credit:
 * `credit` in piece photos, `license` in place and stop photos (their credit line is
 * "author · license"). Collects the paths changed and the keys linked.
 */
function conMedidas(data: unknown, r: Recorrido, ruta: string): unknown {
  if (Array.isArray(data)) return data.map((v, i) => conMedidas(v, r, `${ruta}[${i}]`));
  if (!data || typeof data !== "object") return data;
  const o = data as Record<string, unknown>;
  const copia: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(o)) copia[k] = conMedidas(v, r, ruta ? `${ruta}.${k}` : k);
  const clave = typeof o.src === "string" ? claveDe(o.src) : undefined;
  const foto = clave ? r.porClave.get(clave) : undefined;
  if (!foto) return copia;
  r.enlazadas.add(foto.clave);
  // Podcast images ({src, alt}) carry no size: only their file changes.
  if (typeof o.width === "number" && typeof o.height === "number") {
    if (o.width !== foto.width) r.medidas.push(`${ruta}.width`);
    if (o.height !== foto.height) r.medidas.push(`${ruta}.height`);
    copia.width = foto.width;
    copia.height = foto.height;
  }
  if (r.leyenda) {
    const campo = typeof o.credit === "string" ? "credit" : typeof o.license === "string" ? "license" : undefined;
    if (!campo) r.sinCredito.add(foto.clave);
    else if (!String(o[campo]).endsWith(r.leyenda)) {
      copia[campo] = `${String(o[campo])}${r.leyenda}`;
      r.creditos.push(`${ruta}.${campo}`);
    }
  }
  return copia;
}

/** "podcasts[0].credit" → ["podcasts", 0, "credit"]. */
function pasos(ruta: string): (string | number)[] {
  return ruta.split(".").flatMap((parte) => {
    const m = /^([^[\]]+)((?:\[\d+\])*)$/.exec(parte);
    if (!m) throw new Error(`Ruta no válida: ${ruta}`);
    return [m[1], ...[...m[2].matchAll(/\[(\d+)\]/g)].map((x) => Number(x[1]))];
  });
}

function leer(data: unknown, ruta: string): unknown {
  return pasos(ruta).reduce<unknown>((v, k) => (v && typeof v === "object" ? (v as Record<string | number, unknown>)[k] : undefined), data);
}

/** A copy of `data` with the field at `ruta` set (its parents must exist). */
function escribir(data: unknown, camino: (string | number)[], valor: unknown): unknown {
  const [k, ...resto] = camino;
  if (Array.isArray(data) && typeof k === "number" && k < data.length) return data.map((v, i) => (i === k ? (resto.length ? escribir(v, resto, valor) : valor) : v));
  if (data && typeof data === "object" && !Array.isArray(data) && typeof k === "string") {
    const o = data as Record<string, unknown>;
    if (resto.length && !(k in o)) throw new Error(`No existe «${k}»`);
    return { ...o, [k]: resto.length ? escribir(o[k], resto, valor) : valor };
  }
  throw new Error(`No existe «${String(k)}»`);
}

/** Leaf paths where two JSON values differ (object key order ignored). */
function diferencias(a: unknown, b: unknown, ruta = ""): string[] {
  if (sameJson(a, b)) return [];
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.flatMap((v, i) => diferencias(v, b[i], `${ruta}[${i}]`));
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    const ka = a as Record<string, unknown>;
    const kb = b as Record<string, unknown>;
    return [...new Set([...Object.keys(ka), ...Object.keys(kb)])].flatMap((k) => diferencias(ka[k], kb[k], ruta ? `${ruta}.${k}` : k));
  }
  return [ruta || "(todo)"];
}

function sello(): string {
  return new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
}

const kB = (n: number) => `${Math.round(n / 1024)} kB`;

/* ---------- Programa ---------- */

async function main() {
  const fotos = await leerFotos();
  const porClave = new Map(fotos.map((f) => [f.clave, f]));
  const creditos = new Map((plan.creditos ?? []).map((c) => [c.pieza, c.credito]));
  const leyenda = plan.leyenda ?? "";
  const db = await sesion();

  const lectura = await db.from("content_records").select("kind,id,status,rev,retire,data").in("kind", ["site", "stop", "piece"]);
  if (lectura.error) salir(`No se pudieron leer los registros: ${lectura.error.message}`);
  const filas = ((lectura.data ?? []) as Fila[]).filter((f) => f.status !== "retired" && !f.retire);

  const campos = plan.campos ?? [];
  const faltanRegistros = [...new Set(campos.map((c) => c.registro))].filter((id) => !filas.some((f) => f.id === id));
  if (faltanRegistros.length) salir(`Estos registros del plan no están en el gestor (o están retirados): ${faltanRegistros.join(", ")}. No se hace nada.`);
  const faltanPiezas = [...creditos.keys()].filter((id) => !filas.some((f) => f.kind === "piece" && f.id === id));
  if (faltanPiezas.length) salir(`Estas piezas del plan no están en el gestor (o están retiradas): ${faltanPiezas.join(", ")}. No se hace nada.`);

  interface Cambio {
    fila: Fila;
    despues: Record<string, unknown>;
    medidas: string[];
    credito: string[];
    textos: string[];
    otros: string[];
    errores: string[];
  }
  const cambios: Cambio[] = [];
  const enlazadas = new Set<string>();
  const sinCredito = new Set<string>();
  for (const fila of filas) {
    // The piece's new base credit first, then the legend at its end.
    let base = fila.data;
    const credito: string[] = [];
    const nuevo = creditos.get(fila.id);
    if (nuevo && fila.kind === "piece" && Array.isArray(base.images)) {
      base = {
        ...base,
        images: (base.images as Record<string, unknown>[]).map((img, i) => {
          if (img.credit !== nuevo) credito.push(`images[${i}].credit`);
          return { ...img, credit: nuevo };
        }),
      };
    }
    const r: Recorrido = { porClave, leyenda, medidas: [], creditos: [], enlazadas, sinCredito };
    let despues = conMedidas(base, r, "") as Record<string, unknown>;
    // Explicit field changes, only over the value the plan expects to find.
    const textos: string[] = [];
    const erroresCampos: string[] = [];
    for (const c of campos.filter((c) => c.registro === fila.id)) {
      const actual = leer(fila.data, c.ruta);
      // Already applied (a second run): nothing to change.
      if (actual === c.despues) continue;
      if ((actual ?? null) !== c.antes) {
        erroresCampos.push(`${c.ruta} vale ${JSON.stringify(actual ?? null)}, no ${JSON.stringify(c.antes)}`);
        continue;
      }
      try {
        despues = escribir(despues, pasos(c.ruta), c.despues) as Record<string, unknown>;
        textos.push(c.ruta);
      } catch (e) {
        erroresCampos.push(`${c.ruta}: ${(e as Error).message}`);
      }
    }
    // Only what really differs from the stored record counts (a base credit set and then given the
    // legend again ends where it already was).
    const reales = diferencias(fila.data, despues);
    const medidas = r.medidas.filter((p) => reales.includes(p));
    credito.push(...r.creditos.filter((p) => !credito.includes(p)));
    credito.splice(0, credito.length, ...credito.filter((p) => reales.includes(p)));
    if (!reales.length && !erroresCampos.length) continue;
    const permitidas = new Set([...medidas, ...credito, ...textos]);
    const otros = reales.filter((p) => !permitidas.has(p));
    const check = parseRecordData(fila.kind, despues);
    const errores = [...erroresCampos, ...(check.ok ? [] : check.errors.map((e) => `${e.path}: ${e.message}`))];
    cambios.push({ fila, despues, medidas, credito, textos: textos.filter((p) => reales.includes(p)), otros, errores });
  }
  const sinEnlace = fotos.filter((f) => !enlazadas.has(f.clave)).map((f) => f.clave);

  // Copies first: the records as they are, and the files the plan replaces ("wx": never over an earlier copy).
  fs.mkdirSync(carpeta, { recursive: true });
  const marca = sello();
  const copia = path.join(carpeta, `copia-registros-${marca}.json`);
  fs.writeFileSync(copia, JSON.stringify(cambios.map((c) => c.fila), null, 2) + "\n", { flag: "wx" });
  const copiaArchivos = path.join(carpeta, `archivos-antes-${marca}`);
  const antes = new Map<string, { bytes: number; width?: number; height?: number }>();
  const sharp = (await import("sharp")).default;
  const noEsta: string[] = [];
  for (const f of fotos) {
    const { data, error } = await db.storage.from(BUCKET).download(f.objeto);
    if (error || !data) {
      noEsta.push(f.clave);
      continue;
    }
    const buf = Buffer.from(await data.arrayBuffer());
    const destino = path.join(copiaArchivos, f.objeto);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, buf, { flag: "wx" });
    const m = await sharp(buf).metadata();
    antes.set(f.clave, { bytes: buf.length, width: m.width, height: m.height });
  }

  const lineas: string[] = [];
  lineas.push(`# Fotos: ${aplicar ? "aplicación" : "informe en seco"} (${new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" })}, hora de Madrid)`);
  lineas.push("");
  lineas.push(`Plan: \`${archivoPlan}\`. Copia de los ${cambios.length} registros que cambian: \`${copia}\`. Copia de los archivos actuales: \`${copiaArchivos}\`.`);
  lineas.push("");
  lineas.push("Solo cambian el archivo (misma clave), `width` y `height` de cada foto que lo enlaza, el crédito base de las piezas del plan (`images[].credit`) y, si el plan trae leyenda, el final del crédito (`credit` o `license`).");
  lineas.push("");
  lineas.push("## Archivos");
  lineas.push("");
  lineas.push("| Clave | Ahora | Nuevo | Diferencia |");
  lineas.push("|---|---|---|---|");
  let total = 0;
  for (const f of fotos) {
    const a = antes.get(f.clave);
    if (a) total += f.bytes - a.bytes;
    lineas.push(`| \`${f.clave}\` | ${a ? `${a.width}×${a.height}, ${kB(a.bytes)}` : "**no está en el almacén**"} | ${f.width}×${f.height}, ${kB(f.bytes)} | ${a ? `${f.bytes - a.bytes >= 0 ? "+" : ""}${kB(f.bytes - a.bytes)}` : "—"} |`);
  }
  lineas.push(`| **Total** | | | ${total >= 0 ? "+" : ""}${kB(total)} |`);
  lineas.push("");
  lineas.push("## Registros");
  lineas.push("");
  lineas.push("| Registro | Estado | Medidas | Crédito | Campos del plan | Otros campos cambiados | Reglas del gestor |");
  lineas.push("|---|---|---|---|---|---|---|");
  for (const c of cambios) {
    lineas.push(
      `| ${c.fila.kind} \`${c.fila.id}\` (rev ${c.fila.rev}) | ${c.fila.status} | ${c.medidas.join(", ") || "—"} | ${c.credito.join(", ") || "—"} | ${c.textos.join(", ") || "—"} | ${c.otros.length ? `**${c.otros.join(", ")}**` : "ninguno"} | ${c.errores.length ? `**${c.errores.join("; ")}**` : "cumple"} |`,
    );
  }

  if (campos.length) {
    lineas.push("");
    lineas.push("## Campos del plan");
    lineas.push("");
    lineas.push("| Registro | Campo | Antes | Después |");
    lineas.push("|---|---|---|---|");
    for (const c of campos) lineas.push(`| \`${c.registro}\` | \`${c.ruta}\` | ${c.antes ?? "—"} | ${c.despues} |`);
  }

  if (leyenda) {
    lineas.push("");
    lineas.push(`## Leyenda «${leyenda.replace(/^ · /, "")}»`);
    lineas.push("");
    lineas.push(
      sinCredito.size
        ? `Estas fotos no tienen campo de crédito (fotos de pódcast: solo \`src\` y \`alt\`): cambia su archivo, pero la leyenda no se puede poner. ${[...sinCredito].map((c) => `\`${c}\``).join(", ")}.`
        : "Todas las fotos reemplazadas tienen campo de crédito.",
    );
  }

  const malos = cambios.filter((c) => c.otros.length || c.errores.length);
  const problemas = [
    ...(malos.length ? [`registros con otros cambios o fuera de las reglas: ${malos.map((c) => c.fila.id).join(", ")}`] : []),
    ...(noEsta.length ? [`claves que no están en el almacén (el plan solo reemplaza): ${noEsta.join(", ")}`] : []),
    ...(sinEnlace.length ? [`fotos que ningún registro en uso enlaza: ${sinEnlace.join(", ")}`] : []),
  ];
  lineas.push("");
  lineas.push("## Comprobación automática");
  lineas.push("");
  lineas.push(
    problemas.length
      ? `**Falla**: ${problemas.join("; ")}. No se sube ni se escribe nada.`
      : `Correcta: ${fotos.length} archivos que ya están en el almacén y algún registro enlaza; en ${cambios.length} registros solo cambian medidas, créditos y los campos del plan, y todos cumplen las reglas del gestor.`,
  );

  const resultado: string[] = [];
  if (aplicar && !problemas.length) {
    // Files first (as the importer does: remove, then upload with the same key); records after, so a
    // record never states the size of a file that is not there yet.
    let fallo = false;
    for (const f of fotos) {
      const bucket = db.storage.from(BUCKET);
      const quitar = await bucket.remove([f.objeto]);
      if (quitar.error) {
        resultado.push(`- ${f.clave}: no se pudo quitar (${quitar.error.message}). Se detiene aquí; nada más se ha tocado.`);
        fallo = true;
        break;
      }
      const { error } = await bucket.upload(f.objeto, fs.readFileSync(f.archivo), { contentType: "image/jpeg", upsert: false });
      if (error) {
        resultado.push(`- ${f.clave}: quitado pero no subido (${error.message}). Se detiene aquí: vuelve a subir la copia de ${copiaArchivos}.`);
        fallo = true;
        break;
      }
      resultado.push(`- ${f.clave}: reemplazado (${kB(f.bytes)}).`);
    }
    if (!fallo) {
      for (const c of cambios) {
        const status = c.fila.status === "draft" ? "draft" : "review";
        const { data, error } = await db
          .from("content_records")
          .update({ data: c.despues, status })
          .eq("kind", c.fila.kind)
          .eq("id", c.fila.id)
          .eq("rev", c.fila.rev)
          .select("id,status,rev")
          .maybeSingle<{ id: string; status: string; rev: number }>();
        if (error) {
          resultado.push(`- ${c.fila.id}: error, ${error.message}. Se detiene aquí.`);
          break;
        }
        if (!data) {
          resultado.push(`- ${c.fila.id}: alguien lo cambió mientras tanto (rev ${c.fila.rev}); no se escribe. Se detiene aquí.`);
          break;
        }
        resultado.push(`- ${c.fila.id}: escrito, queda «${data.status}» (rev ${data.rev}).`);
      }
    }
    lineas.push("");
    lineas.push("## Escritura");
    lineas.push("");
    lineas.push(...resultado);
  }

  const informe = path.join(carpeta, `informe-${aplicar ? "aplicado" : "en-seco"}-${marca}.md`);
  fs.writeFileSync(informe, lineas.join("\n") + "\n", { flag: "wx" });

  console.log(`${aplicar ? "Aplicación" : "En seco: no se ha subido ni escrito nada"}.`);
  console.log(`Archivos: ${fotos.length} (diferencia total ${total >= 0 ? "+" : ""}${kB(total)}); registros que cambian: ${cambios.length} (${cambios.map((c) => `${c.fila.id} ${c.fila.status}`).join(", ")}).`);
  if (leyenda) console.log(`Leyenda: ${cambios.reduce((n, c) => n + c.credito.length, 0)} créditos cambian; fotos sin campo de crédito (solo cambia el archivo): ${sinCredito.size}.`);
  if (campos.length) console.log(`Campos del plan: ${cambios.reduce((n, c) => n + c.textos.length, 0)} de ${campos.length} cambian.`);
  console.log(problemas.length ? `Comprobación: FALLA. ${problemas.join("; ")}.` : "Comprobación: solo cambian medidas, créditos y los campos del plan; todo cumple las reglas del gestor.");
  if (resultado.length) console.log(resultado.join("\n"));
  console.log(`Informe: ${informe}`);
  console.log(`Copias: ${copia} y ${copiaArchivos}`);
  if (problemas.length || resultado.some((r) => !/reemplazado|escrito/.test(r))) process.exit(1);
}

main().catch((e) => salir(`Error: ${(e as Error).message}`));
