/**
 * Where a page request goes, by language (used by src/proxy.ts). Pure so it can be tested.
 *
 * - /es/… redirects to the unprefixed address: each Spanish page has one URL.
 * - /en/…, /fr/… render as they are.
 * - An unprefixed address goes to the visitor's language: the one chosen in the switcher
 *   (cookie), otherwise the browser's preferred one, otherwise Spanish (rewritten to /es/…).
 * - The content admin is Spanish only: /admin is always Spanish, /en/admin redirects to /admin.
 */
import type { Locale } from "./locales";
import { DEFAULT_LOCALE, isAdminPath, isLocale, localizeHref, LOCALES, negotiateLocale, splitLocalePath } from "./locales";

export interface LocaleRouteInput {
  pathname: string;
  cookie: string | undefined;
  acceptLanguage: string | null;
}

export interface LocaleRouteDecision {
  kind: "next" | "rewrite" | "redirect";
  /** Pathname to rewrite or redirect to (the request's own for "next"). */
  pathname: string;
  /** The answer depends on the visitor's cookie or browser language (send Vary). */
  variesByVisitor: boolean;
  /** The same page in every language, for hreflang links. */
  alternates: { hreflang: string; href: string }[];
}

/** The page at `path` (no prefix) in every language, plus x-default (Spanish). */
export function alternatesFor(path: string): { hreflang: string; href: string }[] {
  return [
    ...LOCALES.map((locale) => ({ hreflang: locale, href: localizeHref(path, locale) })),
    { hreflang: "x-default", href: localizeHref(path, DEFAULT_LOCALE) },
  ];
}

/** The visitor's language for an unprefixed address. */
export function preferredLocale(cookie: string | undefined, acceptLanguage: string | null): Locale {
  return isLocale(cookie) ? cookie : negotiateLocale(acceptLanguage);
}

export function decideLocaleRoute({ pathname, cookie, acceptLanguage }: LocaleRouteInput): LocaleRouteDecision {
  const { locale, path } = splitLocalePath(pathname);
  if (locale === DEFAULT_LOCALE || (locale !== null && isAdminPath(path))) {
    return { kind: "redirect", pathname: path, variesByVisitor: false, alternates: [] };
  }
  if (locale !== null) {
    return { kind: "next", pathname, variesByVisitor: false, alternates: alternatesFor(path) };
  }
  const internalSpanish = `/${DEFAULT_LOCALE}${path === "/" ? "" : path}`;
  if (isAdminPath(path)) {
    return { kind: "rewrite", pathname: internalSpanish, variesByVisitor: false, alternates: [] };
  }
  const preferred = preferredLocale(cookie, acceptLanguage);
  if (preferred !== DEFAULT_LOCALE) {
    return { kind: "redirect", pathname: localizeHref(path, preferred), variesByVisitor: true, alternates: [] };
  }
  return { kind: "rewrite", pathname: internalSpanish, variesByVisitor: true, alternates: alternatesFor(path) };
}
