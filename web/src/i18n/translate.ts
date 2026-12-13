/**
 * Message lookup and formatting. Pure TypeScript: used by server components, client components
 * (through components/shell/I18nProvider), domain functions that build visitor text, and tests.
 *
 * Catalogs are flat per namespace. A template names its values in braces ("Abre a las {time}").
 * Plurals use one key per CLDR category with a shared base ("stops.one", "stops.other"); `other` is
 * always required and is the fallback for categories a language does not list.
 */
import type { Locale } from "./locales";
import { INTL_TAG } from "./locales";

export type MessageParams = Record<string, string | number>;

/** Replace each {name} with its value; unknown names are left as they are, so a gap stays visible. */
export function formatMessage(template: string, params?: MessageParams): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (whole, name: string) => (name in params ? String(params[name]) : whole));
}

/** Plural base names of a namespace: "stops" for keys "stops.one" / "stops.other". */
export type PluralBase<K> = K extends `${infer B}.other` ? B : never;

export interface Translator<K extends string = string> {
  (key: K, params?: MessageParams): string;
  /** Pick the plural form for `count` (exposed to templates as {count}, formatted for the locale). */
  plural(base: PluralBase<K>, count: number, params?: MessageParams): string;
  readonly locale: Locale;
}

const pluralRules = new Map<Locale, Intl.PluralRules>();
function pluralCategory(locale: Locale, count: number): Intl.LDMLPluralRule {
  let rules = pluralRules.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(INTL_TAG[locale]);
    pluralRules.set(locale, rules);
  }
  return rules.select(count);
}

/**
 * A translator over one namespace. `fallback` (the Spanish namespace) answers keys the locale lacks,
 * so a gap shows Spanish text instead of a key; the completeness test keeps such gaps out.
 */
export function createTranslator<K extends string>(
  locale: Locale,
  dict: Readonly<Record<K, string>>,
  fallback?: Readonly<Record<K, string>>,
): Translator<K> {
  const lookup = (key: string): string | undefined =>
    (dict as Record<string, string>)[key] ?? (fallback as Record<string, string> | undefined)?.[key];
  const t = ((key: K, params?: MessageParams) => formatMessage(lookup(key) ?? key, params)) as Translator<K>;
  t.plural = (base, count, params) => {
    const category = pluralCategory(locale, count);
    const template = lookup(`${base}.${category}`) ?? lookup(`${base}.other`) ?? String(base);
    return formatMessage(template, { count: new Intl.NumberFormat(INTL_TAG[locale]).format(count), ...params });
  };
  Object.defineProperty(t, "locale", { value: locale });
  return t;
}
