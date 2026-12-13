/**
 * Carga los datos de visita de contenidos/datos-de-visita.json (horario semanal, teléfono,
 * dirección y nota de visita) en los lugares del gestor (docs/DATOS-VISITA.md).
 *
 * Con la sesión del gestor (GESTOR_EMAIL y GESTOR_PASSWORD de web/.env.local), nunca con
 * service_role. De cada lugar lee el registro actual y cambia solo `hours`, `phone` y `address`;
 * todo lo demás queda idéntico, y el script lo comprueba antes de escribir. No publica: los
 * lugares cambiados quedan «en revisión» y se publican desde /admin/publicar.
 *
 * Uso (desde web/):
 *   npx tsx scripts/cargar-datos-visita.ts             en seco (por defecto): no escribe nada; deja fuera del
 *                                                      repo un informe con el antes y el después y una copia
 *                                                      de los registros como están hoy
 *   npx tsx scripts/cargar-datos-visita.ts --aplicar   además escribe, tras guardar la copia
 *     [--datos <archivo.json>]   por defecto ../contenidos/datos-de-visita.json
 *     [--salida <carpeta>]       por defecto ~/Documents/visigodos-medios/datos-de-visita (nunca dentro del repo)
 *
 * Nunca escribe valores de .env.local en la consola ni en el informe.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseRecordData } from "@/domain/editorial/schema";
import type { OpeningInfo } from "@/domain/types";
import { changedOutsideVisit, normalizeVisit, sameJson, VISIT_FIELDS, withVisit, type VisitEntry, type VisitFields } from "@/domain/visit-data";
import { hoursStatusLabel, weeklyRows } from "@/lib/hours";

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
    else if (a === "--datos" || a === "--salida") {
      const valor = args[++i];
      if (!valor || valor.startsWith("--")) salir(`Falta el valor de ${a}.`);
      opciones.set(a.slice(2), valor);
    } else salir(`Opción desconocida: ${a}. Las opciones están al principio de scripts/cargar-datos-visita.ts.`);
  }
}
const aplicar = opciones.get("aplicar") === true;
const repo = path.resolve(process.cwd(), "..");
const archivoDatos = path.resolve(String(opciones.get("datos") ?? path.join(repo, "contenidos/datos-de-visita.json")));
const carpeta = path.resolve(String(opciones.get("salida") ?? path.join(os.homedir(), "Documents/visigodos-medios/datos-de-visita")));
if (carpeta === repo || carpeta.startsWith(repo + path.sep)) salir("La salida tiene que quedar fuera del repositorio.");

if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");

/* ---------- Datos ---------- */

const crudo = JSON.parse(fs.readFileSync(archivoDatos, "utf8")) as Record<string, unknown>;
const entradas = new Map<string, VisitFields>();
const fuentes = new Map<string, string>();
const erroresDatos: string[] = [];
for (const [slug, valor] of Object.entries(crudo)) {
  if (slug.startsWith("_")) continue;
  try {
    entradas.set(slug, normalizeVisit(valor as VisitEntry));
    fuentes.set(slug, (valor as VisitEntry).fuente);
  } catch (e) {
    erroresDatos.push(`- ${slug}: ${(e as Error).message}`);
  }
}
if (erroresDatos.length) salir(`El archivo de datos tiene errores; no se lee el gestor:\n${erroresDatos.join("\n")}`);

/* ---------- Gestor ---------- */

