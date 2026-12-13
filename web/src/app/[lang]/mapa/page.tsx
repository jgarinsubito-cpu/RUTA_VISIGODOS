"use client";
/**
 * Mapa: every catalog site with filters and a synchronized result list.
 * Desktop (lg+): side column (list, or the PlacePanel of the selected site) + map.
 * Mobile: map/list switch; selecting a site opens PlacePanel in a bottom sheet.
 * The map itself does not locate the visitor; the header offers the assistant's proximity alerts
 * (components/nearby), which use the position only on this device.
 */
import { useId, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { Site } from "@/domain/types";
import { sites } from "@/data/content";
import { actions, useAppState } from "@/state/store";
import { IconInfo } from "@/components/shell/icons";
import { NearbyControl } from "@/components/nearby/NearbyControl";
import { DemoContentBadge } from "@/components/shared/DemoBadge";
import { SiteCard } from "@/components/shared/SiteCard";
import { PlacePanel } from "@/components/place/PlacePanel";
import { MapView } from "@/components/map";
import { PlaceSheet } from "@/components/place/PlaceSheet";
import { ViewToggle, type ViewMode } from "@/components/tripview/ViewToggle";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMediaQuery";

type Filter = "all" | "visigothic" | "other" | "trip" | "saved";

/** Filters in display order; label: pages "map.filter.<id>", empty-list text: "map.empty.<id>". */
const FILTERS: { id: Filter }[] = [{ id: "all" }, { id: "visigothic" }, { id: "other" }, { id: "trip" }, { id: "saved" }];

function FilterChips({
  value,
  onChange,
  counts,
}: {
  value: Filter;
  onChange: (f: Filter) => void;
  counts: Record<Filter, number>;
}) {
  const t = useT("pages");
  return (
    // One row that scrolls sideways (every option stays reachable); the fade at the edge says there is more.
    <div className="relative -mx-4 [contain:inline-size] lg:-mx-5">
    <div role="group" aria-label={t("map.filterLabel")} className="relative flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:px-5">
      {FILTERS.map((f) => {
        const active = value === f.id;
        return (
          <button
            key={f.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(f.id)}
            className="chip px-3.5"
          >
            {t(`map.filter.${f.id}`)}
            <span className={`tabular-nums ${active ? "" : "text-ink-muted"}`}>
              <span className="sr-only">, </span>
              {counts[f.id]}
            </span>
          </button>
        );
      })}
    </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-ivory to-transparent" />
    </div>
  );
}

/**
 * The legend on the phone: a button over the map that opens it, so the map keeps the height
 * instead of making room for the text. It stays inside the map (scrolling on very short screens);
 * Escape closes it and returns to the button.
 */
function MapLegend() {
  const t = useT("pages");
  const [open, setOpen] = useState(false);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="pointer-events-none absolute inset-x-2 bottom-7 top-2 z-10 flex flex-col items-start justify-end gap-2"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <p id={id} hidden={!open} className="pointer-events-auto min-h-0 max-w-sm overflow-y-auto rounded-card bg-surface px-3 py-2 text-caption text-ink shadow-overlay">
        {t("map.legendMobile")}
      </p>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="chip pointer-events-auto shrink-0 bg-surface shadow-overlay"
      >
        <IconInfo width={16} height={16} aria-hidden="true" />
        {t("map.legend")}
      </button>
    </div>
  );
}

function ResultList({
  sites,
  filter,
  selectedSiteId,
  onSelect,
  className = "",
}: {
  sites: Site[];
  filter: Filter;
  selectedSiteId: string | null;
  onSelect: (id: string) => void;
  className?: string;
}) {
  const t = useT("pages");
  if (sites.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-stone bg-surface p-6 text-center text-caption text-ink-muted">
        <p>{t(`map.empty.${filter}`)}</p>
        {filter === "trip" && (
          <Link href="/rutas" className="btn btn-tertiary mt-2">
            {t("map.seeRoutes")}
          </Link>
        )}
      </div>
    );
  }
  return (
    <ul aria-label={t("map.results")} className={`grid gap-3 ${className}`}>
      {sites.map((site) => (
        <li key={site.id}>
          <SiteCard site={site} variant="compact" className="w-full" onSelect={onSelect} selected={selectedSiteId === site.id} />
        </li>
      ))}
    </ul>
  );
}

