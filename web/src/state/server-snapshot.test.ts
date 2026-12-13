import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { demoCatalog, withCatalog } from "@/data/content";
import { useAppState } from "./store";

function Area() {
  return createElement("span", null, useAppState((s) => s.context.area));
}

/**
 * The server and the browser render the first pass from the same snapshot. Its trip area is the
 * region of the version being rendered, whatever was installed when the store module loaded: in the
 * browser that was always the bundled demo, so «Tu día» named another region than the server (#418).
 */
describe("useAppState server snapshot", () => {
  it("uses the region of the catalog version being rendered", () => {
    const demo = demoCatalog();
    const published = { ...demo, showcase: { ...demo.showcase, regionName: "Región publicada" } };
    expect(withCatalog(published, () => renderToString(createElement(Area)))).toBe("<span>Región publicada</span>");
    expect(renderToString(createElement(Area))).toBe(`<span>${demo.showcase.regionName}</span>`);
  });
});
