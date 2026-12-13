/**
 * Server components: read catalog content and shared labels in the page's language.
 * `fn` must be synchronous (call it after the page's awaits).
 */
import "server-only";
import { inLocale } from "@/data/content";
import type { Locale } from "@/i18n/locales";
import { isLocale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { withActiveMessages } from "@/i18n/runtime";

/** The page's locale from its `lang` param (Spanish for anything unknown). */
export function pageLocale(lang: string): Locale {
  return isLocale(lang) ? lang : "es";
}

export function inPageLocale<R>(locale: Locale, fn: () => R): R {
  return withActiveMessages(locale, getMessages(locale), () => inLocale(locale, fn));
}
