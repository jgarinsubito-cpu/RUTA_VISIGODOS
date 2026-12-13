import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The whole UI, the content admin included, uses the type scale and radii of app/globals.css
 * (docs/rediseno-visual.md, docs/identidad-visual.md): no loose Tailwind sizes (text-sm, text-2xl…),
 * one-off pixel sizes or large stock radii; the serif only in titles of 22px or more; corners of
 * 4–8px, so `rounded-full` is for circles (dots, round icon buttons, markers), never a pill of text.
 */
const ROOTS = [join(__dirname), join(__dirname, "..", "app")];
const LOOSE = [
  { name: "tamaño de letra suelto", pattern: /\btext-(xs|sm|base|lg|xl|[2-9]xl)\b/g },
  { name: "tamaño de letra en píxeles", pattern: /\btext-\[[0-9.]+(px|rem)\]/g },
  { name: "radio fuera de los tokens", pattern: /\brounded-(lg|xl|2xl|3xl)\b/g },
];
/** Lines that break a rule of the identity (class strings are written on one line). */
const LINE_RULES = [
  {
    name: "serif por debajo de 22 px",
    test: (line: string) =>
      /\bfont-display\b/.test(line) &&
      (/\btext-(2xs|caption|body|lead)\b/.test(line) || !/\btext-(title|heading|heading-lg|display|display-lg)\b/.test(line)),
  },
  { name: "píldora con texto (rounded-full con relleno lateral)", test: (line: string) => /\brounded-full\b/.test(line) && /\bp[xl]-[0-9]/.test(line) },
];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return path.endsWith(".tsx") ? [path] : [];
  });
}

describe("tokens de diseño", () => {
  it("la interfaz no usa tamaños ni radios sueltos", () => {
    const found = ROOTS.flatMap(files).flatMap((file) => {
      const source = readFileSync(file, "utf8");
      return LOOSE.flatMap(({ name, pattern }) =>
        [...source.matchAll(pattern)].map((m) => `${file.split("/src/")[1]}: ${m[0]} (${name})`),
      );
    });
    expect(found).toEqual([]);
  });

  it("la serif va solo en títulos de 22 px o más y las píldoras de texto tienen esquinas de 4 px", () => {
    const found = ROOTS.flatMap(files).flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .flatMap((line, i) => LINE_RULES.filter((r) => r.test(line)).map((r) => `${file.split("/src/")[1]}:${i + 1} (${r.name})`)),
    );
    expect(found).toEqual([]);
  });
});
