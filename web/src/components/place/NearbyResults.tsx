"use client";
/**
 * The Google part of «Servicios cercanos» (docs/SERVICIOS-CERCANOS.md), in its own chunk: loaded
 * only once a category is chosen (NearbyServicesSection.tsx), on a place's page or on /servicios.
 * Google's Places UI Kit draws each list (gmp-place-search with a nearby request) and the chosen
 * place (gmp-place-details-compact) in its own elements, with its attribution; this component only
 * chooses the request and the layout. The place and the category are chosen by the section.
 *
 * One list per place and category, made the first time it is chosen and kept while the page is open,
 * so going back to it does not ask Google again (each list is one billed request); each new list
 * takes one search of the tab's allowance (takeSearch). Nothing Google returns is read into the app,
 * except the chosen place itself, held in memory for its card and its «Cómo llegar» link and dropped
 * when another is chosen.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  mapsDirectionsUrl,
  NEARBY_CATEGORIES,
  NEARBY_MAX_RESULTS,
  NEARBY_SEARCH_CAP,
  type NearbyCategory,
  type NearbyCategoryId,
  type NearbyPlace,
  nearbyLabel,
} from "@/domain/nearby-services";
import { loadPlacesKit, onAllowanceChange, onKeyRefused, searchesLeft, takeSearch } from "@/lib/google-maps";
import { IconChevronLeft, IconDirections } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";

type ListState = { state: "loading" } | { state: "ready"; count: number } | { state: "error" };

/** The Place object of a `gmp-select` event, as far as this component uses it. */
interface ChosenPlace {
  id: string;
  location?: { lat(): number; lng(): number } | null;
}

/** A list that has neither loaded nor failed by then is given up. */
const SEARCH_TIMEOUT_MS = 15_000;

function create(tag: string, props: Record<string, unknown> = {}): HTMLElement {
  return Object.assign(document.createElement(tag), props);
}

type Center = { lat: number; lng: number };

function searchFor(category: NearbyCategory, center: Center, radius: number): HTMLElement {
  const search = create("gmp-place-search");
  search.setAttribute("selectable", "");
  const request = create("gmp-place-nearby-search-request", {
    locationRestriction: { center: { lat: center.lat, lng: center.lng }, radius },
    [category.primaryOnly ? "includedPrimaryTypes" : "includedTypes"]: [...category.types],
    maxResultCount: NEARBY_MAX_RESULTS,
    rankPreference: category.rank,
  });
  search.append(create("gmp-place-all-content"), request);
  return search;
}

function directionsFor(place: ChosenPlace): string | null {
  const at = place.location;
  return at ? mapsDirectionsUrl({ id: place.id, lat: at.lat(), lng: at.lng() }) : null;
}

export interface NearbyResultsProps {
  place: Pick<NearbyPlace, "key" | "center" | "radius" | "radiusLabel">;
  /** Null right after another place is chosen on /servicios: nothing is asked until a category is. */
  categoryId: NearbyCategoryId | null;
  /** True while Google is loading or a list is on its way: the section blocks new choices meanwhile. */
  onBusyChange: (busy: boolean) => void;
}

