import { describe, expect, it } from "vitest";
import { areaLabel, demoCatalog, getPublishedClaim, getSite, inLocale, regionArea, setCatalog, tripAreas, validArea } from "@/data/content";
import { parseCatalog } from "./editorial/schema";
import { hasErrors, validateCatalog } from "./editorial/validate";
import { localizeCatalog, localizeRecord, sourceFingerprint, translatablePaths, translationIssues } from "./content-i18n";
import type { Catalog, Stop, ValidatedClaim } from "./types";

const base = demoCatalog();
const claim = base.claims[0];
const site = base.sites.find((s) => s.id === claim.siteId)!;

function translatedClaim(text: string, extra: Partial<{ machine: boolean; source: string }> = {}): ValidatedClaim {
  return { ...claim, translations: { en: { fields: { text }, source: sourceFingerprint("claim", claim), ...extra } } };
}

describe("localizeRecord", () => {
  it("leaves Spanish pages untouched", () => {
    expect(localizeRecord("claim", translatedClaim("In English"), "es")).toEqual(translatedClaim("In English"));
  });

  it("shows a current translation and keeps evidence, attribution and source from the original", () => {
    const shown = localizeRecord("claim", translatedClaim("In English"), "en");
    expect(shown.text).toBe("In English");
    expect(shown.shown).toEqual({ lang: "en", fallback: false, machine: false });
    expect(shown.evidence).toBe(claim.evidence);
    expect(shown.source).toEqual(claim.source);
    expect(shown.attribution).toBe(claim.attribution);
  });

  it("falls back to Spanish, marked, when there is no translation for the language", () => {
    const shown = localizeRecord("claim", translatedClaim("In English"), "eu");
    expect(shown.text).toBe(claim.text);
    expect(shown.shown).toEqual({ lang: "es", fallback: true, machine: false });
  });

  it("falls back to Spanish when the Spanish text changed after translating (stale)", () => {
    const edited = { ...translatedClaim("In English"), text: `${claim.text} Revisado.` };
    expect(localizeRecord("claim", edited, "en")).toMatchObject({ text: edited.text, shown: { fallback: true } });
  });

  it("never mixes languages: an incomplete translation shows the whole record in Spanish", () => {
    const partial = { ...site, translations: { en: { fields: { tagline: "Only the tagline" }, source: sourceFingerprint("site", site) } } };
    expect(localizeRecord("site", partial, "en")).toMatchObject({ tagline: site.tagline, summary: site.summary, shown: { fallback: true } });
  });

  it("flags machine translations", () => {
    expect(localizeRecord("claim", translatedClaim("In English", { machine: true }), "en").shown).toEqual({ lang: "en", fallback: false, machine: true });
  });

  it("translates nested showcase fields without mutating the original", () => {
    const showcase = base.showcase;
    const fields = {
      heroTitle: "T",
      heroIntro: "I",
      "placeGroups.visigothic.title": "VT",
      "placeGroups.visigothic.intro": "VI",
      "placeGroups.other.title": "OT",
      "placeGroups.other.intro": "OI",
      assistantIntro: "A",
      starterPrompts: showcase.starterPrompts.map((_, i) => `S${i}`),
      generalPrompts: showcase.generalPrompts.map((_, i) => `G${i}`),
      familyPrompt: "F",
      regionName: "R",
      ...Object.fromEntries(Object.keys(showcase.areaHints).map((area) => [`areaHints.${area}`, `H ${area}`])),
    };
    const record = { ...showcase, translations: { fr: { fields, source: sourceFingerprint("showcase", showcase) } } };
    const shown = localizeRecord("showcase", record, "fr");
    expect(shown.regionName).toBe("R");
    expect(Object.keys(shown.areaHints)).toEqual(Object.keys(showcase.areaHints));
    expect(shown.placeGroups.visigothic.title).toBe("VT");
    expect(shown.starterPrompts[0]).toBe("S0");
    expect(showcase.placeGroups.visigothic.title).not.toBe("VT");
  });

  it("translates a stop's narration and podcast texts, keeping the recordings and lists intact", () => {
    const stop: Stop = {
      id: "stop-x",
      siteId: base.sites[0].id,
      order: 1,
      name: "Puerta",
      gallery: [],
      storyIds: [],
      audio: { src: "/media/a.mp3", durationSeconds: 60, label: "Locución", transcript: "Mira la puerta." },
      podcasts: [
        { src: "/media/p1.mp3", name: "Entrevista", durationSeconds: 300, transcript: "Hola.", image: { src: "/media/p1.jpg", alt: "Una arqueóloga" } },
        { src: "/media/p2.mp3", name: "Segunda", durationSeconds: 200, transcript: "Adiós." },
      ],
    };
    expect(translatablePaths("stop", stop)).toEqual(
      expect.arrayContaining(["name", "tagline", "audio.transcript", "podcasts.0.transcript", "podcasts.0.image.alt", "podcasts.1.name"]),
    );
    const fields = {
      name: "Gate",
      "audio.transcript": "Look at the gate.",
      "podcasts.0.name": "Interview",
      "podcasts.0.transcript": "Hello.",
      "podcasts.0.image.alt": "An archaeologist",
      "podcasts.1.name": "Second",
      "podcasts.1.transcript": "Goodbye.",
    };
    const record = { ...stop, translations: { en: { fields, source: sourceFingerprint("stop", stop), machine: true } } };
    const shown = localizeRecord("stop", record, "en");
    expect(shown.audio?.transcript).toBe("Look at the gate.");
    expect(shown.audio?.src).toBe("/media/a.mp3");
    expect(Array.isArray(shown.podcasts)).toBe(true);
    expect(shown.podcasts?.map((p) => [p.name, p.transcript, p.src])).toEqual([
      ["Interview", "Hello.", "/media/p1.mp3"],
      ["Second", "Goodbye.", "/media/p2.mp3"],
    ]);
    expect(shown.podcasts?.[0].image).toEqual({ src: "/media/p1.jpg", alt: "An archaeologist" });
    expect(stop.audio?.transcript).toBe("Mira la puerta.");

    // A stop whose transcript has no translation shows entirely in Spanish, never half translated.
    const { "audio.transcript": _missing, ...withoutTranscript } = fields;
    const partial = { ...stop, translations: { en: { fields: withoutTranscript, source: sourceFingerprint("stop", stop) } } };
    expect(_missing).toBeTruthy();
    expect(localizeRecord("stop", partial, "en")).toMatchObject({ name: "Puerta", shown: { fallback: true } });
  });
});

