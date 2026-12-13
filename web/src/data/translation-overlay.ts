/**
 * Content translations that ship with the app (src/data/translations/<idioma>.json, made with
 * scripts/traducciones.ts, docs/TRADUCCIONES.md), added to the published catalog when the server
 * installs it. They are machine translations: the app shows them with a visible note and the Spanish
 * original stays the reference.
 *
 * A translation is used only where its stamp matches the published Spanish text (a text edited in
 * the admin since drops its translation, and the record shows in Spanish) and never replaces a
 * translation the published record already has (one reviewed in the admin wins).
 */
import ca from "./translations/ca.json";
import de from "./translations/de.json";
import en from "./translations/en.json";
import eu from "./translations/eu.json";
import fr from "./translations/fr.json";
import gl from "./translations/gl.json";
import it from "./translations/it.json";
import pt from "./translations/pt.json";
import { withTranslations, type SourceTexts } from "@/domain/content-translations";
import type { Catalog } from "@/domain/types";
import type { Locale } from "@/i18n/locales";

const BUNDLED: Record<Exclude<Locale, "es">, SourceTexts> = { ca, de, en, eu, fr, gl, it, pt } as Record<Exclude<Locale, "es">, SourceTexts>;

/** The catalog with the bundled translations of every language added where they apply. */
export function withBundledTranslations(catalog: Catalog): Catalog {
  let current = catalog;
  for (const [locale, texts] of Object.entries(BUNDLED) as [Exclude<Locale, "es">, SourceTexts][]) {
    current = withTranslations(current, locale, texts, { keepExisting: true }).catalog;
  }
  return current;
}
