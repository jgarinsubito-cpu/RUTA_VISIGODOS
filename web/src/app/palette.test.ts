import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The contrast table of docs/identidad-visual.md, checked against the colours in globals.css for
 * the light and the dark mode: AAA (7:1) for reading text, secondary text, accent text and the text
 * on actions; AA (4.5:1) for status words; 3:1 for outlines of fields and for selection marks.
 * Antique gold (`--oro`) is ornament only and has no row: it never carries text or meaning.
 */
const css = readFileSync(join(__dirname, "globals.css"), "utf8");

function block(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  const body = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}

const light = block(":root");
const dark = { ...light, ...block(':root[data-theme="dark"]') };

function hex(vars: Record<string, string>, name: string): string {
  const value = vars[name];
  const ref = value?.match(/^var\(--([\w-]+)\)$/);
  return ref ? hex(vars, ref[1]) : value;
}

function luminance(color: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** [foreground, background, minimum, what it is]. */
const PAIRS: [string, string, number, string][] = [
  ["ink", "ivory", 7, "texto de lectura sobre la página"],
  ["ink", "surface", 7, "texto de lectura sobre tarjetas"],
  ["ink", "surface-muted", 7, "texto sobre piedra"],
  ["ink-muted", "ivory", 7, "texto secundario sobre la página"],
  ["ink-muted", "surface", 7, "texto secundario sobre tarjetas"],
  ["ink-muted", "surface-muted", 7, "texto secundario sobre piedra"],
  ["accent", "ivory", 7, "granate como texto sobre la página"],
  ["accent", "surface", 7, "granate como texto sobre tarjetas"],
  ["on-primary", "primary", 7, "texto de los botones principales"],
  ["on-primary", "primary-hover", 7, "texto de los botones principales al pasar"],
  ["primary", "ivory", 3, "selección y botón principal sobre la página"],
  ["primary", "surface", 3, "selección sobre tarjetas"],
  ["field-border", "ivory", 3, "contorno de campos y controles"],
  ["field-border", "surface", 3, "contorno de campos sobre tarjetas"],
  ["ink", "warn-soft", 7, "texto de un aviso"],
  ["ink", "ok-soft", 7, "texto de un aviso correcto"],
  ["warn", "ivory", 4.5, "palabra de aviso"],
  ["warn", "warn-soft", 4.5, "palabra de aviso en su caja"],
  ["danger", "ivory", 4.5, "palabra de error"],
  ["danger", "surface", 4.5, "palabra de error sobre tarjetas"],
  ["ok", "ivory", 4.5, "palabra de correcto"],
  ["ok", "ok-soft", 4.5, "palabra de correcto en su caja"],
];

describe("paleta: contrastes de docs/identidad-visual.md", () => {
  for (const [mode, vars] of [
    ["claro", light],
    ["oscuro", dark],
  ] as const) {
    it(`modo ${mode}`, () => {
      const unread = PAIRS.flatMap(([fg, bg]) => [fg, bg]).filter((name) => !/^#[0-9a-f]{6}$/i.test(hex(vars, name) ?? ""));
      expect(unread, "colores que no se pudieron leer de globals.css").toEqual([]);
      const failing = PAIRS.map(([fg, bg, min, what]) => ({ what, ratio: contrast(hex(vars, fg), hex(vars, bg)), min }))
        .filter((p) => p.ratio < p.min)
        .map((p) => `${p.what}: ${p.ratio.toFixed(2)}:1 < ${p.min}:1`);
      expect(failing).toEqual([]);
    });
  }
});
