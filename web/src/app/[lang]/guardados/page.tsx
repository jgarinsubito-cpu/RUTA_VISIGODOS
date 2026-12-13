"use client";
/** Guardados: saved ideas (not scheduled). Adding one to the trip goes through a planner proposal. */
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { Site } from "@/domain/types";
import { getSite } from "@/data/content";
import { useAppState } from "@/state/store";
import { IconHeart, IconInfo, IconMap } from "@/components/shell/icons";
import { DemoContentBadge } from "@/components/shared/DemoBadge";
import { SavedSiteItem } from "@/components/tripview/SavedSiteItem";
import { PLACE_LIST } from "@/components/shared/placeList";

export default function GuardadosPage() {
  const t = useT("pages");
  const savedIds = useAppState((s) => s.savedSiteIds);
  const tripIds = useAppState((s) => s.trip.stops.map((st) => st.siteId).join(","));
  const headingRef = useRef<HTMLHeadingElement>(null);

  const sites = savedIds.map((id) => getSite(id)).filter((s): s is Site => s !== undefined);
  const inTrip = sites.filter((s) => tripIds.split(",").includes(s.id)).length;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-5 md:px-8 md:py-8">
      <header className="flex flex-col gap-2">
        <p className="eyebrow">{t("saved.eyebrow")}</p>
        <h1 ref={headingRef} tabIndex={-1} className="font-display text-heading leading-tight text-ink md:text-heading-lg">
          {t("saved.heading")}
        </h1>
        <p className="flex max-w-2xl items-start gap-2 text-caption text-ink-muted">
          <IconInfo width={16} height={16} className="mt-0.5 shrink-0" />
          <span>{t("saved.notScheduled")}</span>
        </p>
        {sites.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <p aria-live="polite" className="text-body font-medium text-ink">
              {t.plural("saved.count", sites.length)}
              {` · ${t.plural("saved.inTrip", inTrip)}`}
            </p>
            <DemoContentBadge />
          </div>
        )}
      </header>

      {sites.length === 0 ? (
        <section className="flex flex-col items-center gap-4 rounded-card border border-dashed border-stone bg-surface px-6 py-10 text-center">
          <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-surface-muted text-accent">
            <IconHeart width={28} height={28} />
          </span>
          <h2 className="font-display text-title text-ink">{t("saved.emptyTitle")}</h2>
          <p className="max-w-md text-caption text-ink-muted">
            {t("saved.emptyText")}
          </p>
          <div className="flex flex-col gap-2 md:flex-row">
            <Link
              href="/"
              className="btn btn-primary"
            >
              {t("saved.explore")}
            </Link>
            <Link
              href="/mapa"
              className="btn btn-secondary"
            >
              <IconMap width={18} height={18} />
              {t("saved.map")}
            </Link>
          </div>
        </section>
      ) : (
        <div className="@container/list">
          <ul aria-label={t("saved.list")} className={PLACE_LIST}>
            {sites.map((site) => (
              <SavedSiteItem key={site.id} site={site} onRemoved={() => headingRef.current?.focus()} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
