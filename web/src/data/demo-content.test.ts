import { describe, expect, it } from "vitest";
import { demoCatalog, showsDemoContent, withCatalog } from "./content";

/** The page-wide demo seals show with demo fixtures only, never with real content («Versión demo» is lib/demo-notice.ts). */
describe("showsDemoContent", () => {
  const demo = demoCatalog();
  const real = {
    ...demo,
    sites: demo.sites.map((s) => ({ ...s, demo: false })),
    routes: demo.routes.map((r) => ({ ...r, demo: false })),
  };

  it("is true with the bundled demo catalog, also the fallback when the store cannot be read", () => {
    expect(withCatalog(demo, showsDemoContent)).toBe(true);
  });

  it("is false with real content", () => {
    expect(withCatalog(real, showsDemoContent)).toBe(false);
  });

  it("is true when a published version still has a place or a route flagged demo", () => {
    expect(withCatalog({ ...real, sites: real.sites.map((s, i) => ({ ...s, demo: i === 0 })) }, showsDemoContent)).toBe(true);
    expect(withCatalog({ ...real, routes: real.routes.map((r, i) => ({ ...r, demo: i === 0 })) }, showsDemoContent)).toBe(true);
  });
});
