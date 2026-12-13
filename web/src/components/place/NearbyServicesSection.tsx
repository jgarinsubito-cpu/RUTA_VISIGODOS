"use client";
/**
 * «Servicios cercanos» in the browser (docs/SERVICIOS-CERCANOS.md), in two places:
 * - `place`: a place's page. Closed at first; opening it with a connection chooses Comer, as before.
 * - `directory`: /servicios, «Servicios cercanos, según Google Maps». A choice of place (the catalog's,
 *   grouped by town) and of category; Google is asked nothing until a category is chosen, and
 *   another place asks for a category again.
 * Google is loaded with the first category (NearbyResults, its own chunk) and stays mounted, so going
 * back to a list asks Google nothing again. Choices are blocked while a list is on its way. The
 * Google Maps search links need no key and are what is left offline, when Google fails or once the
 * tab's allowance of searches is spent. Props come from the server (NearbyServices, NearbyServicesFinder).
 */
import { lazy, Suspense, useId, useState } from "react";
import type { NearbyCategoryId, NearbyPlace } from "@/domain/nearby-services";
import { useOnline } from "@/lib/useOnline";
import { IconChevronDown } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";

const NearbyResults = lazy(() => import("./NearbyResults"));

export interface NearbyServicesSectionProps {
  variant: "place" | "directory";
  /** One town with its one place on a place's page; the catalog's places by town on /servicios (placesByTown). */
  towns: { town: string; places: NearbyPlace[] }[];
  /** The choices (id and label of NEARBY_CATEGORIES), passed in so the domain module stays out of the page's chunk. */
  categories: { id: NearbyCategoryId; label: string }[];
}

export function NearbyServicesSection({ variant, towns, categories }: NearbyServicesSectionProps) {
  const t = useT("place");
  const id = useId();
  const online = useOnline();
  const directory = variant === "directory";
  const [open, setOpen] = useState(directory);
  const places = towns.flatMap((g) => g.places);
  const [placeKey, setPlaceKey] = useState(places[0]?.key);
  const [categoryId, setCategoryId] = useState<NearbyCategoryId | null>(null);
  const [mounted, setMounted] = useState(false);
  const [busy, setBusy] = useState(false);
  const place = places.find((p) => p.key === placeKey) ?? places[0];

  // On a place's page, opening the section with a connection asks for Comer, as it always did.
  if (!directory && open && online && categoryId === null) setCategoryId("comer");
  // Google is loaded the first time a category is chosen with a connection, never before; choices
  // stay blocked from then until NearbyResults (still downloading) says its list has arrived.
  if (open && online && categoryId !== null && !mounted) {
    setMounted(true);
    setBusy(true);
  }
  if (!place) return null;

  const choose = (next: NearbyCategoryId) => {
    if (busy) return;
    setCategoryId(next);
  };
  const changePlace = (key: string) => {
    if (busy) return;
    setPlaceKey(key);
    setCategoryId(null);
  };

  const chips = (online || mounted) && (
    <div
      role="group"
      aria-label={t("nearby.chipsLabel", { name: place.name })}
      aria-describedby={busy ? `${id}-busy` : undefined}
      className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
    >
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          className="chip aria-disabled:cursor-progress"
          aria-pressed={c.id === categoryId}
          aria-disabled={busy || undefined}
          onClick={() => choose(c.id)}
        >
          {c.label}
        </button>
      ))}
      <span id={`${id}-busy`} hidden>
        {t("nearby.busy")}
      </span>
    </div>
  );

  const offline = !online && (
    <p className="notice">
      {t("nearby.offline")}
    </p>
  );

  const results = mounted && (
    <Suspense fallback={<p className="text-caption text-ink-muted">{t("nearby.loading")}</p>}>
      <NearbyResults place={place} categoryId={categoryId} onBusyChange={setBusy} />
    </Suspense>
  );

  const links = (
    <div className="flex flex-col gap-1">
      <p className="text-caption text-ink-muted">{directory ? t("nearby.linksNear", { name: place.name }) : t("nearby.links")}</p>
      <ul className="flex flex-wrap gap-x-4">
        {place.links.map((link) => (
          <li key={link.id}>
            <a href={link.href} target="_blank" rel="noreferrer" className="btn btn-tertiary">
              {link.label}
              <span className="sr-only">{t("nearby.linkSr", { name: place.name })}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  if (!directory) {
    return (
      <section aria-labelledby={`${id}-title`} className="flex flex-col gap-1">
        <h2 id={`${id}-title`} className="font-display text-title text-ink">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-panel`}
            onClick={() => setOpen(!open)}
            className="flex min-h-target w-full items-center justify-between gap-3 rounded-control text-left"
          >
            {t("nearby.title")}
            <IconChevronDown width={24} height={24} className={`shrink-0 text-ink-muted transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </h2>
        <p className="max-w-measure text-caption text-ink-muted">
          {t("nearby.intro", { radius: place.radiusLabel })}
        </p>
        <div id={`${id}-panel`} hidden={!open} className="flex flex-col gap-4 pt-3">
          {offline}
          {chips}
          {results}
          {links}
        </div>
      </section>
    );
  }

  // /servicios: the heading and the words around it are the server's (NearbyServicesFinder).
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6">
      <div className="flex flex-col gap-4 lg:col-start-1 lg:row-start-1">
        <label className="flex flex-col gap-1">
          <span className="text-caption font-semibold text-ink-muted">{t("nearby.place")}</span>
          <select value={place.key} onChange={(e) => changePlace(e.target.value)} disabled={busy} className="field w-full">
            {towns.map((g) => (
              <optgroup key={g.town} label={g.town}>
                {g.places.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <p className="text-caption text-ink-muted">
          {t("nearby.radiusNote", { radius: place.radiusLabel, name: place.name, locality: place.locality })}
        </p>
        {offline}
        {chips}
      </div>

      <div className="flex flex-col gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        {categoryId === null && (
          <p className="rounded-card border border-dashed border-field-border p-4 text-caption text-ink-muted md:p-5">
            {t("nearby.choose")}
          </p>
        )}
        {results}
      </div>

      <div className="lg:col-start-1 lg:row-start-2">{links}</div>
    </div>
  );
}