describe("localized catalog through content accessors", () => {
  it("reads the visitor's language and falls back record by record", () => {
    const catalog: Catalog = { ...base, claims: base.claims.map((c) => (c.id === claim.id ? translatedClaim("In English") : c)) };
    setCatalog(catalog, null, "es");
    try {
      expect(getPublishedClaim(claim.id)?.text).toBe(claim.text);
      inLocale("en", () => {
        expect(getPublishedClaim(claim.id)?.text).toBe("In English");
        expect(getSite(site.id)?.shown?.fallback).toBe(true);
      });
      expect(getPublishedClaim(claim.id)?.shown).toBeUndefined();
      expect(localizeCatalog(catalog, "en")).toBe(localizeCatalog(catalog, "en"));
    } finally {
      setCatalog(base, null, "es");
    }
  });

  it("keeps trip areas keyed by their Spanish names and shows the region translated", () => {
    const region = base.showcase.regionName;
    const showcase = { ...base.showcase };
    const fields = {
      ...Object.fromEntries(translatablePaths("showcase", showcase).map((p) => [p, p.endsWith("Prompts") ? (showcase[p as "starterPrompts"] as string[]).map((x) => `EN ${x}`) : `EN ${p}`])),
      regionName: "The region",
    };
    const catalog: Catalog = { ...base, showcase: { ...showcase, translations: { en: { fields, source: sourceFingerprint("showcase", showcase), machine: true } } } };
    setCatalog(catalog, null, "es");
    try {
      inLocale("en", () => {
        expect(tripAreas()).toContain(region);
        expect(regionArea()).toBe(region);
        expect(areaLabel(region)).toBe("The region");
        expect(validArea(region)).toBe(region);
      });
    } finally {
      setCatalog(base, null, "es");
    }
  });
});

describe("translation rules", () => {
  it("accepts a valid translation in a published snapshot", () => {
    const catalog: Catalog = { ...base, claims: base.claims.map((c) => (c.id === claim.id ? translatedClaim("In English") : c)) };
    const parsed = parseCatalog(JSON.parse(JSON.stringify(catalog)));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.value.claims.find((c) => c.id === claim.id)?.translations?.en?.fields.text).toBe("In English");
      expect(hasErrors(validateCatalog(parsed.value))).toBe(false);
    }
  });

  it("rejects translating fields that are not text (evidence, sources) and empty text", () => {
    const sneaky = { ...claim, translations: { en: { fields: { text: "x", evidence: "D" }, source: sourceFingerprint("claim", claim) } } };
    expect(translationIssues("claim", sneaky)).toContainEqual(expect.objectContaining({ severity: "error" }));
    expect(translationIssues("claim", translatedClaim("  "))).toContainEqual(expect.objectContaining({ severity: "error" }));
  });

  it("warns when a translation is stale", () => {
    const stale = translatedClaim("In English", { source: "00000000" });
    expect(translationIssues("claim", stale)).toEqual([expect.objectContaining({ severity: "warning" })]);
  });
});
