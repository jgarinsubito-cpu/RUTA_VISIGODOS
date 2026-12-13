import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { I18nProvider } from "@/components/shell/I18nProvider";
import es from "@/i18n/messages/es";
import { describe, expect, it } from "vitest";
import type { Piece, PlaceImage } from "@/domain/types";
import { Gallery } from "./Gallery";
import { toLightbox } from "./lightbox-image";
import { PieceCard } from "./PieceCard";
import { showsWhole, SiteImage } from "./SiteImage";

const render = (el: ReturnType<typeof createElement>) => renderToStaticMarkup(createElement(I18nProvider, { locale: "es", messages: es }, el));

/**
 * Museum pieces are seen whole: a portrait photo (most pieces, like the crowns of Guarrazar) is not
 * cropped in the place and stop headers nor in the galleries, and a piece's own photo never is.
 * Landscape photos and cards keep the crop.
 */
const photo = (width: number, height: number): PlaceImage => ({
  src: `/images/foto-${width}x${height}.jpg`,
  width,
  height,
  alt: "Foto",
  author: "Autor",
  license: "CC BY 4.0",
  focus: "50% 30%",
});
const portrait = photo(1350, 1800);
const landscape = photo(1800, 1200);
const site = (image: PlaceImage) => ({ name: "Lugar", imageTone: "stone" as const, image });

describe("fotos enteras o recortadas", () => {
  it("a portrait photo is shown whole, a landscape or square one keeps the crop", () => {
    expect(showsWhole(portrait)).toBe(true);
    expect(showsWhole(landscape)).toBe(false);
    expect(showsWhole(photo(1000, 1000))).toBe(false);
  });

  it("headers show a portrait photo whole, on piedra; cards still crop it", () => {
    const header = render(createElement(SiteImage, { site: site(portrait), aspect: "aspect-[16/10]", whole: true }));
    expect(header).toContain("object-contain");
    expect(header).not.toContain("object-cover");
    expect(header).toContain("bg-surface-muted");
    const card = render(createElement(SiteImage, { site: site(portrait), aspect: "aspect-square" }));
    expect(card).toContain("object-cover");
    const wideHeader = render(createElement(SiteImage, { site: site(landscape), whole: true }));
    expect(wideHeader).toContain("object-cover");
    expect(wideHeader).toContain("object-position:50% 30%");
  });

  it("the gallery shows portrait photos whole and crops landscape ones", () => {
    const html = render(createElement(Gallery, { images: [portrait, landscape], label: "Imágenes" }));
    expect(html.match(/object-contain/g)).toHaveLength(1);
    expect(html.match(/object-cover/g)).toHaveLength(1);
  });

  it("a piece's photo is never cropped", () => {
    const piece: Piece = {
      id: "piece-prueba" as Piece["id"],
      slug: "prueba",
      name: "Pieza de prueba",
      museum: { name: "Museo" },
      provenance: "Procedencia desconocida",
      material: "Piedra",
      date: "Siglo VII",
      description: "Una pieza.",
      images: [{ src: "/images/pieza.jpg", width: 816, height: 1600, alt: "Fuste", credit: "Foto: Autor", permission: "granted" }],
      claimIds: [],
      demo: false,
    };
    const html = render(createElement(PieceCard, { piece, from: "museum" }));
    expect(html).toContain("object-contain");
    expect(html).not.toContain("object-cover");
    expect(html).toContain("bg-surface-muted");
  });
});

describe("fotos ampliables", () => {
  it("each gallery photo is a labelled button that opens the enlarged view, closed until pressed", () => {
    const html = render(createElement(Gallery, { images: [portrait, landscape], label: "Imágenes" }));
    expect(html.match(/aria-label="Ampliar la foto: Foto"/g)).toHaveLength(2);
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).not.toContain('role="dialog"');
  });

  it("the enlarged view credits the photo like the page does", () => {
    expect(toLightbox({ ...portrait, caption: "Pie" })).toEqual({
      src: portrait.src,
      width: 1350,
      height: 1800,
      alt: "Foto",
      caption: "Pie",
      credit: "Foto: Autor · CC BY 4.0",
    });
  });
});
