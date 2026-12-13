import { readFileSync } from "node:fs";
import { NEARBY_SEARCH_CAP } from "@/domain/nearby-services";
import { takeSearch } from "./google-maps";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isGoogleMapsKey } from "./google-maps-key";

describe("interruptor de Servicios cercanos", () => {
  it("se apaga sin clave o con la clave vacía", () => {
    expect(isGoogleMapsKey(undefined)).toBe(false);
    expect(isGoogleMapsKey("")).toBe(false);
    expect(isGoogleMapsKey("   ")).toBe(false);
    expect(isGoogleMapsKey("clave-de-prueba")).toBe(true);
  });

  it("solo usa la clave de navegador y solo el loader carga el script de Google", () => {
    const src = join(__dirname, "..");
    const key = readFileSync(join(__dirname, "google-maps-key.ts"), "utf8");
    const loader = readFileSync(join(__dirname, "google-maps.ts"), "utf8");
    expect(key).toContain("process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY");
    expect(key).not.toMatch(/process\.env\.GOOGLE_MAPS_API_KEY/);
    expect(loader).toContain("https://maps.googleapis.com/maps/api/js?");
    const results = readFileSync(join(src, "components/place/NearbyResults.tsx"), "utf8");
    const shell = readFileSync(join(src, "components/place/NearbyServicesSection.tsx"), "utf8");
    const server = readFileSync(join(src, "components/place/NearbyServices.tsx"), "utf8");
    const panel = readFileSync(join(src, "components/place/PlacePanel.tsx"), "utf8");
    const finder = readFileSync(join(src, "components/services/NearbyServicesFinder.tsx"), "utf8");
    // The section shell loads the Google part on demand, never statically.
    expect(shell).toMatch(/lazy\(\(\) => import\("\.\/NearbyResults"\)\)/);
    expect(shell).not.toMatch(/from "@\/lib\/google-maps"/);
    // Prepared on the server and passed in by the place page: the map and chat panels never carry it.
    expect(server).not.toMatch(/^"use client"/);
    expect(finder).not.toMatch(/^"use client"/);
    expect(panel).not.toMatch(/import [^;]*Nearby/);
    // Nothing from Google is written to device storage.
    for (const file of [results, shell, finder, loader]) expect(file).not.toMatch(/localStorage|sessionStorage|indexedDB|caches\./);
  });
});

describe("tope de búsquedas de la pestaña", () => {
  it("deja hacer 40 y ninguna más", () => {
    const taken = Array.from({ length: NEARBY_SEARCH_CAP + 5 }, () => takeSearch());
    expect(taken.filter(Boolean)).toHaveLength(NEARBY_SEARCH_CAP);
    expect(taken.slice(NEARBY_SEARCH_CAP).some(Boolean)).toBe(false);
  });
});
