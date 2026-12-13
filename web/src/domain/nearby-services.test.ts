import { describe, expect, it } from "vitest";
import {
  COUNTRY_RADIUS_M,
  formatRadius,
  hasUsableCoordinates,
  mapsDirectionsUrl,
  mapsSearchUrl,
  NEARBY_CATEGORIES,
  NEARBY_SEARCH_CAP,
  nearbyPlace,
  nearbyRadiusMeters,
  placesByTown,
  TOWN_RADIUS_M,
} from "./nearby-services";

const at = (id: string, lat: number, lng: number) => ({ id, coordinates: { lat, lng, approximate: false } });

/** A town centre with places a few hundred metres apart, and villages with scattered ones. */
const town = [
  at("museo", 39.8585, -4.0271),
  at("iglesia", 39.8589, -4.0234),
  at("cuevas", 39.8587, -4.0243),
  at("salvador", 39.8567, -4.027),
  at("tome", 39.8569, -4.0278),
  at("afueras", 39.8635, -4.0365),
];
const village = [at("castillo", 39.8106, -4.1462), at("centro", 39.812, -4.1463), at("munecas", 39.8123, -4.1466)];
const fields = [at("yacimiento", 39.8153, -4.1192), at("coto", 39.8208, -4.1077), at("polan", 39.7903, -4.1685)];
const catalog = [...town, ...village, ...fields];

describe("radio de los servicios cercanos", () => {
  it("es corto donde los lugares de la ruta están juntos", () => {
    for (const site of town) expect(nearbyRadiusMeters(site, catalog), site.id).toBe(TOWN_RADIUS_M);
  });

  it("es amplio en los pueblos y el campo, aunque haya dos lugares al lado", () => {
    for (const site of [...village, ...fields]) expect(nearbyRadiusMeters(site, catalog), site.id).toBe(COUNTRY_RADIUS_M);
  });

  it("no cuenta el propio lugar ni los que no tienen coordenadas", () => {
    const broken = [at("a", 0, 0), at("b", 0, 0), at("c", 0, 0), at("d", 0, 0)];
    expect(nearbyRadiusMeters(town[0], [town[0], ...broken])).toBe(COUNTRY_RADIUS_M);
  });

  it("se dice en metros o kilómetros", () => {
    expect(formatRadius(500)).toBe("500 m");
    expect(formatRadius(3000)).toBe("3 km");
    expect(formatRadius(1500)).toBe("1,5 km");
  });
});

describe("coordenadas utilizables", () => {
  it("rechaza 0,0, valores no numéricos y fuera de rango", () => {
    expect(hasUsableCoordinates(at("x", 39.8, -4.0))).toBe(true);
    expect(hasUsableCoordinates(at("x", 0, 0))).toBe(false);
    expect(hasUsableCoordinates(at("x", Number.NaN, -4))).toBe(false);
    expect(hasUsableCoordinates(at("x", 95, -4))).toBe(false);
    expect(hasUsableCoordinates({ coordinates: undefined as never })).toBe(false);
  });
});

describe("categorías", () => {
  it("son comer, dormir, aparcar y farmacia, cada una con tipos de Google", () => {
    expect(NEARBY_CATEGORIES.map((c) => c.id)).toEqual(["comer", "dormir", "aparcar", "farmacia"]);
    for (const c of NEARBY_CATEGORIES) expect(c.types.length).toBeGreaterThan(0);
  });

  it("ordenan todas por distancia: lo más cercano primero", () => {
    for (const c of NEARBY_CATEGORIES) expect(c.rank, c.id).toBe("DISTANCE");
  });

  it("tienen un tope de 40 búsquedas por pestaña", () => {
    expect(NEARBY_SEARCH_CAP).toBe(40);
  });
});

describe("lugares de /servicios", () => {
  const named = (id: string, name: string, locality: string, lat: number, lng: number) => ({ ...at(id, lat, lng), name, locality });
  const places = [
    named("castillo", "Castillo de Guadamur", "Guadamur", 39.8106, -4.1462),
    named("museo", "Museo de los Concilios", "Toledo", 39.8585, -4.0271),
    named("roto", "Sin coordenadas", "Toledo", 0, 0),
    named("iglesia", "Iglesia de San Román", "Toledo", 39.8589, -4.0234),
    named("polan", "Ermita de Polán", "Polán", 39.7903, -4.1685),
  ];

  it("se agrupan por pueblo en el orden del catálogo, por nombre dentro de cada uno, sin los que no tienen coordenadas", () => {
    const groups = placesByTown(places, ["Toledo", "Guadamur"]);
    expect(groups.map((g) => g.town)).toEqual(["Toledo", "Guadamur", "Polán"]);
    expect(groups[0].places.map((p) => p.id)).toEqual(["iglesia", "museo"]);
  });

  it("llevan el radio, el centro y los cuatro enlaces de su ficha", () => {
    const place = nearbyPlace(places[1], catalog);
    expect(place).toMatchObject({ key: "museo", locality: "Toledo", center: { lat: 39.8585, lng: -4.0271 }, radius: TOWN_RADIUS_M, radiusLabel: "500 m" });
    expect(place.links.map((l) => l.id)).toEqual(["comer", "dormir", "aparcar", "farmacia"]);
    expect(new URL(place.links[2].href).searchParams.get("query")).toBe("aparcamiento cerca de Museo de los Concilios, Toledo");
  });
});

describe("enlaces a Google Maps", () => {
  it("usan la URL oficial de búsqueda, sin clave", () => {
    const url = mapsSearchUrl(NEARBY_CATEGORIES[0], { name: "Museo de los Concilios", locality: "Toledo" });
    expect(url.startsWith("https://www.google.com/maps/search/?api=1&query=")).toBe(true);
    expect(new URL(url).searchParams.get("query")).toBe("restaurantes cerca de Museo de los Concilios, Toledo");
    expect(url).not.toMatch(/key=/);
  });

  it("llevan a un sitio elegido por su identificador de Google", () => {
    const url = new URL(mapsDirectionsUrl({ id: "ChIJabc", lat: 39.85, lng: -4.02 }));
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/dir/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("destination")).toBe("39.85,-4.02");
    expect(url.searchParams.get("destination_place_id")).toBe("ChIJabc");
  });
});
