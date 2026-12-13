"use client";
/** Totals, overall verification status and aggregated warnings for the current trip. */
import type { Trip } from "@/domain/types";
import { getSite } from "@/data/content";
import { formatClock, parseClock } from "@/domain/time";
import { travelEstimateNote } from "@/domain/warnings";
import { useT } from "@/components/shell/I18nProvider";
import { IconClock, IconInfo } from "@/components/shell/icons";
import { durationText } from "@/components/trip/tripText";

export function tripTotals(trip: Trip) {
  const stops = trip.stops;
  // Waiting for a site to open is not visit time.
  const visit = stops.reduce((sum, s) => sum + (s.departure - (s.visitStart ?? s.arrival)), 0);
  const travel =
    stops.reduce((sum, s, i) => sum + (i > 0 ? s.travelMinutesFromPrevious : 0), 0) + (trip.breaks ?? []).reduce((sum, b) => sum + b.travelMinutesFromPrevious, 0);
  const days = Math.max(1, trip.context.days ?? 1);
  // One day: from the first arrival to the last departure. Several days: no single time span.
  const start = days === 1 ? stops[0]?.arrival : undefined;
  const end = days === 1 ? stops[stops.length - 1]?.departure : undefined;
  return { visit, travel, start, end, days };
}

export function isProvisional(trip: Trip): boolean {
  return trip.stops.some((s) => s.status === "provisional" || s.warnings.length > 0);
}

/**
 * "verified" only when every stop has verified hours and access and is not a demo fixture;
 * otherwise the narrowest honest label.
 */
export function tripVerification(trip: Trip): "provisional" | "verified" | "demo" | "access-unverified" {
  if (isProvisional(trip)) return "provisional";
  const sites = trip.stops.map((s) => getSite(s.siteId));
  if (sites.some((site) => !site || site.hours.status !== "verified")) return "provisional";
  if (sites.some((site) => site!.demo)) return "demo";
  if (sites.some((site) => site!.access.status !== "verified")) return "access-unverified";
  return "verified";
}

export function TripStatus({ trip }: { trip: Trip }) {
  const t = useT("trip");
  const status = tripVerification(trip);
  if (status === "verified") {
    return (
      <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-ink">
        <IconClock width={16} height={16} className="shrink-0 text-ok" />
        {t("status.verified")}
      </p>
    );
  }
  const label =
    status === "provisional" ? t("status.provisional") : status === "demo" ? t("status.demo") : t("status.accessUnverified");
  return (
    <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-ink">
      <IconInfo width={16} height={16} className="shrink-0 text-warn" />
      {label}
    </p>
  );
}

export function TripTotals({ trip }: { trip: Trip }) {
  const t = useT("trip");
  const { visit, travel, start, end, days } = tripTotals(trip);
  const overEnd = end !== undefined && end > parseClock(trip.context.endTime);
  return (
    <div className="flex flex-col gap-1">
      <p className="text-body text-ink">
        <span className="font-semibold tabular-nums">
          {days > 1 ? t.plural("days", days) : start !== undefined && end !== undefined ? `${formatClock(start)}–${formatClock(end)}` : "—"}
        </span>
        <span className="text-ink-muted">
          {" · "}
          {t("totals.detail", { stops: t.plural("stops", trip.stops.length), visit: durationText(t, visit), travel: durationText(t, travel) })}
        </span>
      </p>
      {overEnd && (
        <p className="flex items-center gap-1.5 text-caption font-semibold text-ink">
          <IconInfo width={16} height={16} className="shrink-0 text-danger" />
          {t("totals.overEnd", { time: trip.context.endTime })}
        </p>
      )}
    </div>
  );
}

/** Trip-wide notes only; each stop already shows its own warnings in the timeline. */
export function TripWarnings({ trip }: { trip: Trip }) {
  const t = useT("warnings");
  if (trip.stops.length < 2) return null;
  return <p className="text-caption text-ink-muted">{travelEstimateNote(t)}</p>;
}