interface Fila {
  kind: string;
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

/* ---------- Informe ---------- */

function horarioEnTexto(h: OpeningInfo | undefined): string {
  if (!h) return "—";
  const filas = weeklyRows(h).map((r) => `${r.days} ${r.text}`);
  return [hoursStatusLabel(h), ...filas].join("; ");
}

function celda(texto: string | undefined): string {
  return (texto ?? "—").replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function sello(): string {
  return new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
}

/* ---------- Programa ---------- */

async function main() {
  const db = await sesion();
  const lectura = await db.from("content_records").select("kind,id,status,rev,retire,data").eq("kind", "site");
  if (lectura.error) salir(`No se pudieron leer los lugares: ${lectura.error.message}`);
  const filas = (lectura.data ?? []) as Fila[];
  const enUso = filas.filter((f) => f.status !== "retired" && !f.retire);
  const porSlug = new Map(enUso.map((f) => [String(f.data.slug), f]));

  const faltan = [...entradas.keys()].filter((slug) => !porSlug.has(slug));
  if (faltan.length) salir(`Estos lugares del archivo no están en el gestor (o están retirados): ${faltan.join(", ")}. No se escribe nada.`);

  fs.mkdirSync(carpeta, { recursive: true });
  const marca = sello();
  const copia = path.join(carpeta, `copia-lugares-${marca}.json`);
  // "wx": never over an earlier copy (the one taken before writing is the one that matters).
  fs.writeFileSync(copia, JSON.stringify(enUso, null, 2) + "\n", { flag: "wx" });

  interface Cambio {
    fila: Fila;
    despues: Record<string, unknown>;
    cambia: boolean;
    otros: string[];
    errores: string[];
  }
  const cambios: Cambio[] = [];
  for (const [slug, campos] of entradas) {
    const fila = porSlug.get(slug)!;
    const despues = withVisit(fila.data, campos);
    const otros = changedOutsideVisit(fila.data, despues);
    const check = parseRecordData("site", despues);
    const errores = check.ok ? [] : check.errors.map((e) => `${e.path}: ${e.message}`);
    const cambia = VISIT_FIELDS.some((k) => !sameJson(fila.data[k], despues[k]));
    cambios.push({ fila, despues, cambia, otros, errores });
  }
  const sinDatos = enUso.filter((f) => !entradas.has(String(f.data.slug)));

  const lineas: string[] = [];
  lineas.push(`# Datos de visita: ${aplicar ? "aplicación" : "informe en seco"} (${new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" })}, hora de Madrid)`);
  lineas.push("");
  lineas.push(`Datos: \`${path.relative(repo, archivoDatos)}\`. Copia de los ${enUso.length} lugares del gestor como estaban: \`${copia}\`.`);
  lineas.push("");
  lineas.push("Solo cambian `hours` (horario y nota de visita), `phone` y `address`. Un teléfono o una dirección que el archivo no trae se queda como está.");
  lineas.push("");
  lineas.push("## Resumen");
  lineas.push("");
  lineas.push("| Lugar | Estado en el gestor | Horario resultante | Nota de visita | Teléfono | Dirección | ¿Cambia? | Otros campos cambiados |");
  lineas.push("|---|---|---|---|---|---|---|---|");
  for (const c of cambios) {
    const d = c.despues;
    lineas.push(
      `| ${celda(String(d.name))} | ${c.fila.status} | ${celda(horarioEnTexto(d.hours as OpeningInfo))} | ${celda((d.hours as OpeningInfo).note)} | ${celda(d.phone as string | undefined)} | ${celda(d.address as string | undefined)} | ${c.cambia ? "sí" : "no"} | ${c.otros.length ? `**${c.otros.join(", ")}**` : "ninguno"} |`,
    );
  }
  for (const f of sinDatos) lineas.push(`| ${celda(String(f.data.name))} | ${f.status} | sin datos: no se toca | | | | no | ninguno |`);
  lineas.push("");
  lineas.push("## Lugar por lugar");
  for (const c of cambios) {
    const a = c.fila.data;
    const d = c.despues;
    lineas.push("");
    lineas.push(`### ${String(d.name)} (\`${String(d.slug)}\`, ${c.fila.id}, rev ${c.fila.rev}, ${c.fila.status})`);
    lineas.push("");
    lineas.push(`Fuente: ${fuentes.get(String(d.slug))}`);
    lineas.push("");
    lineas.push(`- Horario antes: ${horarioEnTexto(a.hours as OpeningInfo)}`);
    lineas.push(`- Horario después: ${horarioEnTexto(d.hours as OpeningInfo)}`);
    lineas.push(`- Nota antes: ${(a.hours as OpeningInfo | undefined)?.note ?? "—"}`);
    lineas.push(`- Nota después: ${(d.hours as OpeningInfo).note ?? "—"}`);
    lineas.push(`- Teléfono: ${String(a.phone ?? "—")} → ${String(d.phone ?? "—")}`);
    lineas.push(`- Dirección: ${String(a.address ?? "—")} → ${String(d.address ?? "—")}`);
    lineas.push(`- Comprobación: otros campos cambiados: ${c.otros.length ? c.otros.join(", ") : "ninguno"}; reglas del gestor: ${c.errores.length ? c.errores.join("; ") : "cumple"}.`);
    lineas.push("");
    lineas.push("```json");
    lineas.push(`antes:   ${JSON.stringify({ hours: a.hours, phone: a.phone, address: a.address })}`);
    lineas.push(`después: ${JSON.stringify({ hours: d.hours, phone: d.phone, address: d.address })}`);
    lineas.push("```");
  }

  const malos = cambios.filter((c) => c.otros.length || c.errores.length);
  const aCambiar = cambios.filter((c) => c.cambia);
  lineas.push("");
  lineas.push("## Comprobación automática");
  lineas.push("");
  lineas.push(
    malos.length
      ? `**Falla en ${malos.length} lugares**: ${malos.map((c) => String(c.despues.slug)).join(", ")}. No se escribe nada.`
      : `Correcta: en los ${cambios.length} lugares con datos, ningún campo fuera de horario, teléfono y dirección cambia, y todos cumplen las reglas del gestor.`,
  );

  const resultado: string[] = [];
  if (aplicar && !malos.length) {
    for (const c of aCambiar) {
      const { data, error } = await db
        .from("content_records")
        .update({ data: c.despues, status: "review" })
        .eq("kind", "site")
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
    lineas.push("");
    lineas.push("## Escritura");
    lineas.push("");
    lineas.push(...resultado);
  }

  const informe = path.join(carpeta, `informe-${aplicar ? "aplicado" : "en-seco"}-${marca}.md`);
  fs.writeFileSync(informe, lineas.join("\n") + "\n", { flag: "wx" });

  console.log(`${aplicar ? "Aplicación" : "En seco: no se ha escrito nada en el gestor"}.`);
  console.log(`Lugares en el gestor: ${enUso.length}; con datos: ${cambios.length}; cambian: ${aCambiar.length}; sin datos (no se tocan): ${sinDatos.map((f) => f.data.name).join(", ") || "ninguno"}.`);
  console.log(malos.length ? `Comprobación: FALLA en ${malos.map((c) => c.despues.slug).join(", ")}.` : "Comprobación: ningún otro campo cambia; todo cumple las reglas del gestor.");
  if (resultado.length) console.log(resultado.join("\n"));
  console.log(`Informe: ${informe}`);
  console.log(`Copia: ${copia}`);
  if (malos.length || resultado.some((r) => !r.includes("escrito"))) process.exit(1);
}

main().catch((e) => salir(`Error: ${(e as Error).message}`));
