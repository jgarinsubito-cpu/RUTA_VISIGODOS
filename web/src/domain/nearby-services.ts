/**
 * «Servicios cercanos» of a place (docs/SERVICIOS-CERCANOS.md): what Google Maps is asked for and
 * how far from the place. Pure, no Google code: the list itself is drawn in the browser by Google's
 * Places UI Kit (components/place/NearbyResults.tsx) and nothing it returns is kept. The Google Maps
 * search links stand in for the list offline or when Google fails, and need no key.
 */
import { distanceMeters } from "./geo";
import { INTL_TAG, type Locale } from "@/i18n/locales";
import { activeT } from "@/i18n/runtime";
import type { T } from "@/i18n/types";
import type { Site } from "./types";

export type NearbyCategoryId = "comer" | "dormir" | "aparcar" | "farmacia";

export interface NearbyCategory {
  id: NearbyCategoryId;
  /** Google place types (Places API, table A) the search keeps. */
  types: readonly string[];
  /** Match only the place's main type: a hotel with a restaurant is not a place to eat. */
  primaryOnly: boolean;
  /**
   * Nearest first, from the place's coordinates. The search is a circle restriction (never a bias),
   * so nothing beyond the radius comes back; within it, popularity would put a well-known place 2 km
   * away before one at the door, which «cerca» does not mean.
   */
  rank: "DISTANCE";
}

export const NEARBY_CATEGORIES: readonly NearbyCategory[] = [
  { id: "comer", types: ["restaurant"], primaryOnly: true, rank: "DISTANCE" },
  { id: "dormir", types: ["lodging"], primaryOnly: false, rank: "DISTANCE" },
  { id: "aparcar", types: ["parking"], primaryOnly: false, rank: "DISTANCE" },
  { id: "farmacia", types: ["pharmacy"], primaryOnly: false, rank: "DISTANCE" },
];

/** Results per category. Google bills each list once, whatever its length. */
export const NEARBY_MAX_RESULTS = 8;
/**
 * Searches (lists) a browser tab may ask Google for, counted in memory across the place pages and
 * /servicios, on top of never asking twice for the same list. Beyond it, only the search links.
 */
export const NEARBY_SEARCH_CAP = 40;
/** Search radius in a town centre, walked. */
export const TOWN_RADIUS_M = 500;
/** Search radius in a village or the countryside, reached by car. */
export const COUNTRY_RADIUS_M = 3000;
/** A place with at least this many other places of the catalog this close is in a town centre. */
const TOWN_NEIGHBOURS = 4;
const NEIGHBOUR_DISTANCE_M = 1500;

type Located = Pick<Site, "id" | "coordinates">;

/** Coordinates a search can be centred on (not missing, not 0,0, within range). */
export function hasUsableCoordinates(site: Pick<Site, "coordinates">): boolean {
  const c = site.coordinates as Partial<Site["coordinates"]> | undefined;
  if (!c || typeof c.lat !== "number" || typeof c.lng !== "number") return false;
  if (!Number.isFinite(c.lat) || !Number.isFinite(c.lng)) return false;
  if (c.lat === 0 && c.lng === 0) return false;
  return Math.abs(c.lat) <= 90 && Math.abs(c.lng) <= 180;
}

/**
 * How far to search: about 500 m where the places of the route stand close together (a town centre,
 * seen on foot) and about 3 km where they are scattered (villages and fields, reached by car). Read
 * from the catalog itself, so no town is named in code (product rule 8).
 */
export function nearbyRadiusMeters(site: Located, all: readonly Located[]): number {
  const neighbours = all.filter(
    (other) => other.id !== site.id && hasUsableCoordinates(other) && distanceMeters(site.coordinates, other.coordinates) <= NEIGHBOUR_DISTANCE_M,
  ).length;
  return neighbours >= TOWN_NEIGHBOURS ? TOWN_RADIUS_M : COUNTRY_RADIUS_M;
}

/** "500 m", "3 km". */
export function formatRadius(meters: number, locale: Locale = "es"): string {
  return meters < 1000 ? `${meters} m` : `${(meters / 1000).toLocaleString(INTL_TAG[locale], { maximumFractionDigits: 1 })} km`;
}

/** Google Maps search of a category near the place (Maps URLs: official, no key, opens the app on phones). */
export function mapsSearchUrl(category: Pick<NearbyCategory, "id">, site: Pick<Site, "name" | "locality">, t: T<"services"> = activeT("services")): string {
  const query = t("nearby.search", { category: t(`nearby.query.${category.id}`), name: site.name, town: site.locality });
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Directions to a place chosen in the list, by its Google place id; built when tapped, never kept. */
export function mapsDirectionsUrl(place: { id: string; lat: number; lng: number }): string {
  const destination = `${place.lat},${place.lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&destination_place_id=${encodeURIComponent(place.id)}`;
}

/** The choices as the section shows them (id and label only). */
export function nearbyChoices(t: T<"services"> = activeT("services")): { id: NearbyCategoryId; label: string }[] {
  return NEARBY_CATEGORIES.map((c) => ({ id: c.id, label: nearbyLabel(c.id, t) }));
}

/** Label of a category's choice in the section. */
export function nearbyLabel(id: NearbyCategoryId, t: T<"services"> = activeT("services")): string {
  return t(`nearby.cat.${id}`);
}

/** What the browser needs of one place to search near it: prepared on the server (nearbyPlace). */
export interface NearbyPlace {
  /** The place's id: keys its lists, so going back to it asks Google nothing again. */
  key: string;
  name: string;
  locality: string;
  center: { lat: number; lng: number };
  radius: number;
  /** "500 m", "3 km". */
  radiusLabel: string;
  /** Google Maps searches, one per category. */
  links: { id: NearbyCategoryId; label: string; href: string }[];
}

type Searchable = Pick<Site, "id" | "name" | "locality" | "coordinates">;

/** The search of one place: its centre, the radius it gets in the catalog and its fallback links. */
export function nearbyPlace(site: Searchable, all: readonly Located[], t: T<"services"> = activeT("services")): NearbyPlace {
  const radius = nearbyRadiusMeters(site, all);
  return {
    key: site.id,
    name: site.name,
    locality: site.locality,
    center: { lat: site.coordinates.lat, lng: site.coordinates.lng },
    radius,
    radiusLabel: formatRadius(radius, t.locale),
    links: NEARBY_CATEGORIES.map((c) => ({ id: c.id, label: t(`nearby.link.${c.id}`), href: mapsSearchUrl(c, site, t) })),
  };
}

/**
 * The places of /servicios grouped by town: the towns in the order the catalog gives (its showcase),
 * any other after them, and the places of each by name. Places without usable coordinates are left out.
 */
export function placesByTown<T extends Pick<Site, "name" | "locality" | "coordinates">>(
  places: readonly T[],
  townOrder: readonly string[],
): { town: string; places: T[] }[] {
  const usable = places.filter(hasUsableCoordinates);
  const towns = [...new Set(usable.map((p) => p.locality))].sort((a, b) => {
    const ia = townOrder.indexOf(a);
    const ib = townOrder.indexOf(b);
    if (ia !== ib) return (ia < 0 ? Infinity : ia) - (ib < 0 ? Infinity : ib);
    return a.localeCompare(b, "es");
  });
  return towns.map((town) => ({
    town,
    places: usable.filter((p) => p.locality === town).sort((a, b) => a.name.localeCompare(b.name, "es")),
  }));
}
