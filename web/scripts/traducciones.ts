/**
 * Traducciones del contenido (docs/TRADUCCIONES.md), pensadas para gastar pocos tokens: el texto se
 * extrae una vez en trozos pequeños, quien traduce solo lee un trozo y escribe su resultado, y este
 * script lo comprueba y lo une. Nada se publica: las traducciones entran como «traducción
 * automática» (nota visible, el original en español sigue mandando) cuando se ejecuta el importador.
 *
 *   npx tsx scripts/traducciones.ts estado [--publicado]
 *   npx tsx scripts/traducciones.ts extraer <idioma|todos> [--trozo 12000] [--publicado]
 *   npx tsx scripts/traducciones.ts unir [--publicado]
 *
 * Con --publicado se trabaja sobre la última versión publicada (Supabase, con la clave publicable de
 * .env.local) en lugar de contenidos/salida/catalogo.json: las traducciones casan entonces con lo que
 * ven los visitantes.
 *
 * Trabajo: contenidos/traducciones/trabajo/<idioma>-<n>.json (entrada) y <idioma>-<n>.out.json
 * (salida, misma forma con los textos traducidos). Resultado: src/data/translations/<idioma>.json,
 * que la app incorpora sola al catálogo publicado (src/data/translation-overlay.ts).
 */
import fs from "node:fs";
import path from "node:path";
import { sourceFingerprint, TRANSLATION_LOCALES, translatablePaths, type TranslatableKind } from "@/domain/content-i18n";
import { SOURCE_STAMP, sourceTexts, withTranslations, type SourceTexts } from "@/domain/content-translations";
import type { Catalog } from "@/domain/types";
import { leerJson, traduccionesDir } from "./traducciones-lib";

const contenidos = path.resolve(__dirname, "..", "..", "contenidos");
const catalogFile = path.join(contenidos, "salida", "catalogo.json");
const dir = traduccionesDir();
const trabajo = path.join(contenidos, "traducciones", "trabajo");

const argv = process.argv.slice(2);
const publicado = argv.includes("--publicado");
const [command = "estado", target = "todos", ...rest] = argv.filter((a) => a !== "--publicado");
const chunkChars = Number(rest[rest.indexOf("--trozo") + 1]) || 12000;

type Idioma = (typeof TRANSLATION_LOCALES)[number];

let loaded: Catalog | null = null;

function catalog(): Catalog {
  if (!loaded) throw new Error("Catálogo sin cargar");
  return loaded;
}

/** Public Supabase settings from the environment or web/.env.local (the publishable key only). */
function supabasePublic(): { url: string; key: string } {
  const envFile = path.resolve(__dirname, "..", ".env.local");
  const fromFile = fs.existsSync(envFile)
    ? Object.fromEntries(
        fs
          .readFileSync(envFile, "utf8")
          .split(/\r?\n/)
          .filter((l) => l.includes("=") && !l.trimStart().startsWith("#"))
          .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
      )
    : {};
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? fromFile.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? fromFile.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Faltan NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para --publicado.");
  return { url, key };
}

async function cargar(): Promise<Catalog> {
  if (!publicado) {
    if (!fs.existsSync(catalogFile)) throw new Error("Falta contenidos/salida/catalogo.json: ejecuta antes el importador.");
    return JSON.parse(fs.readFileSync(catalogFile, "utf8")) as Catalog;
  }
  const { url, key } = supabasePublic();
  const res = await fetch(`${url}/rest/v1/catalog_snapshots?select=version,catalog&order=version.desc&limit=1`, { headers: { apikey: key } });
  if (!res.ok) throw new Error(`No se pudo leer la versión publicada: HTTP ${res.status}`);
  const rows = (await res.json()) as { version: number; catalog: Catalog }[];
  if (rows.length === 0) throw new Error("No hay ninguna versión publicada.");
  console.log(`Versión publicada ${rows[0].version}`);
  return rows[0].catalog;
}

function idiomas(): Idioma[] {
  if (target === "todos") return [...TRANSLATION_LOCALES];
  if (!(TRANSLATION_LOCALES as readonly string[]).includes(target)) throw new Error(`Idioma desconocido: ${target} (${TRANSLATION_LOCALES.join(", ")}, todos)`);
  return [target as Idioma];
}

