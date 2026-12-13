/**
 * Content access: the only way app code reads places, routes, claims and stories.
 *
 * The current catalog is one published version: the latest snapshot published from the admin
 * (installed by ./published on the server and by CatalogProvider in the browser) or, when no
 * content store is configured, the bundled demo catalog (./catalog). Reads are synchronous and
 * always see one whole version. A test fails if any other app module imports ./catalog.
 *
 * Only published claims are exposed (PLAN.md, assistant step 2): drafts, review and superseded
 * records never reach visitors or the assistant.
 */
import type { Catalog, Piece, PieceId, Route, RouteId, Service, ServiceId, Showcase, Site, SiteId, Stop, StopId, Story, StoryId, TripArea, ValidatedClaim } from "@/domain/types";
import type { TourStop } from "@/domain/tour";
import { tourStopsOf } from "@/domain/tour";
import { localizeCatalog } from "@/domain/content-i18n";
import type { Locale } from "@/i18n/locales";
import { DEFAULT_LOCALE } from "@/i18n/locales";
import { DEMO_CATALOG } from "./catalog";

interface Installed {
  /** The published version as stored: Spanish originals with their translations. */
  base: Catalog;
  /** Language the accessors read in. */
  locale: Locale;
  /** `base` localized for `locale` (domain/content-i18n): what every accessor reads. */
  catalog: Catalog;
  /** Published snapshot number; null for the bundled demo catalog or a preview. */
  version: number | null;
  claims: readonly ValidatedClaim[];
  siteById: Map<SiteId, Site>;
  siteBySlug: Map<string, Site>;
  stopById: Map<StopId, Stop>;
  /** Each place's stops, in order. */
  stopsBySite: Map<SiteId, Stop[]>;
  /** The routes visitors see: a route marked `hidden` is left out everywhere (pages, assistant, planner). */
  routes: readonly Route[];
  routeById: Map<RouteId, Route>;
  routeBySlug: Map<string, Route>;
  claimById: Map<string, ValidatedClaim>;
  storyById: Map<StoryId, Story>;
  tripAreas: readonly TripArea[];
}

function install(base: Catalog, version: number | null, locale: Locale): Installed {
  const catalog = localizeCatalog(base, locale);
  // The catalog should already hold published claims only; the filter guards against one that does not.
  const claims = catalog.claims.filter((c) => c.status === "published");
  const stops = catalog.stops ?? [];
  const stopsBySite = new Map<SiteId, Stop[]>();
  for (const stop of stops) stopsBySite.set(stop.siteId, [...(stopsBySite.get(stop.siteId) ?? []), stop]);
  for (const list of stopsBySite.values()) list.sort((a, b) => a.order - b.order);
  const routes = catalog.routes.filter((r) => !r.hidden);
  return {
    base,
    locale,
    catalog,
    version,
    claims,
    siteById: new Map(catalog.sites.map((s) => [s.id, s])),
    siteBySlug: new Map(catalog.sites.map((s) => [s.slug, s])),
    stopById: new Map(stops.map((s) => [s.id, s])),
    stopsBySite,
    routes,
    routeById: new Map(routes.map((r) => [r.id, r])),
    routeBySlug: new Map(routes.map((r) => [r.slug, r])),
    claimById: new Map(claims.map((c) => [c.id, c])),
    storyById: new Map(catalog.stories.map((s) => [s.id, s])),
    // Areas are keyed by their Spanish names in every language (stored on the device, sent to the assistant).
    tripAreas: [...base.showcase.localities, base.showcase.regionName],
  };
}

let current: Installed = install(DEMO_CATALOG, null, DEFAULT_LOCALE);

/** The bundled demo catalog: used until a published version is installed, and as the fallback. */
export function demoCatalog(): Catalog {
  return DEMO_CATALOG;
}

/** The current version as stored (Spanish originals with their translations), e.g. to hand to the browser. */
export function currentCatalog(): Catalog {
  return current.base;
}

/** Language the content accessors currently read in. */
export function contentLocale(): Locale {
  return current.locale;
}

/** Published snapshot number of the current catalog; null for the bundled demo. */
export function catalogVersion(): number | null {
  return current.version;
}

/**
 * Make `catalog` the current version, read in `locale`. Installing what is already current does
 * nothing. The browser shows one language, so it installs once; on the server, page code that needs
 * another language than the one installed uses inLocale.
 */
export function setCatalog(catalog: Catalog, version: number | null, locale: Locale = current.locale): void {
  if ((catalog === current.base || (version !== null && version === current.version)) && locale === current.locale) return;
  // Another language gets the catalog it was handed: it may carry only that language's translations.
  current = install(catalog, version, locale);
}

/** Run `fn` reading the current version in `locale`, then restore. `fn` must be synchronous. */
export function inLocale<T>(locale: Locale, fn: () => T): T {
  if (locale === current.locale) return fn();
  const previous = current;
  current = install(previous.base, previous.version, locale);
  try {
    return fn();
  } finally {
    current = previous;
  }
}

/**
 * Run `fn` with `catalog` as the current version, then restore the previous one. For previews of
 * unpublished drafts in the admin; `fn` must be synchronous.
 */
export function withCatalog<T>(catalog: Catalog, fn: () => T): T {
  const previous = current;
  current = catalog === previous.base ? previous : install(catalog, null, previous.locale);
  try {
    return fn();
  } finally {
    current = previous;
  }
}