export default function NearbyResults({ place, categoryId, onBusyChange }: NearbyResultsProps) {
  const t = useT("place");
  const services = useT("services");
  const [kit, setKit] = useState<"loading" | "ready" | "error">("loading");
  const [lists, setLists] = useState<Partial<Record<string, ListState>>>({});
  const [chosen, setChosen] = useState<ChosenPlace | null>(null);
  const [chosenFailed, setChosenFailed] = useState(false);
  const listsHost = useRef<HTMLDivElement>(null);
  const detailsHost = useRef<HTMLDivElement>(null);
  const detailsRegion = useRef<HTMLDivElement>(null);
  const made = useRef(new Map<string, HTMLDivElement>());
  const timers = useRef(new Set<number>());
  const listKey = categoryId ? `${place.key}|${categoryId}` : null;
  // Another place or category drops the chosen place's card.
  const [shownKey, setShownKey] = useState(listKey);
  if (shownKey !== listKey) {
    setShownKey(listKey);
    setChosen(null);
  }

  useEffect(() => {
    let live = true;
    loadPlacesKit().then(
      () => live && setKit("ready"),
      () => live && setKit("error"),
    );
    const off = onKeyRefused(() => live && setKit("error"));
    const pending = timers.current;
    return () => {
      live = false;
      off();
      pending.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  // The chosen list: made once, then only shown or hidden; a new one only while the allowance lasts.
  const { center, radius } = place;
  useEffect(() => {
    const host = listsHost.current;
    if (kit !== "ready" || !host) return;
    // Spent allowance (takeSearch false): nothing is made, and the list shows as capped (below).
    if (listKey && categoryId && !made.current.has(listKey) && takeSearch()) {
      const category = NEARBY_CATEGORIES.find((c) => c.id === categoryId)!;
      const search = searchFor(category, center, radius);
      const settle = (next: ListState) => {
        window.clearTimeout(timer);
        timers.current.delete(timer);
        setLists((all) => (all[listKey]?.state === "loading" ? { ...all, [listKey]: next } : all));
      };
      const timer = window.setTimeout(() => settle({ state: "error" }), SEARCH_TIMEOUT_MS);
      timers.current.add(timer);
      search.addEventListener("gmp-load", () => settle({ state: "ready", count: (search as { places?: unknown[] }).places?.length ?? 0 }));
      search.addEventListener("gmp-error", () => settle({ state: "error" }));
      search.addEventListener("gmp-select", (event) => {
        const chosenPlace = (event as Event & { place?: ChosenPlace }).place;
        if (!chosenPlace) return;
        setChosenFailed(false);
        setChosen(chosenPlace);
      });
      const wrap = document.createElement("div");
      wrap.append(search);
      host.append(wrap);
      made.current.set(listKey, wrap);
      setLists((all) => ({ ...all, [listKey]: { state: "loading" } }));
    }
    for (const [key, wrap] of made.current) wrap.hidden = key !== listKey;
  }, [kit, listKey, categoryId, center, radius]);

  const left = useSyncExternalStore(onAllowanceChange, searchesLeft, searchesLeft);
  const list = listKey ? lists[listKey] : undefined;
  // A list never made once the tab's searches are spent: only the links are left.
  const capped = kit === "ready" && listKey !== null && !list && left <= 0;
  const busy = kit === "loading" || (listKey !== null && !capped && (list?.state === "loading" || (kit === "ready" && !list)));
  useEffect(() => onBusyChange(busy), [busy, onBusyChange]);
  useEffect(() => () => onBusyChange(false), [onBusyChange]);

  // The chosen place's card, in place of the list; focus moves to it and back.
  useEffect(() => {
    const host = detailsHost.current;
    if (!chosen || !host) return;
    const details = create("gmp-place-details-compact");
    details.append(create("gmp-place-details-place-request", { place: chosen }), create("gmp-place-all-content"));
    details.addEventListener("gmp-error", () => setChosenFailed(true));
    host.replaceChildren(details);
    detailsRegion.current?.focus();
    return () => host.replaceChildren();
  }, [chosen]);

  const back = () => {
    setChosen(null);
    requestAnimationFrame(() => listsHost.current?.focus());
  };

  const failed = kit === "error" || list?.state === "error";
  const label = categoryId ? nearbyLabel(categoryId, services) : undefined;
  const status =
    failed || capped || !label
      ? ""
      : busy || !list || list.state !== "ready"
        ? t("nearby.searching")
        : list.count === 0
          ? t("nearby.none", { category: label, radius: place.radiusLabel })
          : t.plural("nearby.results", list.count, { category: label, radius: place.radiusLabel });
  const directions = chosen ? directionsFor(chosen) : null;

  return (
    <div className="flex flex-col gap-3">
      <p aria-live="polite" className="text-caption text-ink-muted empty:hidden">
        {status}
      </p>
      {failed && (
        <p className="notice notice-warn" role="alert">
          {t("nearby.unavailable")}
        </p>
      )}
      {capped && (
        <p className="notice notice-warn" role="alert">
          {t("nearby.capped", { cap: NEARBY_SEARCH_CAP })}
        </p>
      )}

      <div
        ref={listsHost}
        role="region"
        aria-label={t("nearby.resultsRegion")}
        tabIndex={-1}
        hidden={kit !== "ready" || chosen !== null || failed || capped || !listKey}
        className="overflow-hidden rounded-card border border-stone bg-surface"
      />

      {chosen && (
        <div ref={detailsRegion} role="region" aria-label={t("nearby.chosenRegion")} tabIndex={-1} className="flex flex-col gap-3">
          <button type="button" onClick={back} className="back-link">
            <IconChevronLeft width={18} height={18} />
            {t("nearby.backToList")}
          </button>
          {chosenFailed && <p className="notice notice-warn">{t("nearby.chosenFailed")}</p>}
          <div ref={detailsHost} className="overflow-hidden rounded-card border border-stone bg-surface" />
          {directions && (
            <a href={directions} target="_blank" rel="noreferrer" className="btn btn-secondary self-start">
              <IconDirections width={18} height={18} />
              {t("directions")}
              <span className="sr-only"> {t("directionsNewTab")}</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