/** The record of `key` ("kind:id") in the catalog. */
function recordOf(cat: Catalog, key: string): { kind: TranslatableKind; record: unknown } | null {
  const [kind, id] = key.split(":") as [TranslatableKind, string];
  if (kind === "showcase") return { kind, record: cat.showcase };
  const collection = { site: cat.sites, stop: cat.stops, claim: cat.claims, story: cat.stories, route: cat.routes, piece: cat.pieces, service: cat.services }[kind];
  const record = (collection as { id: string }[] | undefined)?.find((r) => r.id === id);
  return record ? { kind, record } : null;
}

/** Keys whose translation into `locale` is missing or was made from older Spanish text. */
function pendientes(cat: Catalog, texts: SourceTexts, locale: string): string[] {
  const done = leerJson(path.join(dir, `${locale}.json`));
  return Object.keys(texts).filter((key) => {
    const found = recordOf(cat, key);
    const entry = done[key];
    return !found || !entry || entry[SOURCE_STAMP] !== sourceFingerprint(found.kind, found.record);
  });
}

function estado() {
  const cat = catalog();
  const texts = sourceTexts(cat);
  const chars = Object.values(texts).reduce((sum, f) => sum + JSON.stringify(f).length, 0);
  console.log(`${Object.keys(texts).length} registros con texto traducible (${chars} caracteres, unos ${Math.round(chars / 3.5)} tokens por idioma)`);
  for (const locale of TRANSLATION_LOCALES) {
    const pending = pendientes(cat, texts, locale).length;
    console.log(`  ${locale}: ${Object.keys(texts).length - pending} hechos, ${pending} pendientes`);
  }
}

function extraer() {
  const cat = catalog();
  const texts = sourceTexts(cat);
  fs.mkdirSync(trabajo, { recursive: true });
  for (const locale of idiomas()) {
    const chunks: SourceTexts[] = [];
    let current: SourceTexts = {};
    let size = 0;
    for (const key of pendientes(cat, texts, locale)) {
      const length = JSON.stringify(texts[key]).length;
      if (size > 0 && size + length > chunkChars) {
        chunks.push(current);
        current = {};
        size = 0;
      }
      current[key] = texts[key];
      size += length;
    }
    if (size > 0) chunks.push(current);
    chunks.forEach((chunk, i) => fs.writeFileSync(path.join(trabajo, `${locale}-${i + 1}.json`), JSON.stringify(chunk, null, 1)));
    console.log(`${locale}: ${chunks.length} trozos en ${path.relative(process.cwd(), trabajo)}`);
  }
}

function unir() {
  const cat = catalog();
  const outputs = fs.existsSync(trabajo) ? fs.readdirSync(trabajo).filter((f) => f.endsWith(".out.json")) : [];
  const byLocale = new Map<string, SourceTexts>();
  for (const file of outputs) {
    const locale = file.split("-")[0];
    byLocale.set(locale, { ...byLocale.get(locale), ...(JSON.parse(fs.readFileSync(path.join(trabajo, file), "utf8")) as SourceTexts) });
  }
  for (const [locale, incoming] of byLocale) {
    if (!(TRANSLATION_LOCALES as readonly string[]).includes(locale)) continue;
    // Only entries that pass the app's own checks are kept, each stamped with the Spanish text it was made from.
    const { problems } = withTranslations(cat, locale as Idioma, incoming);
    const bad = new Set(problems.map((p) => p.split(": ")[0]));
    const merged = { ...leerJson(path.join(dir, `${locale}.json`)) };
    let added = 0;
    for (const [key, fields] of Object.entries(incoming)) {
      const found = recordOf(cat, key);
      if (!found || bad.has(key)) continue;
      const kept = Object.fromEntries(translatablePaths(found.kind, found.record).filter((p) => fields[p] !== undefined).map((p) => [p, fields[p]]));
      merged[key] = { ...kept, [SOURCE_STAMP]: sourceFingerprint(found.kind, found.record) };
      added += 1;
    }
    fs.writeFileSync(path.join(dir, `${locale}.json`), JSON.stringify(merged, null, 1));
    console.log(`${locale}: ${added} unidos, ${bad.size} descartados${bad.size ? ` (${problems.slice(0, 3).join("; ")})` : ""}`);
  }
  if (byLocale.size === 0) console.log("No hay archivos .out.json en trabajo/.");
}

const commands: Record<string, () => void> = { estado, extraer, unir };
if (!commands[command]) throw new Error(`Orden desconocida: ${command} (estado, extraer, unir)`);
cargar()
  .then((cat) => {
    loaded = cat;
    commands[command]();
  })
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
