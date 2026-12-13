import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { confirmedProjectCredits, FUNDING, LEGAL, PENDING_PART, PROJECT_CREDITS, RECIPIENTS } from "@/data/legal";
import { pendingLabel, Val } from "./LegalPage";
import { FundingMark } from "./SiteFooter";

/** No visitor reads a "[…]" placeholder: pending values are marked in words, unconfirmed blocks wait. */
describe("datos pendientes", () => {
  const html = (text: string) => renderToStaticMarkup(createElement(Val, null, text));

  it("Val never shows the brackets nor the note inside them", () => {
    const values = [LEGAL.domain, ...Object.values(LEGAL.owner), ...Object.values(RECIPIENTS).flatMap((r) => [r.name, r.location]), "[confirmar plazo]"];
    for (const v of values) expect(html(v)).not.toMatch(/[[\]]/);
    expect(html("[Razón social del titular]")).toContain("Dato pendiente");
    expect(html("Fotografía [confirmar]")).toBe('<span>Fotografía </span><mark class="rounded-sm bg-warn-soft px-1 text-caption font-semibold text-ink">Pendiente de confirmar</mark>');
    expect(pendingLabel("[Autoría de la grabación pendiente]")).toBe("Autoría de la grabación pendiente");
  });

  it("the grant mark waits for the official logo, with no placeholder", () => {
    const mark = renderToStaticMarkup(createElement(FundingMark));
    if (FUNDING.logo) expect(mark).toContain(FUNDING.text);
    else expect(mark).toBe("");
  });

  it("the grant mark shows the official logo file, with its own proportions and a text alternative", () => {
    const logo = FUNDING.logo;
    expect(logo, "la ayuda exige el logotipo junto a la frase").not.toBeNull();
    if (!logo) return;
    // PNG header: width and height are the big-endian words at bytes 16 and 20.
    const png = readFileSync(join(__dirname, "../../../public", logo.src));
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([logo.width, logo.height]);
    const mark = renderToStaticMarkup(createElement(FundingMark));
    expect(mark).toContain(`alt="${FUNDING.logoAlt}"`);
    expect(FUNDING.logoAlt).toMatch(/Ministerio de Cultura/);
    const [w, h] = [Number(mark.match(/width="(\d+)"/)?.[1]), Number(mark.match(/height="(\d+)"/)?.[1])];
    // Relative: the drawn height is rounded to whole pixels, which a wide lock-up feels more.
    expect(Math.abs((w / h) / (logo.width / logo.height) - 1)).toBeLessThan(0.01);
  });

  it("project credits with an unconfirmed name or role are not shown", () => {
    const shown = confirmedProjectCredits();
    for (const g of shown) {
      expect(g.entries.length).toBeGreaterThan(0);
      for (const e of g.entries) expect(PENDING_PART.test(`${e.name} ${e.role}`)).toBe(false);
    }
    const confirmed = PROJECT_CREDITS.flatMap((g) => g.entries).filter((e) => !PENDING_PART.test(`${e.name} ${e.role}`));
    expect(shown.flatMap((g) => g.entries)).toEqual(confirmed);
  });
});
