/**
 * Bulk handling of content translations (docs/adr/0001-internacionalizacion.md, "Contenido"):
 * `sourceTexts` lists every Spanish text of a catalog that can be translated, in the compact shape a
 * translator works from (one entry per record); `withTranslations` puts the translated texts back
 * as machine translations, stamped with the fingerprint of the Spanish text they were made from.
 * Pure functions: scripts/traducciones.ts reads and writes the files.
 */
import type { Locale } from "@/i18n/locales";
import { sourceFields, sourceFingerprint, TRANSLATABLE_FIELDS, type TranslatableKind } from "./content-i18n";
import type { Catalog, TranslationEntry } from "./types";

type FieldValue = string | readonly string[];
/** "kind:id" → translatable path → text (or list of texts). */
export type SourceTexts = Record<string, Record<string, FieldValue>>;

const COLLECTIONS = {
  site: "sites",
  stop: "stops",
  claim: "claims",
  story: "stories",
  route: "routes",
  piece: "pieces",
  service: "services",
} as const;

type TranslatableRecord = { id: string; translations?: Record<string, TranslationEntry> };

function recordsOf(catalog: Catalog, kind: Exclude<TranslatableKind, "showcase">): TranslatableRecord[] {
  return (catalog[COLLECTIONS[kind]] ?? []) as unknown as TranslatableRecord[];
}

const KINDS = Object.keys(TRANSLATABLE_FIELDS) as TranslatableKind[];

/**
 * Key a stored translation may carry: the fingerprint of the Spanish text it was made from. When it
 * no longer matches, the entry is skipped instead of being stamped as made from the current text.
 */
export const SOURCE_STAMP = "_fuente";

/** Every translatable Spanish text of the catalog, keyed "kind:id" (the showcase is "showcase:showcase"). */
export function sourceTexts(catalog: Catalog): SourceTexts {
  const out: SourceTexts = {};
  for (const kind of KINDS) {
    const records = kind === "showcase" ? [{ id: "showcase", ...catalog.showcase }] : recordsOf(catalog, kind);
    for (const record of records) {
      const fields = sourceFields(kind, record);
      if (fields.length > 0) out[`${kind}:${record.id}`] = Object.fromEntries(fields);
    }
  }
  return out;
}

export interface TranslationsApplied {
  catalog: Catalog;
  /** Records that received a translation. */
  applied: number;
  /** Entries that were skipped, and why (unknown record, missing or misshapen field). */
  problems: string[];
}

/** Problem with `translated` as the translation of `record`'s fields, or null when it is complete and well-shaped. */
function shapeProblem(kind: TranslatableKind, record: unknown, translated: Record<string, FieldValue>): string | null {
  for (const [path, original] of sourceFields(kind, record)) {
    const value = translated[path];
    if (value === undefined) return `missing ${path}`;
    if (typeof original === "string") {
      if (typeof value !== "string" || value.trim() === "") return `empty ${path}`;
    } else if (!Array.isArray(value) || value.length !== original.length || value.some((v) => String(v).trim() === "")) {
      return `list ${path} must have ${original.length} texts`;
    }
  }
  return null;
}

/** The catalog with `texts` (as produced by `sourceTexts`, translated) added as machine translations into `locale`. */
export function withTranslations(
  catalog: Catalog,
  locale: Exclude<Locale, "es">,
  texts: SourceTexts,
  /** Leave records that already have a translation into `locale` as they are (reviewed ones win). */
  options: { keepExisting?: boolean } = {},
): TranslationsApplied {
  const problems: string[] = [];
  let applied = 0;

  const entryFor = (kind: TranslatableKind, record: unknown, id: string): TranslationEntry | null => {
    const translated = texts[`${kind}:${id}`];
    if (!translated || (options.keepExisting && (record as TranslatableRecord).translations?.[locale])) return null;
    const stamped = translated[SOURCE_STAMP];
    const problem = typeof stamped === "string" && stamped !== sourceFingerprint(kind, record) ? "stale: the Spanish text changed" : shapeProblem(kind, record, translated);
    if (problem) {
      problems.push(`${kind}:${id}: ${problem}`);
      return null;
    }
    const fields = Object.fromEntries(sourceFields(kind, record).map(([path]) => [path, translated[path]])) as TranslationEntry["fields"];
    applied += 1;
    return { fields, machine: true, source: sourceFingerprint(kind, record) };
  };

  const withEntry = <R extends TranslatableRecord>(kind: Exclude<TranslatableKind, "showcase">, record: R): R => {
    const entry = entryFor(kind, record, record.id);
    return entry ? { ...record, translations: { ...record.translations, [locale]: entry } } : record;
  };

  const known = new Set<string>(["showcase:showcase"]);
  for (const kind of KINDS) {
    if (kind !== "showcase") for (const record of recordsOf(catalog, kind)) known.add(`${kind}:${record.id}`);
  }
  for (const key of Object.keys(texts)) if (!known.has(key)) problems.push(`${key}: no such record`);

  const next: Catalog = { ...catalog };
  for (const kind of KINDS) {
    if (kind === "showcase") continue;
    const collection = COLLECTIONS[kind];
    if (catalog[collection]) (next as unknown as Record<string, unknown>)[collection] = recordsOf(catalog, kind).map((r) => withEntry(kind, r));
  }
  const showcaseEntry = entryFor("showcase", { id: "showcase", ...catalog.showcase }, "showcase");
  if (showcaseEntry) next.showcase = { ...catalog.showcase, translations: { ...catalog.showcase.translations, [locale]: showcaseEntry } };

  return { catalog: next, applied, problems };
}

/**
 * The catalog for one visitor's language: the translations into other languages are dropped from
 * every record, so the browser is not sent text it will never show.
 */
export function catalogForLocale(catalog: Catalog, locale: Locale): Catalog {
  const strip = <R extends { translations?: Record<string, TranslationEntry> }>(record: R): R => {
    if (!record.translations) return record;
    const kept = locale === "es" ? undefined : record.translations[locale];
    const rest: Record<string, unknown> = { ...record };
    delete rest.translations;
    return (kept ? { ...rest, translations: { [locale]: kept } } : rest) as unknown as R;
  };
  const next: Catalog = { ...catalog, showcase: strip(catalog.showcase) };
  for (const kind of KINDS) {
    if (kind === "showcase") continue;
    const collection = COLLECTIONS[kind];
    if (catalog[collection]) (next as unknown as Record<string, unknown>)[collection] = recordsOf(catalog, kind).map((r) => strip(r));
  }
  return next;
}
