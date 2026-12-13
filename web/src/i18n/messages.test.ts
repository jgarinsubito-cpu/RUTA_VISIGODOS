import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LOCALES } from "./locales";
import { catalogLocales, getMessages, referenceMessages } from "./messages";

const reference = referenceMessages();
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("message catalogs", () => {
  it("exist for every locale", () => {
    expect(catalogLocales()).toEqual([...LOCALES]);
  });

  for (const locale of LOCALES) {
    describe(locale, () => {
      const messages = getMessages(locale);

      it("have exactly the Spanish namespaces and keys", () => {
        expect(Object.keys(messages).sort()).toEqual(Object.keys(reference).sort());
        for (const [ns, dict] of Object.entries(reference)) {
          expect(Object.keys(messages[ns as keyof typeof messages]).sort(), `${locale}/${ns}`).toEqual(Object.keys(dict).sort());
        }
      });

      it("have no empty text and the same placeholders as Spanish", () => {
        for (const [ns, dict] of Object.entries(reference)) {
          const translated = messages[ns as keyof typeof messages] as Record<string, string>;
          for (const [key, spanish] of Object.entries(dict as Record<string, string>)) {
            const text = translated[key];
            expect(text?.trim(), `${locale}/${ns}.${key} is empty`).toBeTruthy();
            expect(placeholders(text), `${locale}/${ns}.${key} placeholders`).toEqual(placeholders(spanish));
          }
        }
      });

      it("have every plural with an `other` form", () => {
        for (const dict of Object.values(messages) as Record<string, string>[]) {
          for (const key of Object.keys(dict).filter((k) => /\.(zero|one|two|few|many)$/.test(k))) {
            expect(dict[key.replace(/\.\w+$/, ".other")], `${locale} ${key}`).toBeDefined();
          }
        }
      });
    });
  }

  it("are really translated: most texts differ from Spanish in every other language", () => {
    const all = Object.values(reference).flatMap((dict) => Object.entries(dict as Record<string, string>));
    for (const locale of LOCALES.filter((l) => l !== "es")) {
      const messages = getMessages(locale) as unknown as Record<string, Record<string, string>>;
      const same = Object.entries(reference).flatMap(([ns, dict]) =>
        Object.entries(dict as Record<string, string>).filter(([key, text]) => messages[ns][key] === text && /[a-záéíóúñ]{4}/i.test(text)),
      );
      expect(same.length / all.length, `${locale}: ${same.length} texts identical to Spanish`).toBeLessThan(locale === "gl" ? 0.3 : 0.15); // Galician shares much vocabulary with Spanish
    }
  });
});

/** Visitor screens must not hard-code Spanish UI text; the admin is Spanish-only by design. */
describe("no hard-coded UI text in visitor components", () => {
  const root = join(__dirname, "..", "components");
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) {
        if (name !== "admin") walk(path);
      } else if (name.endsWith(".tsx")) files.push(path);
    }
  };
  walk(root);

  /** Names that are the same in every language. */
  const BRAND = new Set(["Ruta Visigoda"]);

  it("finds no JSX text with Spanish words", () => {
    const offenders = files.flatMap((file) => {
      const source = readFileSync(file, "utf8").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
      // Text between tags: >Some words< with at least two words, outside expressions.
      return [...source.matchAll(/>\s*([A-ZÁÉÍÓÚÑ¿¡][^<>{}\n]*\s[^<>{}\n]*[a-záéíóúñ][^<>{}\n]*)\s*</g)]
        // Type arguments (`Partial<…; …>`) look like tags; UI text has no semicolons.
        .filter((m) => !BRAND.has(m[1].trim()) && !m[1].includes(";"))
        .map((m) => `${file.split(/[\\/]components[\\/]/)[1]}: ${m[1].trim()}`);
    });
    expect(offenders).toEqual([]);
  });
});
