/**
 * Content translations kept as files in the app (src/data/translations/<idioma>.json, docs/TRADUCCIONES.md).
 * Shared by scripts/traducciones.ts and the importer, which puts them into the catalog as machine
 * translations before it writes the records for the content admin.
 */
import fs from "node:fs";
import path from "node:path";
import { TRANSLATION_LOCALES } from "@/domain/content-i18n";
import { withTranslations, type SourceTexts } from "@/domain/content-translations";
import type { Catalog } from "@/domain/types";

export function traduccionesDir(): string {
  return path.resolve(__dirname, "..", "src", "data", "translations");
}

export function leerJson(file: string): SourceTexts {
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as SourceTexts) : {};
}

/** The catalog with every src/data/translations/<idioma>.json applied (machine translations). */
export function aplicarTraducciones(catalog: Catalog): Catalog {
  let current = catalog;
  for (const locale of TRANSLATION_LOCALES) {
    const texts = leerJson(path.join(traduccionesDir(), `${locale}.json`));
    if (Object.keys(texts).length === 0) continue;
    const { catalog: next, applied, problems } = withTranslations(current, locale, texts);
    console.log(`Traducciones ${locale}: ${applied} registros${problems.length ? `, ${problems.length} descartados (${problems.slice(0, 3).join("; ")}\u2026)` : ""}`);
    current = next;
  }
  return current;
}
