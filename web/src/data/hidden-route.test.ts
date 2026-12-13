import { describe, expect, it } from "vitest";
import { collectCredits } from "@/domain/credits";
import { parseCatalog } from "@/domain/editorial/schema";
import { validateCatalog } from "@/domain/editorial/validate";
import { demoCatalog, getRoute, getRouteBySlug, routes, withCatalog } from "./content";

/** A route marked hidden in /admin leaves the visitor app without deleting anything. */
describe("ruta oculta", () => {
  const demo = demoCatalog();
  const target = demo.routes[0];
  const hidden = { ...demo, routes: demo.routes.map((r) => (r.id === target.id ? { ...r, hidden: true } : r)) };

  it("is left out of the routes, by id and by slug", () => {
    withCatalog(hidden, () => {
      expect(routes().map((r) => r.id)).not.toContain(target.id);
      expect(routes()).toHaveLength(demo.routes.length - 1);
      expect(getRoute(target.id)).toBeUndefined();
      expect(getRouteBySlug(target.slug)).toBeUndefined();
    });
    expect(withCatalog(demo, () => getRoute(target.id))).toBeDefined();
  });

  it("keeps the flag through publication, with a warning for whoever publishes", () => {
    const parsed = parseCatalog(hidden);
    expect(parsed.ok && parsed.value.routes.find((r) => r.id === target.id)?.hidden).toBe(true);
    const issues = validateCatalog(hidden);
    expect(issues.some((i) => i.severity === "warning" && i.id === target.id && /oculta/i.test(i.message))).toBe(true);
    expect(issues.some((i) => i.severity === "error")).toBe(false);
  });

  it("drops the hidden route's illustrated map from the credits, not the others'", () => {
    const map = { src: "/images/ruta/mapa.jpg", width: 100, height: 100, alt: "Mapa", caption: "Mapa", credit: "Ilustración: prueba", pins: [] };
    const withMaps = { ...hidden, routes: hidden.routes.map((r) => ({ ...r, illustratedMap: map })) };
    const where = collectCredits(withMaps).maps.map((m) => m.where);
    expect(where).not.toContain(target.name);
    expect(where).toEqual(demo.routes.filter((r) => r.id !== target.id).map((r) => r.name));
  });
});
