/**
 * Stop warnings: wording (message namespace "warnings") and trip-wide grouping. The planner emits structured
 * StopWarning values; everything a visitor reads about them is rendered here, so the same warning
 * reads the same in the trip, the review dialog and the assistant.
 */
import type { StopWarning, StopWarningCode, TripStop } from "./types";
import { formatClock } from "./time";
import { activeT } from "@/i18n/runtime";
import type { T } from "@/i18n/types";

/** Translators a warning text needs. Rendering code passes its own (useT); others get the active language. */
export interface WarningT {
  warnings: T<"warnings">;
  common: T<"common">;
}

function activeWarningT(): WarningT {
  return { warnings: activeT("warnings"), common: activeT("common") };
}

/** Full sentence for one warning at `siteName`. */
export function describeWarning(w: StopWarning, siteName: string, tr: WarningT = activeWarningT()): string {
  const t = tr.warnings;
  // Facts from verified hours are stated; placeholder hours are phrased conditionally and say so.
  const qualify = (fact: string, conditional: string) => ("verified" in w && w.verified ? fact : t("conditional", { fact: conditional }));
  switch (w.code) {
    case "no-date":
      return t("noDate");
    case "example-hours":
      return t("exampleHours");
    case "unknown-hours":
      return t("unknownHours");
    case "access-unverified":
      return t("access");
    case "too-far-walk":
      return t("tooFar");
    case "wait":
      return t(w.verified ? "wait" : "wait.example", { time: formatClock(w.until) });
    case "closed-day": {
      const params = { site: siteName, weekdays: tr.common(`weekday.plural.${w.weekday}`) };
      return qualify(t("closedDay", params), t("closedDay.example", params));
    }
    case "closed-on-arrival": {
      const params = { site: siteName, close: formatClock(w.close), arrival: formatClock(w.arrival) };
      return qualify(t("closedOnArrival", params), t("closedOnArrival.example", params));
    }
    case "no-time": {
      const params = { site: siteName, close: formatClock(w.close) };
      return qualify(t("noTime", params), t("noTime.example", params));
    }
    case "past-end":
      return t("pastEnd", { site: siteName, departure: formatClock(w.departure), end: w.endTime });
  }
}

/** "Travel times are estimates": said once for a trip with travel between stops. */
export function travelEstimateNote(t: T<"warnings"> = activeT("warnings")): string {
  return t("travelEstimate");
}

/** Stable identity for comparing warnings across a before/after proposal. */
export function warningKey(w: StopWarning): string {
  return JSON.stringify(w);
}

/** About the data rather than the schedule: said once when every stop has it. */
const TRIP_WIDE_WHEN_ALL: StopWarningCode[] = ["example-hours", "unknown-hours", "access-unverified"];

export interface WarningGroups {
  /** Warnings said once for the whole trip instead of on each stop. */
  shared: StopWarning[];
  /** Codes to leave out of each stop because `shared` already says them. */
  hiddenCodes: ReadonlySet<StopWarningCode>;
}

/**
 * "Choose a date" is fixed by one date for the whole trip, so it is always trip-wide. Data notes
 * (example hours, unverified access…) move to trip level only when they apply to every stop, so a
 * stop that differs still shows its own label.
 */
export function groupWarnings(stops: TripStop[]): WarningGroups {
  const shared: StopWarning[] = [];
  if (stops.some((s) => s.warnings.some((w) => w.code === "no-date"))) shared.push({ code: "no-date" });
  if (stops.length >= 2) {
    for (const code of TRIP_WIDE_WHEN_ALL) {
      if (stops.every((s) => s.warnings.some((w) => w.code === code))) shared.push({ code } as StopWarning);
    }
  }
  return { shared, hiddenCodes: new Set(shared.map((w) => w.code)) };
}

/** Wording for a trip-wide warning from groupWarnings. */
export function describeSharedWarning(w: StopWarning, tr: WarningT = activeWarningT()): string {
  if (w.code === "no-date") return tr.warnings("noDate");
  const text = describeWarning(w, "", tr);
  return tr.warnings("allStops", { warning: text.charAt(0).toLocaleLowerCase(tr.warnings.locale) + text.slice(1) });
}