/**
 * True while the app shows demo fixtures (product rule 1): the bundled demo catalog, which is also
 * the fallback when the content store cannot be read, or a version with a place or route flagged
 * `demo`. The page-wide demo seals depend on it; real content does not show them. The prototype
 * notice «Versión demo» does not: it follows NEXT_PUBLIC_DEMO_NOTICE (lib/demo-notice.ts).
 */
export function showsDemoContent(): boolean {
  return current.catalog.sites.some((s) => s.demo) || current.catalog.routes.some((r) => r.demo);
}

/** A value derived from the current catalog (an index, a keyword list), computed once per version. */
export function perCatalog<T>(compute: (catalog: Catalog) => T): () => T {
  const cache = new WeakMap<Catalog, { value: T }>();
  return () => {
    const catalog = current.catalog;
    let entry = cache.get(catalog);
    if (!entry) {
      entry = { value: compute(catalog) };
      cache.set(catalog, entry);
    }
    return entry.value;
  };
}

export function sites(): readonly Site[] {
  return current.catalog.sites;
}
export function routes(): readonly Route[] {
  return current.routes;
}
export function showcase(): Showcase {
  return current.catalog.showcase;
}
export function publishedClaims(): readonly ValidatedClaim[] {
  return current.claims;
}
/** Towns the route covers, in display order. */
export function localities(): readonly string[] {
  return current.catalog.showcase.localities;
}
/** Trip area choices: each locality, then the whole region. */
export function tripAreas(): readonly TripArea[] {
  return current.tripAreas;
}
/** `area` when it is a choice of the current catalog, otherwise the whole region. */
export function validArea(area: string): TripArea {
  return current.tripAreas.includes(area) ? area : current.base.showcase.regionName;
}
/** The whole region as a trip area (its Spanish name, whatever the language shown). */
export function regionArea(): TripArea {
  return current.base.showcase.regionName;
}
/** How `area` is shown in the current language: the region's translated name; towns as they are. */
export function areaLabel(area: TripArea): string {
  return area === current.base.showcase.regionName ? current.catalog.showcase.regionName : area;
}

export function getSite(id: SiteId): Site | undefined {
  return current.siteById.get(id);
}
export function getSiteBySlug(slug: string): Site | undefined {
  return current.siteBySlug.get(slug);
}
export function getRoute(id: RouteId): Route | undefined {
  return current.routeById.get(id);
}
export function getRouteBySlug(slug: string): Route | undefined {
  return current.routeBySlug.get(slug);
}
export function getPublishedClaim(id: string): ValidatedClaim | undefined {
  return current.claimById.get(id);
}
export function getStory(id: StoryId): Story | undefined {
  return current.storyById.get(id);
}
export function claimsForSite(siteId: SiteId): ValidatedClaim[] {
  return current.claims.filter((c) => c.siteId === siteId);
}
export function storiesForSite(siteId: SiteId): Story[] {
  return current.catalog.stories.filter((s) => s.siteId === siteId);
}
/** Published claims a story is based on, in the story's order; withdrawn ones are left out. */
export function claimsForStory(story: Story): ValidatedClaim[] {
  return story.claimIds.map((id) => current.claimById.get(id)).filter((c): c is ValidatedClaim => c !== undefined);
}

const pieceIndex = perCatalog((catalog) => {
  const list = catalog.pieces ?? [];
  return { list, byId: new Map(list.map((x) => [x.id, x])) };
});
/** Museum pieces of the current catalog. */
export function pieces(): readonly Piece[] {
  return pieceIndex().list;
}
export function getPiece(id: PieceId): Piece | undefined {
  return pieceIndex().byId.get(id);
}
/** Pieces found at a place (its stops included). */
export function piecesFromSite(siteId: SiteId): readonly Piece[] {
  return pieceIndex().list.filter((p) => p.originSiteId === siteId);
}
/** Pieces shown in a museum of the route. */
export function piecesInMuseum(siteId: SiteId): readonly Piece[] {
  return pieceIndex().list.filter((p) => p.museum.siteId === siteId);
}

const serviceIndex = perCatalog((catalog) => {
  const list = catalog.services ?? [];
  return { list, byId: new Map(list.map((x) => [x.id, x])), bySlug: new Map(list.map((x) => [x.slug, x])) };
});
/** Complementary services (where to eat, sleep, rent a car…) of the current catalog. */
export function services(): readonly Service[] {
  return serviceIndex().list;
}
export function getService(id: ServiceId): Service | undefined {
  return serviceIndex().byId.get(id);
}
export function getServiceBySlug(slug: string): Service | undefined {
  return serviceIndex().bySlug.get(slug);
}

export function getStop(id: StopId): Stop | undefined {
  return current.stopById.get(id);
}
/** A place's stops, in order (empty for a place without stops); includes stops told only on routes. */
export function stopsForSite(siteId: SiteId): readonly Stop[] {
  return current.stopsBySite.get(siteId) ?? [];
}
/** The stops of a place's own guided visit, in order. */
export function visitStopsForSite(siteId: SiteId): readonly Stop[] {
  return stopsForSite(siteId).filter((s) => !s.routeOnly);
}
/** Stories told at a stop. */
export function storiesForStop(stopId: StopId): Story[] {
  return current.catalog.stories.filter((s) => s.stopId === stopId);
}

const lookups = () => ({ getSite, getStop, stopsForSite });

/** Guided tour of a route, stop by stop (see Route.tourStopIds). */
export function tourStopsForRoute(route: Route): TourStop[] {
  return tourStopsOf({ kind: "route", route }, lookups());
}
/** Guided visit of one place: its stops, or the place itself when it has none. */
export function tourStopsForSite(site: Site): TourStop[] {
  return tourStopsOf({ kind: "site", site }, lookups());
}
