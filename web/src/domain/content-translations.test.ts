import { describe, expect, it } from "vitest";
import { demoCatalog } from "@/data/content";
import { localizeCatalog } from "./content-i18n";
import { sourceTexts, withTranslations, type SourceTexts } from "./content-translations";

const fake = (texts: SourceTexts): SourceTexts =>
  Object.fromEntries(
    Object.entries(texts).map(([key, fields]) => [
      key,
      Object.fromEntries(Object.entries(fields).map(([path, v]) => [path, typeof v === "string" ? `EN ${v}` : v.map((x) => `EN ${x}`)])),
    ]),
  );

describe("content translations in bulk", () => {
  const catalog = demoCatalog();
  const texts = sourceTexts(catalog);

  it("lists the translatable Spanish text of every kind of record", () => {
    const kinds = new Set(Object.keys(texts).map((k) => k.split(":")[0]));
    expect(kinds).toContain("site");
    expect(kinds).toContain("claim");
    expect(kinds).toContain("route");
    expect(kinds).toContain("showcase");
  });

  it("stores machine translations that the app shows in that language", () => {
    const { catalog: translated, applied, problems } = withTranslations(catalog, "en", fake(texts));
    expect(problems).toEqual([]);
    expect(applied).toBe(Object.keys(texts).length);
    const shown = localizeCatalog(translated, "en");
    expect(shown.sites[0].shown).toMatchObject({ lang: "en", fallback: false, machine: true });
    expect(shown.claims[0].text.startsWith("EN ")).toBe(true);
    // Evidence and sources are untouched by a translation.
    expect(shown.claims[0].evidence).toBe(catalog.claims[0].evidence);
    expect(shown.claims[0].source).toEqual(catalog.claims[0].source);
  });

  it("does not change the catalog it is given", () => {
    withTranslations(catalog, "fr", fake(texts));
    expect(catalog.sites[0].translations).toBeUndefined();
  });

  it("skips incomplete entries and unknown records, and says why", () => {
    const [firstKey] = Object.keys(texts);
    const broken: SourceTexts = { [firstKey]: {}, "site:nope": { tagline: "x" } };
    const { applied, problems } = withTranslations(catalog, "de", broken);
    expect(applied).toBe(0);
    expect(problems.join("\n")).toContain("missing");
    expect(problems.join("\n")).toContain("site:nope: no such record");
  });

  it("marks a translation stale when the Spanish text changes afterwards", () => {
    const { catalog: translated } = withTranslations(catalog, "it", fake(texts));
    const edited = { ...translated, claims: translated.claims.map((c, i) => (i === 0 ? { ...c, text: `${c.text} Cambiado.` } : c)) };
    expect(localizeCatalog(edited, "it").claims[0].shown).toMatchObject({ lang: "es", fallback: true });
  });
});