export default function MapaPage() {
  const t = useT("pages");
  const tripIds = useAppState((s) => s.trip.stops.map((st) => st.siteId).join(","));
  const savedIds = useAppState((s) => s.savedSiteIds);
  const selectedSiteId = useAppState((s) => s.selectedSiteId);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<ViewMode>("map");

  const trip = tripIds ? tripIds.split(",") : [];
  const matches: Record<Filter, (s: Site) => boolean> = {
    all: () => true,
    visigothic: (s) => s.visigothic,
    other: (s) => !s.visigothic,
    trip: (s) => trip.includes(s.id),
    saved: (s) => savedIds.includes(s.id),
  };
  const all = sites();
  const counts = Object.fromEntries(FILTERS.map((f) => [f.id, all.filter(matches[f.id]).length])) as Record<Filter, number>;
  const results =
    filter === "trip"
      ? trip.map((id) => all.find((s) => s.id === id)).filter((s): s is Site => s !== undefined)
      : all.filter(matches[filter]);
  const resultIds = results.map((s) => s.id);
  // Numbered trip markers only when every stop is visible, so numbers match the trip order.
  const showTripOrder = filter === "all" || filter === "trip";
  const approximate = results.some((s) => s.coordinates.approximate);

  const select = (id: string) => actions.selectSite(id);
  const close = () => actions.selectSite(null);
  const selected = selectedSiteId && all.some((s) => s.id === selectedSiteId) ? selectedSiteId : null;

  const resultCount = (
    <p aria-live="polite" className="text-caption text-ink-muted">
      {t.plural("map.count", results.length)}
      {approximate && t("map.approximate")}
    </p>
  );

  const header = (
    // Low on the phone: the map keeps the height (it fits from 320×568, docs/rediseno-visual.md 4.4).
    <header className="flex flex-col gap-1.5 px-4 pb-2 pt-2 lg:gap-3 lg:px-5 lg:pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display text-heading leading-tight text-ink">{t("map.heading")}</h1>
        <NearbyControl variant="pill" />
      </div>
      <FilterChips value={filter} onChange={setFilter} counts={counts} />
      {/* Stacked on the phone: beside the toggle the count was squeezed into a narrow column. */}
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {resultCount}
          <DemoContentBadge />
        </div>
        {!isDesktop && <ViewToggle value={view} onChange={setView} label={t("map.viewToggle")} />}
      </div>
    </header>
  );

  const map = (
    <MapView
      siteIds={resultIds}
      tripSiteIds={showTripOrder ? trip : []}
      selectedSiteId={selected}
      onSelect={select}
      className="h-full w-full"
    />
  );

  if (isDesktop) {
    return (
      <div className="grid h-dvh grid-cols-[400px_minmax(0,1fr)]">
        <aside aria-label={selected ? t("map.placePanel") : t("map.places")} className="flex min-h-0 flex-col border-r border-stone bg-ivory">
          {selected ? (
            <PlacePanel key={selected} siteId={selected} variant="panel" onClose={close} />
          ) : (
            <>
              {header}
              <div className="relative min-h-0 flex-1 overflow-y-auto px-5 pb-6">
                <ResultList sites={results} filter={filter} selectedSiteId={selected} onSelect={select} />
              </div>
            </>
          )}
        </aside>
        <section aria-label={t("map.mapRegion")} className="relative min-h-0">
          {map}
          <p className="pointer-events-none absolute bottom-3 left-3 z-[500] flex max-w-sm items-start gap-1.5 rounded-card bg-surface/95 px-3 py-2 text-caption text-ink-muted">
            <IconInfo width={14} height={14} className="mt-px shrink-0" />
            {t("map.legendDesktop")}
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className={view === "map" ? "flex h-[calc(100dvh-var(--top-bar)-env(safe-area-inset-top)-var(--mobile-nav)-env(safe-area-inset-bottom))] flex-col md:h-dvh" : "flex flex-col"}>
      {header}
      {view === "map" ? (
        // The map takes all the height left; the legend opens over it from a button.
        <section aria-label={t("map.mapRegion")} className="flex min-h-0 flex-1 flex-col px-4 pb-2">
          <div className="relative min-h-40 flex-1">
            <div className="h-full overflow-hidden rounded-card border border-stone bg-surface-muted">{map}</div>
            <MapLegend />
          </div>
        </section>
      ) : (
        <div className="px-4 pb-6">
          <ResultList sites={results} filter={filter} selectedSiteId={selected} onSelect={select} className="md:grid-cols-2" />
        </div>
      )}
      {selected && <PlaceSheet key={selected} variant="bottom" siteId={selected} onClose={close} />}
    </div>
  );
}
