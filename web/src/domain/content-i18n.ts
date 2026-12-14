/**
 * Translated content (docs/adr/0001-internacionalizacion.md, "Contenido").
 *
 * Spanish is the original of every record. A record may carry `translations`: per language, the
 * translated text of its translatable fields, whether it was machine translated, and a fingerprint
 * of the Spanish text it was made from. Only text is translated: evidence levels, sources,
 * attributions, hours, links and ids always come from the Spanish record, so a translation can
 * never change what a claim rests on.
 *
 * A translation is shown only when it is complete for the record and its fingerprint matches the
 * current Spanish text. Otherwise the record shows in Spanish and says so (`shown.fallback`), so a
 * visitor never reads a stale translation or a record mixing two languages. Pure functions.
 */
import type { Locale } from "@/i18n/locales";
import { DEFAULT_LOCALE, LOCALES } from "@/i18n/locales";
import type { Catalog, ContentLanguage, Translations } from "./types";

/** Languages a record can be translated into (every one but Spanish, the original). */
export const TRANSLATION_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE) as Exclude<Locale, "es">[];

/** Record kinds that carry translations, and their translatable fields (dotted paths for nested ones). */
export const TRANSLATABLE_FIELDS = {
  site: ["tagline", "summary", "category"],
  stop: ["name", "tagline"],
  claim: ["text"],
  story: ["title", "body"],
  route: ["name", "theme", "summary", "limitations"],
  piece: ["description"],
  service: ["summary", "priceNote"],
  showcase: [
    "heroTitle",
    "heroIntro",
    "introTitle",
    "introContextTitle",
    "introContext",
    "introContentsTitle",
    "introContents",
    "introReading",
    "placeGroups.visigothic.title",
    "placeGroups.visigothic.intro",
    "placeGroups.other.title",
    "placeGroups.other.intro",
    "assistantIntro",
    "starterPrompts",
    "generalPrompts",
    "familyPrompt",
  ],
} as const;

export type TranslatableKind = keyof typeof TRANSLATABLE_FIELDS;

type FieldValue = string | readonly string[];

function getPath(record: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((value, key) => (value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined), record);
}

/**
 * A copy of `record` with `value` at `path` (a numeric step indexes a list); the objects and lists
 * along the path are copied, never mutated.
 */
function setPath<T>(record: T, path: string, value: FieldValue): T {
  const [head, ...rest] = path.split(".");
  const next = rest.length === 0 ? value : setPath((record as Record<string, unknown>)[head], rest.join("."), value);
  if (Array.isArray(record)) return record.map((item, i) => (String(i) === head ? next : item)) as T;
  return { ...(record as Record<string, unknown>), [head]: next } as T;
}

/**
 * Media of a stop whose words are content: the narration's transcript, and the name, description
 * and transcript of each podcast, video and 360° image. The recordings themselves stay in Spanish;
 * only their text is translated (the player says so).
 */
const STOP_MEDIA_LISTS = {
  podcasts: ["name", "description", "transcript", "image.alt"],
  videos: ["name", "description", "transcript"],
  videos360: ["name", "description", "transcript"],
  panoramas: ["name", "description"],
} as const;

/**
 * Every translatable path of a record: the kind's fields, for a stop the text of its media
 * (indexed, e.g. "podcasts.0.transcript") and for a route the transcripts of its stretches.
 */
export function translatablePaths(kind: TranslatableKind, record: unknown): string[] {
  const paths: string[] = [...TRANSLATABLE_FIELDS[kind]];
  if (!record || typeof record !== "object") return paths;
  if (kind === "showcase") {
    // The region's name and the hints of the trip areas are shown in the context bar; the areas
    // themselves stay keyed by their Spanish names (data/content.ts, areaLabel).
    const showcase = record as { regionName?: unknown; areaHints?: Record<string, unknown> };
    if (typeof showcase.regionName === "string") paths.push("regionName");
    for (const area of Object.keys(showcase.areaHints ?? {})) if (!area.includes(".")) paths.push(`areaHints.${area}`);
    return paths;
  }
  if (kind === "route") {
    const legs = (record as { legs?: unknown }).legs;
    if (Array.isArray(legs)) legs.forEach((_, i) => paths.push(`legs.${i}.audio.transcript`));
    return paths;
  }
  if (kind !== "stop") return paths;
  paths.push("audio.transcript");
  for (const [list, fields] of Object.entries(STOP_MEDIA_LISTS)) {
    const items = (record as Record<string, unknown>)[list];
    if (!Array.isArray(items)) continue;
    items.forEach((_, i) => {
      for (const field of fields) paths.push(`${list}.${i}.${field}`);
    });
  }
  return paths;
}

function isFieldValue(value: unknown): value is FieldValue {
  return typeof value === "string" || (Array.isArray(value) && value.every((v) => typeof v === "string"));
}

/** The record's Spanish values of its translatable fields that have a value. */
export function sourceFields(kind: TranslatableKind, record: unknown): [string, FieldValue][] {
  return translatablePaths(kind, record).flatMap((path) => {
    const value = getPath(record, path);
    if (!isFieldValue(value) || value.length === 0) return [];
    return [[path, value] as [string, FieldValue]];
  });
}

