/**
 * Supported languages and locale-aware paths (docs/adr/0001-internacionalizacion.md).
 *
 * Spanish is the default and the reference language: its pages keep their unprefixed URLs
 * (/rutas/…). Every other language lives under its own prefix (/en/rutas/…). Pure functions, no
 * React and no Next.js: used by the proxy, server components, the browser and tests.
 */

/** Order shown in the language switcher: Spanish, Spain's co-official languages, then the rest. */
export const LOCALES = ["es", "ca", "eu", "gl", "en", "fr", "pt", "de", "it"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";

/** Cookie holding the language the visitor chose in the switcher (a preference, not tracking). */
export const LOCALE_COOKIE = "NEXT_LOCALE";
/** One year, in seconds. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Each language named in itself, as the switcher lists it. */
export const LOCALE_NAMES: Record<Locale, string> = {
  es: "Español",
  ca: "Català",
  eu: "Euskara",
  gl: "Galego",
  en: "English",
  fr: "Français",
  pt: "Português",
  de: "Deutsch",
  it: "Italiano",
};

/** The language's name in English, for model prompts ("Answer in Basque"). */
export const LOCALE_ENGLISH_NAMES: Record<Locale, string> = {
  es: "Spanish",
  ca: "Catalan",
  eu: "Basque (Euskara)",
  gl: "Galician",
  en: "English",
  fr: "French",
  pt: "Portuguese",
  de: "German",
  it: "Italian",
};

/** BCP 47 tag for Intl formatting (dates, numbers) and hreflang. */
export const INTL_TAG: Record<Locale, string> = {
  es: "es-ES",
  ca: "ca-ES",
  eu: "eu-ES",
  gl: "gl-ES",
  en: "en-GB",
  fr: "fr-FR",
  pt: "pt-PT",
  de: "de-DE",
  it: "it-IT",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Language subtags that mean one of ours: Valencian is written with the Catalan standard here. */
const ALIASES: Record<string, Locale> = { va: "ca" };

function localeOfTag(tag: string): Locale | null {
  const primary = tag.trim().toLowerCase().split(/[-_]/)[0] ?? "";
  if (isLocale(primary)) return primary;
  return ALIASES[primary] ?? null;
}

/**
 * Best supported language for an Accept-Language header, by quality then order; Spanish when the
 * header is missing or names none of ours.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const quality = q ? Number.parseFloat(q.slice(2)) : 1;
      return { tag, quality: Number.isFinite(quality) ? quality : 0, index };
    })
    .filter((entry) => entry.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  for (const { tag } of ranked) {
    const locale = localeOfTag(tag);
    if (locale) return locale;
  }
  return DEFAULT_LOCALE;
}

/** The locale prefix of a pathname, if any, and the path without it ("/en/rutas" → en, "/rutas"). */
export function splitLocalePath(pathname: string): { locale: Locale | null; path: string } {
  const match = /^\/([a-z]{2})(?=\/|$)(.*)$/.exec(pathname);
  if (match && isLocale(match[1])) return { locale: match[1], path: match[2] || "/" };
  return { locale: null, path: pathname || "/" };
}

/** The pathname without its locale prefix ("/en/mapa" → "/mapa", "/mapa" → "/mapa"). */
export function stripLocale(pathname: string): string {
  return splitLocalePath(pathname).path;
}

/** The content admin is a Spanish-only staff tool and keeps its single address. */
export function isAdminPath(path: string): boolean {
  return path === "/admin" || path.startsWith("/admin/");
}

/**
 * `href` for `locale`: internal absolute paths get the language prefix (none for Spanish); other
 * links (external, protocol-relative, anchors, relative) are returned unchanged.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const end = href.search(/[?#]/);
  const pathname = end === -1 ? href : href.slice(0, end);
  const suffix = end === -1 ? "" : href.slice(end);
  const path = stripLocale(pathname);
  if (locale === DEFAULT_LOCALE || isAdminPath(path)) return `${path}${suffix}`;
  return `${path === "/" ? `/${locale}` : `/${locale}${path}`}${suffix}`;
}
