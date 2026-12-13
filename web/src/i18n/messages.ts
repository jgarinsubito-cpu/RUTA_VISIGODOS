/**
 * Every locale's catalog, for the server (layouts, metadata, the assistant API) and tests. The
 * browser receives only its own locale's catalog, through components/shell/I18nProvider.
 */
import type { Locale } from "./locales";
import { LOCALES } from "./locales";
import { createTranslator } from "./translate";
import type { Messages, Namespace, T } from "./types";
import es from "./messages/es";
import en from "./messages/en";
import fr from "./messages/fr";
import de from "./messages/de";
import it from "./messages/it";
import pt from "./messages/pt";
import ca from "./messages/ca";
import gl from "./messages/gl";
import eu from "./messages/eu";

const CATALOGS: Partial<Record<Locale, Messages>> = { es, en, fr, de, it, pt, ca, eu, gl };

/** The catalog for `locale` (Spanish when a locale has no catalog yet). */
export function getMessages(locale: Locale): Messages {
  return CATALOGS[locale] ?? es;
}

/** Spanish, the reference catalog. */
export function referenceMessages(): Messages {
  return es;
}

/** Locales that have their own catalog. */
export function catalogLocales(): Locale[] {
  return LOCALES.filter((l) => CATALOGS[l] !== undefined);
}

/** Translator for one namespace; missing keys fall back to Spanish. */
export function getT<N extends Namespace>(locale: Locale, namespace: N): T<N> {
  const reference: Record<string, string> = es[namespace];
  return createTranslator<string>(locale, getMessages(locale)[namespace], reference) as unknown as T<N>;
}


