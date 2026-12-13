import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { APPEARANCE_KEY, APPEARANCE_SCRIPT, DISPLAY_KEY, THEME_COLOR, parseAppearance, parseTextSize } from "./appearance";

describe("parseAppearance", () => {
  it("follows the system with normal contrast unless a valid choice was kept", () => {
    expect(parseAppearance(null)).toEqual({ colorMode: "system", highContrast: false });
    expect(parseAppearance("dark")).toEqual({ colorMode: "system", highContrast: false });
    expect(parseAppearance({ colorMode: "sepia", highContrast: "yes" })).toEqual({ colorMode: "system", highContrast: false });
    expect(parseAppearance({ colorMode: "dark", highContrast: true })).toEqual({ colorMode: "dark", highContrast: true });
    expect(parseAppearance({ colorMode: "light" })).toEqual({ colorMode: "light", highContrast: false });
  });
});

describe("parseTextSize", () => {
  it("reads the two larger steps, and older answers that only said larger", () => {
    expect(parseTextSize(null)).toBe("normal");
    expect(parseTextSize({ textSize: "larger" })).toBe("larger");
    expect(parseTextSize({ textSize: "large" })).toBe("large");
    expect(parseTextSize({ textSize: "normal", largerText: true })).toBe("normal");
    expect(parseTextSize({ largerText: true })).toBe("large");
    expect(parseTextSize({ textSize: "huge", largerText: true })).toBe("large");
    expect(parseTextSize({ textSize: "huge" })).toBe("normal");
  });
});

/** Runs the inline <head> script against a fake page, as the browser does before the first paint. */
function runScript(storage: Record<string, string> | "blocked") {
  const attrs = new Map<string, string>();
  const metas = [
    { media: "(prefers-color-scheme: light)", content: "" },
    { media: "(prefers-color-scheme: dark)", content: "" },
  ];
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) => attrs.set(name, value),
      removeAttribute: (name: string) => attrs.delete(name),
    },
    querySelectorAll: () =>
      metas.map((m) => ({
        getAttribute: (name: string) => (name === "media" ? m.media : m.content),
        setAttribute: (_: string, value: string) => {
          m.content = value;
        },
      })),
  };
  const localStorage = {
    getItem: (key: string) => {
      if (storage === "blocked") throw new Error("SecurityError");
      return storage[key] ?? null;
    },
  };
  new Function("document", "localStorage", APPEARANCE_SCRIPT)(document, localStorage);
  return { attrs: Object.fromEntries(attrs), metas: metas.map((m) => m.content) };
}

describe("appearance script", () => {
  it("leaves the system in charge when nothing was chosen", () => {
    expect(runScript({})).toEqual({ attrs: {}, metas: [THEME_COLOR.light, THEME_COLOR.dark] });
  });

  it("applies a chosen mode and high contrast before the page paints", () => {
    const result = runScript({ [APPEARANCE_KEY]: JSON.stringify({ colorMode: "dark", highContrast: true }) });
    expect(result.attrs).toEqual({ "data-theme": "dark", "data-contrast": "more" });
    expect(result.metas).toEqual([THEME_COLOR.dark, THEME_COLOR.dark]);
    expect(runScript({ [APPEARANCE_KEY]: JSON.stringify({ colorMode: "light" }) }).metas).toEqual([THEME_COLOR.light, THEME_COLOR.light]);
  });

  it("also applies the account screen's larger text and less motion", () => {
    const result = runScript({ [DISPLAY_KEY]: JSON.stringify({ largerText: true, reduceMotion: true }) });
    expect(result.attrs).toEqual({ "data-text-size": "large", "data-motion": "reduce" });
  });

  it("applies either step of larger text as parseTextSize reads it", () => {
    const size = (display: unknown) => runScript({ [DISPLAY_KEY]: JSON.stringify(display) }).attrs["data-text-size"] ?? "normal";
    for (const display of [{ textSize: "larger" }, { textSize: "large" }, { textSize: "normal", largerText: true }, { largerText: true }, { textSize: "huge", largerText: true }, {}]) {
      expect(size(display), JSON.stringify(display)).toBe(parseTextSize(display));
    }
  });

  it("ignores damaged values and blocked storage", () => {
    expect(runScript({ [APPEARANCE_KEY]: "{oops", [DISPLAY_KEY]: "42" }).attrs).toEqual({});
    expect(runScript({ [APPEARANCE_KEY]: JSON.stringify({ colorMode: "neon", highContrast: 1 }) }).attrs).toEqual({});
    expect(() => runScript("blocked")).not.toThrow();
  });
});

/** The declarations of the first rule with exactly this selector in globals.css. */
function block(css: string, selector: string): string[] {
  const start = css.indexOf(`${selector} {`);
  expect(start, selector).toBeGreaterThanOrEqual(0);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return body
    .split(";")
    .map((d) => d.trim())
    .filter(Boolean);
}

describe("globals.css colour modes", () => {
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

  it("forces dark with exactly the colours the system's dark mode uses", () => {
    const system = block(css, ':root:not([data-theme="light"])');
    expect(system.length).toBeGreaterThan(10);
    expect(block(css, ':root[data-theme="dark"]')).toEqual(system);
  });

  it("gives the menu's high contrast exactly the system's, using only existing colours", () => {
    const system = block(css, ':root:not([data-contrast="none"])');
    expect(block(css, ':root[data-contrast="more"]')).toEqual(system);
    for (const declaration of system) expect(declaration).toMatch(/^--[a-z-]+: var\(--[a-z-]+\)$/);
  });
});
