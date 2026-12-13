import { describe, expect, it } from "vitest";
import { mosaicSizes } from "./RouteCard";
import { cardSizes } from "./SiteCard";

/**
 * Card thumbnails ask for a file at least as wide as the photo is drawn, so at DPR 2 the browser
 * picks one of at least twice that width and the photo is never blown up. The widths below were
 * measured in the browser (Explorar, /rutas and a route's page, 320–1920px). With object-cover a
 * photo wider than its frame is drawn wider than the frame: a 3:2 photo in a square cell is 1.5
 * times the cell. Before this test the mosaic asked for 120px everywhere and drew 3:2 photos at
 * 240px on desktop: at DPR 2 it got the 256px file for 480px.
 */

/** The width `sizes` gives at a viewport width, as the browser reads it (first matching condition). */
function requested(sizes: string, viewport: number): number {
  for (const entry of sizes.split(/,\s*(?![^()]*\))/)) {
    const m = entry.trim().match(/^(?:\(min-width:\s*(\d+)px\)\s+)?(.+)$/);
    if (!m) throw new Error(`sizes no reconocido: ${entry}`);
    if (m[1] && viewport < Number(m[1])) continue;
    const length = m[2];
    const px = length.match(/^(\d+(?:\.\d+)?)px$/);
    if (px) return Number(px[1]);
    const calc = length.match(/^calc\(\(100vw - (\d+)px\) \* ([\d.]+)\)$/);
    if (calc) return (viewport - Number(calc[1])) * Number(calc[2]);
    throw new Error(`longitud no reconocida: ${length}`);
  }
  throw new Error("ninguna condición");
}

const portrait = { width: 1200, height: 1800 };
const threeTwo = { width: 1800, height: 1200 };
const panorama = { width: 1800, height: 1005 };

describe("miniaturas nítidas", () => {
  // [viewport, widest square cell measured on any of the pages]
  const mosaicCells: [number, number][] = [
    [320, 80.7],
    [375, 99],
    [767, 229.7],
    [768, 48],
    [1440, 163.3],
    [1920, 166],
  ];

  it("the route mosaic asks for the width each photo is drawn at, cropped into its square cell", () => {
    for (const [viewport, cell] of mosaicCells) {
      for (const image of [portrait, threeTwo, panorama]) {
        const drawn = cell * Math.max(1, image.width / image.height);
        expect(requested(mosaicSizes(image), viewport), `${viewport}px, ${image.width}×${image.height}`).toBeGreaterThanOrEqual(drawn - 0.5);
      }
    }
  });

  // [viewport, widest card photo measured on any of the place lists, its frame ratio]
  const cardPhotos: [number, number, number][] = [
    [375, 96, 1],
    [607, 96, 1],
    [620, 282, 4 / 3],
    [700, 322, 4 / 3],
    [767, 355.5, 4 / 3],
    [900, 96, 1],
    [1104, 371.5, 4 / 3],
    [1280, 298.7, 4 / 3],
    [1360, 325, 4 / 3],
    [1440, 258, 4 / 3],
    [1920, 266, 4 / 3],
  ];

  it("a place card asks for the width its photo is drawn at, in the list's real columns", () => {
    for (const [viewport, frame, ratio] of cardPhotos) {
      for (const image of [portrait, threeTwo, panorama]) {
        const drawn = frame * Math.max(1, image.width / image.height / ratio);
        expect(requested(cardSizes(image), viewport), `${viewport}px, ${image.width}×${image.height}`).toBeGreaterThanOrEqual(drawn - 0.5);
      }
    }
  });

  it("without a photo nothing is asked beyond the frame", () => {
    expect(mosaicSizes(undefined)).toBe("(min-width: 768px) 168px, calc((100vw - 78px) * 0.3333)");
    expect(cardSizes(undefined)).toBe("(min-width: 1361px) 266px, (min-width: 1105px) 330px, (min-width: 608px) 380px, 96px");
  });
});