/** FNV-1a, 32 bits, as 8 hex digits: enough to notice that the Spanish text changed. */
function fnv1a(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

/** Fingerprint of the Spanish text a translation must be made from (stored as `source`). */
export function sourceFingerprint(kind: TranslatableKind, record: unknown): string {
  return fnv1a(JSON.stringify(sourceFields(kind, record)));
}

/** Why a record's translation into `locale` cannot be shown, or null when it can. */
export function translationProblem(kind: TranslatableKind, record: { translations?: Translations }, locale: Exclude<Locale, "es">): string | null {
  const entry = record.translations?.[locale];
  if (!entry) return "missing";
  if (entry.source !== sourceFingerprint(kind, record)) return "stale";
  for (const [path, original] of sourceFields(kind, record)) {
    const value = entry.fields[path];
    if (value === undefined) return `incomplete:${path}`;
    const valid =
      typeof original === "string"
        ? typeof value === "string" && value.trim() !== ""
        : Array.isArray(value) && value.length === original.length && value.every((v) => v.trim() !== "");
    if (!valid) return `invalid:${path}`;
  }
  return null;
}

/** The record as visitors in `locale` read it, with `shown` saying which language that is. */
export function localizeRecord<R extends { translations?: Translations }>(kind: TranslatableKind, record: R, locale: Locale): R & { shown?: ContentLanguage } {
  if (locale === "es") return record;
  const fields = sourceFields(kind, record);
  if (fields.length === 0) return record;
  const entry = record.translations?.[locale];
  if (!entry || translationProblem(kind, record, locale) !== null) {
    return { ...record, shown: { lang: DEFAULT_LOCALE, fallback: true, machine: false } };
  }
  const translated = fields.reduce<R>((acc, [path]) => setPath(acc, path, entry.fields[path]), record);
  return { ...translated, shown: { lang: locale, fallback: false, machine: entry.machine === true } };
}

const localizedCache = new WeakMap<Catalog, Map<Locale, Catalog>>();

/** The whole catalog in `locale` (the catalog itself for Spanish); memoized per catalog version. */
export function localizeCatalog(catalog: Catalog, locale: Locale): Catalog {
  if (locale === DEFAULT_LOCALE) return catalog;
  let perLocale = localizedCache.get(catalog);
  if (!perLocale) {
    perLocale = new Map();
    localizedCache.set(catalog, perLocale);
  }
  const cached = perLocale.get(locale);
  if (cached) return cached;
  const localized: Catalog = {
    ...catalog,
    sites: catalog.sites.map((r) => localizeRecord("site", r, locale)),
    stops: (catalog.stops ?? []).map((r) => localizeRecord("stop", r, locale)),
    claims: catalog.claims.map((r) => localizeRecord("claim", r, locale)),
    stories: catalog.stories.map((r) => localizeRecord("story", r, locale)),
    routes: catalog.routes.map((r) => localizeRecord("route", r, locale)),
    pieces: catalog.pieces?.map((r) => localizeRecord("piece", r, locale)),
    services: catalog.services?.map((r) => localizeRecord("service", r, locale)),
    showcase: localizeRecord("showcase", catalog.showcase, locale),
  };
  perLocale.set(locale, localized);
  return localized;
}

export interface TranslationIssue {
  severity: "error" | "warning";
  message: string;
}

/** Problems with the translations a record carries, in Spanish for the editors. */
export function translationIssues(kind: TranslatableKind, record: { translations?: Translations }): TranslationIssue[] {
  const issues: TranslationIssue[] = [];
  const allowed = new Set<string>(translatablePaths(kind, record));
  for (const [locale, entry] of Object.entries(record.translations ?? {})) {
    if (!entry) continue;
    if (!(TRANSLATION_LOCALES as string[]).includes(locale)) {
      issues.push({ severity: "error", message: `Traducción a un idioma no admitido: «${locale}»` });
      continue;
    }
    for (const path of Object.keys(entry.fields)) {
      if (!allowed.has(path)) issues.push({ severity: "error", message: `Traducción (${locale}) de un campo que no se traduce: «${path}»` });
    }
    const problem = translationProblem(kind, record, locale as Exclude<Locale, "es">);
    if (problem === "stale") {
      issues.push({ severity: "warning", message: `La traducción (${locale}) es de un texto en español que ha cambiado: se mostrará el español hasta revisarla` });
    } else if (problem?.startsWith("incomplete:")) {
      issues.push({ severity: "warning", message: `Traducción (${locale}) incompleta: falta «${problem.slice(11)}»; se mostrará el español` });
    } else if (problem?.startsWith("invalid:")) {
      issues.push({ severity: "error", message: `Traducción (${locale}) no válida en «${problem.slice(8)}»: vacía o con otro número de elementos que el original` });
    }
  }
  return issues;
}

/** `lang` attribute for an element showing a record's text: "es" when the Spanish original is shown. */
export function contentLang(record: { shown?: ContentLanguage } | null | undefined): "es" | undefined {
  return record?.shown?.fallback ? "es" : undefined;
}
