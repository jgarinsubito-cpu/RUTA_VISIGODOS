"use client";
/**
 * Explorar home: a curated cultural guide (PLAN.md, "Visual direction") with Mindtrip-like entry
 * points for different readiness levels: explore the places, create a trip, or ask the assistant.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import { getSite, localities, routes as allRoutes, showcase, showsDemoContent, sites as allSites } from "@/data/content";
import { useAppState } from "@/state/store";
import { rankSites, routeInterestScore } from "@/domain/recommend";
import { themeLabel } from "@/lib/labels";
import { prefersReducedMotion } from "@/lib/motion";
import { IconClose, IconSearch } from "@/components/shell/icons";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { SiteImage } from "@/components/shared/SiteImage";
import { RouteCard } from "@/components/shared/RouteCard";
import { SiteCard } from "@/components/shared/SiteCard";
import { PLACE_ITEM, PLACE_LIST } from "@/components/shared/placeList";
import { splitMessage } from "@/components/shared/splitMessage";
import type { Site } from "@/domain/types";
import { AskComposer } from "./AskComposer";
import { hasIntroduction } from "./Introduction";
import {
  ALL_LOCALITIES,
  availableThemes,
  EMPTY_FILTERS,
  filterRoutes,
  filterSites,
  isFiltered,
  localityOptions,
  type ExploreFilters,
  type LocalityFilter,
} from "./filter";

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function LocalitySelector({ value, onChange }: { value: LocalityFilter; onChange: (v: LocalityFilter) => void }) {
  const t = useT("explore");
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{t("zone")}</legend>
      {/* Every zone in sight: the chips wrap to a second row rather than being cut. */}
      <div className="flex flex-wrap gap-1.5">
        {localityOptions(localities()).map((opt) => (
          <label
            key={opt}
            className="chip relative cursor-pointer px-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="peer sr-only"
            />
            {opt === ALL_LOCALITIES ? t("allLocalities") : opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function PlaceGroup({ title, intro, sites }: { title: string; intro: string; sites: Site[] }) {
  const headingId = useId();
  if (sites.length === 0) return null;
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 id={headingId} className="font-display text-title text-ink">
          {title} <span className="font-sans text-caption font-normal text-ink-muted">· {sites.length}</span>
        </h3>
        <p className="text-caption text-ink-muted">{intro}</p>
      </div>
      <div className="@container/list">
        <ul className={PLACE_LIST}>
          {sites.map((s) => (
            <li key={s.id} className={`flex ${PLACE_ITEM}`}>
              <SiteCard site={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ExploreHome() {
  const t = useT("explore");
  const [filters, setFilters] = useState<ExploreFilters>(EMPTY_FILTERS);
  const placesHeadingRef = useRef<HTMLHeadingElement>(null);
  const searchId = useId();
  const stopCount = useAppState((s) => s.trip.stops.length);

  const preferences = useAppState((s) => s.preferences);
  const copy = showcase();
  const heroSite = getSite(copy.heroSiteId) ?? allSites()[0];
  const themes = availableThemes(allSites(), copy.themes);
  // Interests reorder (never hide): matching places and routes come first.
  const sites = useMemo(() => rankSites(filterSites(allSites(), filters), preferences), [filters, preferences]);
  const routes = useMemo(
    () =>
      filterRoutes(allRoutes(), allSites(), filters)
        .map((r, i) => ({ r, i, score: routeInterestScore(r, getSite, preferences) }))
        .sort((a, b) => b.score - a.score || a.i - b.i)
        .map((x) => x.r),
    [filters, preferences],
  );
  const filtered = isFiltered(filters);
  const [askBefore, askAfter] = splitMessage(t("interests.ask"), "link");
  const nothing = sites.length === 0 && routes.length === 0;

  const update = (patch: Partial<ExploreFilters>) => setFilters((f) => ({ ...f, ...patch }));
  const reset = () => setFilters(EMPTY_FILTERS);

  function scrollToPlaces() {
    const heading = placesHeadingRef.current;
    if (!heading) {
      // Filters hid every result: clear them so the full list is there to explore.
      reset();
      return;
    }
    heading.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    heading.focus({ preventScroll: true });
  }

  function onSearchSubmit(e: FormEvent) {
    e.preventDefault();
    scrollToPlaces();
  }

  return (
    <div className="mx-auto flex w-full max-w-wide flex-col gap-10 px-4 pb-16 pt-4 md:gap-14 md:px-10 md:pt-8">
      {/* Location + search. The phone's account entry lives in «Menú» (docs/rediseno-visual.md 4.4). */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <LocalitySelector value={filters.locality} onChange={(locality) => update({ locality })} />
        <form role="search" onSubmit={onSearchSubmit} className="relative w-full md:max-w-sm">
          <label htmlFor={searchId} className="sr-only">
            {t("search.label")}
          </label>
          <IconSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            id={searchId}
            type="search"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            placeholder={t("search.placeholder")}
            autoComplete="off"
            enterKeyHint="search"
            className="field pl-11 pr-12 transition-colors focus:border-ink [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => update({ query: "" })}
              aria-label={t("search.clear")}
              className="absolute right-0.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-ink-muted hover:text-ink"
            >
              <IconClose width={18} height={18} />
            </button>
          )}
        </form>
      </div>

      {/* Hero: headline and one photo, nothing else */}
      <section aria-labelledby="explore-hero" className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <div className="flex flex-col gap-5">
          <p className="text-caption font-medium text-ink-muted">
            {localities().join(" · ")}
            {showsDemoContent() && (
              <>
                {" · "}
                <DemoBadge />
              </>
            )}
          </p>
          <h1 id="explore-hero" className="font-display text-display text-ink md:text-display-lg">
            {copy.heroTitle}
          </h1>
          <p className="max-w-measure text-lead text-ink-muted">
            {t("hero.intro", { intro: copy.heroIntro })}
          </p>
          {hasIntroduction(copy) && (
            <p>
              <Link href="/introduccion" className="text-body font-semibold text-primary underline underline-offset-4">
                {t("hero.introduction", { title: copy.introTitle ?? "" })}
              </Link>
            </p>
          )}
          <div className="flex flex-col gap-2 pt-1 md:flex-row">
            <Link
              href="/rutas"
              className="btn btn-primary"
            >
              {t("hero.createTrip")}
            </Link>
            <button
              type="button"
              onClick={scrollToPlaces}
              className="btn btn-secondary"
            >
              {t("hero.explore")}
            </button>
          </div>
          {stopCount > 0 && (
            <p className="text-caption text-ink-muted">
              {t.plural("hero.tripStops", stopCount)}{" "}
              <Link href="/mi-viaje" className="font-semibold text-ink underline underline-offset-4">
                {t("hero.viewTrip")}
              </Link>
            </p>
          )}
        </div>
        <figure className="w-full">
          <SiteImage site={heroSite} aspect="aspect-[4/3] md:aspect-[4/5]" rounded="rounded-card" priority sizes="(min-width: 768px) 420px, 100vw" />
          {heroSite.image && (
            <figcaption className="mt-3 text-caption text-ink-muted">
              {t("hero.photoCredit", { name: heroSite.name, author: heroSite.image.author, license: heroSite.image.license })}
            </figcaption>
          )}
        </figure>
      </section>

      <AskComposer />

      {/* Theme chips */}
      <section aria-labelledby="explore-themes" className="flex flex-col gap-3">
        <h2 id="explore-themes" className="text-caption font-semibold text-ink-muted">
          {t("themes")}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {[null, ...themes].map((theme) => {
            const active = filters.theme === theme;
            return (
              <li key={theme ?? "all"}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ theme })}
                  className="chip"
                >
                  {theme ? capitalize(theme) : t("allThemes")}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <p aria-live="polite" className="sr-only">
        {filtered ? t("matches", { sites: sites.length, routes: routes.length }) : ""}
      </p>

      {nothing ? (
        <div className="flex flex-col items-center gap-3 rounded-card border border-stone px-6 py-12 text-center">
          <IconSearch width={28} height={28} className="text-ink-muted" />
          <p className="text-body text-ink">
            {filters.query.trim()
              ? t("empty.query", { query: filters.query.trim() })
              : t("empty.filters")}
          </p>
          <p className="text-caption text-ink-muted">{t("empty.hint")}</p>
          <button
            type="button"
            onClick={reset}
            className="btn btn-primary"
          >
            {t("clearFilters")}
          </button>
        </div>
      ) : (
        <>
          <section aria-labelledby="explore-routes" className="flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <h2 id="explore-routes" className="font-display text-heading text-ink">
                {t("routes")}
              </h2>
              <Link href="/rutas" className="btn btn-tertiary">
                {t("viewAll")}
              </Link>
            </div>
            {routes.length > 0 ? (
              <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {routes.map((r) => (
                  <li key={r.id} className="flex">
                    <RouteCard route={r} className="w-full" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-caption text-ink-muted">{t("noRoutes")}</p>
            )}
          </section>

          <section aria-labelledby="lugares" className="flex scroll-mt-4 flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <h2 id="lugares" ref={placesHeadingRef} tabIndex={-1} className="scroll-mt-4 font-display text-heading text-ink">
                {t("places")}
              </h2>
              <span className="flex items-center gap-3 text-caption text-ink-muted">
                {filtered ? t("places.filtered", { shown: sites.length, total: allSites().length }) : t.plural("places.count", allSites().length)}
                {filtered && (
                  <button
                    type="button"
                    onClick={reset}
                    className="min-h-11 font-semibold text-ink underline-offset-4 hover:underline"
                  >
                    {t("clearFilters")}
                  </button>
                )}
              </span>
            </div>
            <p className="text-caption text-ink-muted">
              {preferences.interests.length > 0 ? (
                <>
                  {t("interests.first", { themes: preferences.interests.map(themeLabel).join(", ") })}{" "}
                  <Link href="/cuenta" className="font-semibold text-ink underline underline-offset-4">
                    {t("interests.change")}
                  </Link>
                </>
              ) : (
                <>
                  {askBefore}
                  <Link href="/cuenta" className="font-semibold text-ink underline underline-offset-4">
                    {t("interests.askLink")}
                  </Link>
                  {askAfter}
                </>
              )}
            </p>
            {sites.length > 0 ? (
              <div className="flex flex-col gap-10">
                <PlaceGroup
                  title={copy.placeGroups.visigothic.title}
                  intro={copy.placeGroups.visigothic.intro}
                  sites={sites.filter((s) => s.visigothic)}
                />
                <PlaceGroup
                  title={copy.placeGroups.other.title}
                  intro={t("places.otherIntro", { intro: copy.placeGroups.other.intro })}
                  sites={sites.filter((s) => !s.visigothic)}
                />
              </div>
            ) : (
              <p className="text-caption text-ink-muted">{t("noPlaces")}</p>
            )}
            <p className="text-caption text-ink-muted">{t("photoCredits")}</p>
          </section>
        </>
      )}
    </div>
  );
}
