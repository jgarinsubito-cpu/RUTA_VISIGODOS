"use client";
/**
 * Mi viaje: the scheduled trip (timeline + map), its constraints and totals.
 * Every change (context, reorder, remove) is a planner proposal reviewed in ProposalReview.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { useId, useState } from "react";
import { getRoute, getSite } from "@/data/content";
import { actions, useAppState } from "@/state/store";
import { formatShortDate } from "@/lib/hours";
import { IconChat, IconHeadphones, IconInfo, IconMap, IconRoute } from "@/components/shell/icons";
import { DemoContentBadge } from "@/components/shared/DemoBadge";
import { groupWarnings } from "@/domain/warnings";
import { SharedWarnings, TripTimeline } from "@/components/trip/TripTimeline";
import { MapView } from "@/components/map";
import { focusTripDate, TripContextForm } from "@/components/tripview/TripContextForm";
import { StopActions } from "@/components/tripview/StopActions";
import { TripStatus, TripTotals, TripWarnings } from "@/components/tripview/TripSummary";
import { ViewToggle, type ViewMode } from "@/components/tripview/ViewToggle";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { TripServices } from "@/components/services/TripServices";
import { TripAdvisories } from "@/components/conditions/TripAdvisories";
import { addDays, tripDays } from "@/domain/planner";

const primaryBtn = "btn btn-primary";
const secondaryBtn = "btn btn-secondary";

function EmptyTrip() {
  const t = useT("trip");
  return (
    <section className="flex flex-col items-center gap-4 rounded-card bg-surface-muted px-6 py-10 text-center">
      <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-surface text-accent">
        <IconRoute width={28} height={28} />
      </span>
      <h2 className="font-display text-title text-ink">{t("empty.title")}</h2>
      <p className="max-w-md text-caption text-ink-muted">{t("empty.text")}</p>
      <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
        <Link
          href="/planificar"
          className="btn btn-primary"
        >
          <IconRoute width={18} height={18} />
          {t("empty.plan")}
        </Link>
        <Link href="/rutas" className={secondaryBtn}>
          {t("empty.routes")}
        </Link>
        <Link href="/tu-guia" className={secondaryBtn}>
          <IconChat width={18} height={18} />
          {t("empty.assistant")}
        </Link>
      </div>
      <Link href="/guardados" className="btn btn-tertiary">
        {t("empty.saved")}
      </Link>
    </section>
  );
}

export default function MiViajePage() {
  const t = useT("trip");
  const trip = useAppState((s) => s.trip);
  const storedContext = useAppState((s) => s.context);
  const canUndo = useAppState((s) => s.previousTrip !== null);
  const pending = useAppState((s) => s.pendingProposal !== null);
  const selectedSiteId = useAppState((s) => s.selectedSiteId);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const [view, setView] = useState<ViewMode>("list");
  const headingId = useId();

  const stopIds = trip.stops.map((s) => s.siteId);
  const tourRoute = trip.sourceRouteId ? getRoute(trip.sourceRouteId) : undefined;
  const hasStops = stopIds.length > 0;
  const showList = isDesktop || view === "list";
  const showMap = isDesktop || view === "map";
  const approximate = stopIds.some((id) => getSite(id)?.coordinates.approximate);
  const formKey = `${JSON.stringify(trip.context)}|${JSON.stringify(storedContext)}`;
  const warningGroups = groupWarnings(trip.stops);
  const days = tripDays(trip.context);
  const dayNumbers = Array.from({ length: days }, (_, d) => d);
  const stopsOf = (d: number) => trip.stops.filter((s) => (s.day ?? 0) === d);
  const needsDate = warningGroups.shared.some((w) => w.code === "no-date");

  return (
    <div className="mx-auto flex w-full max-w-wide flex-col gap-6 px-4 py-5 md:px-8 md:py-8">
      <header className="flex flex-col gap-2">
        <h1 id={headingId} className="font-display text-heading leading-tight text-ink md:text-heading-lg">
          {t("page.title")}
        </h1>
        {hasStops && <TripTotals trip={trip} />}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {hasStops && <TripStatus trip={trip} />}
          <DemoContentBadge />
        </div>
      </header>

      <TripContextForm
        key={formKey}
        tripContext={trip.context}
        storedContext={storedContext}
        hasStops={hasStops}
        pending={pending}
      />

      {!hasStops ? (
        <EmptyTrip />
      ) : (
        <>
          <nav aria-label={t("page.actions")} className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:items-center">
            {tourRoute && (
              <Link href={`/rutas/${tourRoute.slug}/recorrido`} className={`${primaryBtn} col-span-2`}>
                <IconHeadphones width={18} height={18} />
                {t("page.tour")}
              </Link>
            )}
            <Link href="/planificar" className={tourRoute ? secondaryBtn : primaryBtn}>
              <IconRoute width={18} height={18} />
              <span>
                {t("page.organize")}
                <span className="sr-only md:not-sr-only">{t("page.organizeSr")}</span>
              </span>
            </Link>
            <Link href="/tu-guia" className={secondaryBtn}>
              <IconChat width={18} height={18} />
              <span>
                {t("page.ask")}
                <span className="sr-only md:not-sr-only">{t("page.askSr")}</span>
              </span>
            </Link>
            {canUndo && (
              <button
                type="button"
                onClick={() => actions.undo()}
                disabled={pending}
                className="btn btn-tertiary col-span-2 justify-self-start md:ml-auto"
              >
                {t("page.undo")}
              </button>
            )}
          </nav>

          <TripAdvisories trip={trip} />

          <div className="flex items-center justify-between gap-2 lg:hidden">
            <h2 className="font-display text-title text-ink">{t("page.stops")}</h2>
            <ViewToggle value={view} onChange={setView} label={t("page.viewLabel")} />
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            {showList && (
              <section aria-label={t("page.itinerary")} className="flex min-w-0 flex-col gap-4">
                <h2 className="hidden font-display text-title text-ink lg:block">{t("page.stops")}</h2>
                <SharedWarnings
                  warnings={warningGroups.shared}
                  action={
                    needsDate ? (
                      <button type="button" onClick={focusTripDate} className={`${secondaryBtn} shrink-0`}>
                        {t("page.chooseDate")}
                      </button>
                    ) : undefined
                  }
                />
                {dayNumbers.map((d) => {
                  const dayStops = stopsOf(d);
                  const offset = trip.stops.indexOf(dayStops[0]);
                  return (
                    <section key={d} aria-label={days > 1 ? t("day", { day: d + 1 }) : undefined} className="flex flex-col gap-2">
                      {days > 1 && (
                        <h3 className="flex items-baseline gap-2 font-display text-title text-ink">
                          {t("day", { day: d + 1 })}
                          {trip.context.date && <span className="text-caption font-normal text-ink-muted">{formatShortDate(addDays(trip.context.date, d))}</span>}
                        </h3>
                      )}
                      {dayStops.length === 0 ? (
                        <p className="notice">{t("page.freeDay")}</p>
                      ) : (
                        <TripTimeline
                          hiddenCodes={warningGroups.hiddenCodes}
                          stops={dayStops}
                          breaks={trip.breaks?.filter((b) => b.day === d)}
                          startNumber={offset + 1}
                          transport={trip.context.transport}
                          selectedSiteId={selectedSiteId}
                          onSelect={(id) => actions.selectSite(selectedSiteId === id ? null : id)}
                          renderActions={(stop, i) => (
                            <StopActions stop={stop} index={offset + i} count={trip.stops.length} disabled={pending} days={days} />
                          )}
                          aria-label={days > 1 ? t("page.dayStops", { day: d + 1 }) : t("page.tripStops")}
                        />
                      )}
                    </section>
                  );
                })}
                <TripWarnings trip={trip} />
              </section>
            )}

            {showMap && (
              <section aria-label={t("page.mapLabel")} className="flex min-w-0 flex-col gap-2 lg:sticky lg:top-6 lg:self-start">
                <div className="h-[60dvh] min-h-72 overflow-hidden rounded-card border border-stone bg-surface-muted lg:h-[70dvh]">
                  <MapView
                    siteIds={stopIds}
                    tripSiteIds={stopIds}
                    selectedSiteId={selectedSiteId}
                    onSelect={(id) => actions.selectSite(id)}
                    className="h-full w-full"
                  />
                </div>
                <p className="flex items-start gap-1.5 text-caption text-ink-muted">
                  <IconMap width={14} height={14} className="mt-px shrink-0" />
                  <span>
                    {t("page.mapNote")}
                    {approximate && t("page.mapApprox")}
                  </span>
                </p>
              </section>
            )}
          </div>
          <TripServices trip={trip} />
        </>
      )}

      <footer className="border-t border-stone pt-4">
        <p className="flex items-center gap-1.5 text-caption text-ink-muted">
          <IconInfo width={14} height={14} className="shrink-0" />
          {t("page.local")}
        </p>
      </footer>
    </div>
  );
}
