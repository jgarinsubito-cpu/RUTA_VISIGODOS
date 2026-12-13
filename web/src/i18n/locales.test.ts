import { describe, expect, it } from "vitest";
import { isLocale, localizeHref, negotiateLocale, splitLocalePath, stripLocale } from "./locales";
import { decideLocaleRoute } from "./routing";
import { createTranslator, formatMessage } from "./translate";

describe("negotiateLocale", () => {
  it("falls back to Spanish without a header or with unsupported languages", () => {
    expect(negotiateLocale(null)).toBe("es");
    expect(negotiateLocale("")).toBe("es");
    expect(negotiateLocale("ja-JP,zh;q=0.8")).toBe("es");
  });

  it("picks the best supported language by quality, then order", () => {
    expect(negotiateLocale("en-US,en;q=0.9")).toBe("en");
    expect(negotiateLocale("ja;q=1, de;q=0.5, fr;q=0.7")).toBe("fr");
    expect(negotiateLocale("eu-ES, es;q=0.9")).toBe("eu");
    expect(negotiateLocale("pt-BR")).toBe("pt");
    expect(negotiateLocale("gl;q=0.8, ca;q=0.8")).toBe("gl");
  });

  it("ignores languages with quality 0 and reads Valencian as Catalan", () => {
    expect(negotiateLocale("en;q=0, it")).toBe("it");
    expect(negotiateLocale("va-ES")).toBe("ca");
  });
});

describe("locale paths", () => {
  it("splits and strips a known prefix only", () => {
    expect(splitLocalePath("/en/rutas/x")).toEqual({ locale: "en", path: "/rutas/x" });
    expect(splitLocalePath("/eu")).toEqual({ locale: "eu", path: "/" });
    expect(splitLocalePath("/mapa")).toEqual({ locale: null, path: "/mapa" });
    // Two-letter segments that are not locales are ordinary paths.
    expect(stripLocale("/xx/mapa")).toBe("/xx/mapa");
    expect(stripLocale("/english")).toBe("/english");
  });

  it("localizes internal hrefs and leaves the rest alone", () => {
    expect(localizeHref("/rutas", "es")).toBe("/rutas");
    expect(localizeHref("/rutas?x=1#a", "fr")).toBe("/fr/rutas?x=1#a");
    expect(localizeHref("/", "de")).toBe("/de");
    expect(localizeHref("/en/mapa", "it")).toBe("/it/mapa");
    expect(localizeHref("/en/mapa", "es")).toBe("/mapa");
    expect(localizeHref("/#lugares", "en")).toBe("/en#lugares");
    expect(localizeHref("https://urbsregia.eu", "en")).toBe("https://urbsregia.eu");
    expect(localizeHref("//cdn.example/x", "en")).toBe("//cdn.example/x");
    expect(localizeHref("#main", "en")).toBe("#main");
    expect(localizeHref("/admin/lugares", "en")).toBe("/admin/lugares");
  });

  it("knows its locales", () => {
    expect(isLocale("gl")).toBe(true);
    expect(isLocale("va")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});

describe("decideLocaleRoute", () => {
  const route = (pathname: string, cookie?: string, acceptLanguage: string | null = null) => decideLocaleRoute({ pathname, cookie, acceptLanguage });

  it("serves unprefixed Spanish through an internal rewrite", () => {
    expect(route("/")).toMatchObject({ kind: "rewrite", pathname: "/es", variesByVisitor: true });
    expect(route("/rutas/x")).toMatchObject({ kind: "rewrite", pathname: "/es/rutas/x" });
  });

  it("redirects /es/… to the single Spanish address", () => {
    expect(route("/es/mapa")).toMatchObject({ kind: "redirect", pathname: "/mapa" });
    expect(route("/es")).toMatchObject({ kind: "redirect", pathname: "/" });
  });

  it("renders prefixed languages as they are, with hreflang alternates", () => {
    const decision = route("/en/mapa", "fr", "de");
    expect(decision).toMatchObject({ kind: "next", pathname: "/en/mapa" });
    expect(decision.alternates).toContainEqual({ hreflang: "eu", href: "/eu/mapa" });
    expect(decision.alternates).toContainEqual({ hreflang: "x-default", href: "/mapa" });
  });

  it("sends an unprefixed visit to the chosen language, then the browser's", () => {
    expect(route("/mapa", "eu", "en")).toMatchObject({ kind: "redirect", pathname: "/eu/mapa" });
    expect(route("/mapa", undefined, "en-GB,en;q=0.9")).toMatchObject({ kind: "redirect", pathname: "/en/mapa" });
    // Choosing Spanish wins over the browser language.
    expect(route("/mapa", "es", "en")).toMatchObject({ kind: "rewrite", pathname: "/es/mapa" });
    // An unknown cookie value is ignored.
    expect(route("/mapa", "klingon", "it")).toMatchObject({ kind: "redirect", pathname: "/it/mapa" });
  });

  it("keeps the admin Spanish-only", () => {
    expect(route("/admin", undefined, "en")).toMatchObject({ kind: "rewrite", pathname: "/es/admin" });
    expect(route("/en/admin/lugares")).toMatchObject({ kind: "redirect", pathname: "/admin/lugares" });
  });
});

describe("translator", () => {
  it("fills placeholders and leaves unknown ones visible", () => {
    expect(formatMessage("Abre a las {time}", { time: "10:00" })).toBe("Abre a las 10:00");
    expect(formatMessage("{a} y {b}", { a: 1 })).toBe("1 y {b}");
  });

  it("picks plural forms per language and falls back to Spanish for a missing key", () => {
    const es = { "stops.one": "{count} parada", "stops.other": "{count} paradas", hello: "Hola" };
    const en = { "stops.one": "{count} stop", "stops.other": "{count} stops" } as unknown as typeof es;
    const t = createTranslator("en", en, es);
    expect(t.plural("stops", 1)).toBe("1 stop");
    expect(t.plural("stops", 3)).toBe("3 stops");
    expect(t("hello")).toBe("Hola");
    expect(createTranslator("fr", { "n.one": "{count} arrêt", "n.other": "{count} arrêts" }).plural("n", 0)).toBe("0 arrêt");
    expect(t.locale).toBe("en");
  });
});
