/**
 * The browser's active language, for code outside React that writes visitor text (store notices,
 * proposal reasons). I18nProvider installs it before children render. The browser shows one
 * language at a time, so a module-level value is safe there; server code passes a translator
 * explicitly instead (i18n/messages getT). Spanish is bundled as the fallback.
 */
import type { Locale } from "./locales";
import { DEFAULT_LOCALE } from "./locales";
import { createTranslator } from "./translate";
import type { Messages, Namespace, T } from "./types";
import es from "./messages/es";

/** Until a page installs its language (tests, server code), Spanish. */
let active: { locale: Locale; messages: Messages } = { locale: DEFAULT_LOCALE, messages: es };

/** Install the language the page renders in. */
export function setActiveMessages(locale: Locale, messages: Messages): void {
  if (active.locale === locale && active.messages === messages) return;
  active = { locale, messages };
}

export function activeLocale(): Locale {
  return active.locale;
}

/**
 * Translator over a namespace in the active language. For browser code outside React (event
 * handlers, store actions); code that renders takes the translator from useT instead.
 */
export function activeT<N extends Namespace>(namespace: N): T<N> {
  const reference: Record<string, string> = es[namespace];
  return createTranslator<string>(active.locale, active.messages[namespace], reference) as unknown as T<N>;
}

/**
 * Run `fn` with `locale` active, then restore. For server components, which render synchronously
 * after their awaits: labels and domain text built inside `fn` read this language.
 */
export function withActiveMessages<R>(locale: Locale, messages: Messages, fn: () => R): R {
  const previous = active;
  active = { locale, messages };
  try {
    return fn();
  } finally {
    active = previous;
  }
}
