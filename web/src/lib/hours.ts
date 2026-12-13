/**
 * Honest rendering of OpeningInfo / AccessInfo (PLAN.md: unknown is unknown, never "open").
 * Pure helpers; the HoursLabel component renders their output. Visitor text comes from the
 * message namespaces "shared" (hours/access words) and "common" (weekdays): rendering code passes
 * its translators from useT; other callers get the active language (Spanish in tests and on the server).
 */
import type { AccessInfo, OpeningInfo, TimeWindow } from "@/domain/types";
import { isoWeekday, WEEKDAYS, type Weekday } from "@/domain/time";
import { activeT } from "@/i18n/runtime";
import type { T } from "@/i18n/types";

export { isoWeekday, type Weekday };

export type HoursTone = OpeningInfo["status"];

export interface HoursRow {
  days: string;
  text: string;
}

/** Translators the hours text needs. */
export interface HoursT {
  shared: T<"shared">;
  common: T<"common">;
}

function activeHoursT(): HoursT {
  return { shared: activeT("shared"), common: activeT("common") };
}

/** "YYYY-MM-DD" (or ISO datetime) -> "DD/MM/YYYY"; falls back to the raw string. */
export function formatShortDate(value: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : value;
}

export function hoursStatusLabel(info: OpeningInfo, t: T<"shared"> = activeT("shared")): string {
  switch (info.status) {
    case "verified":
      return info.verifiedAt ? t("hours.verifiedOn", { date: formatShortDate(info.verifiedAt) }) : t("hours.verified");
    case "example":
      return t("hours.example");
    default:
      return t("hours.unknown");
  }
}

export function formatWindows(windows: TimeWindow[], t: T<"shared"> = activeT("shared")): string {
  return windows.map((w) => `${w.open}–${w.close}`).join(t("hours.windowSeparator"));
}

/** Weekly schedule grouped into consecutive days with identical windows. Empty when unknown. */
export function weeklyRows(info: OpeningInfo, tr: HoursT = activeHoursT()): HoursRow[] {
  if (info.status === "unknown") return [];
  const t = tr.shared;
  if (info.alwaysOpen) return [{ days: t("hours.everyDay"), text: t("hours.freeOutdoor") }];
  if (!info.weekly) return [];
  const weekly = info.weekly;
  const short = (d: Weekday) => tr.common(`weekday.short.${d}`);
  const textFor = (d: Weekday) => {
    const w = weekly[d];
    return w && w.length > 0 ? formatWindows(w, t) : t("hours.closed");
  };
  const rows: HoursRow[] = [];
  let start: Weekday = 1;
  for (let i = 0; i < WEEKDAYS.length; i++) {
    const day = WEEKDAYS[i];
    const next = WEEKDAYS[i + 1];
    if (next !== undefined && textFor(next) === textFor(day)) continue;
    rows.push({
      days: start === day ? short(day) : t("hours.dayRange", { from: short(start), to: short(day) }),
      text: textFor(day),
    });
    if (next !== undefined) start = next;
  }
  return rows;
}

/** Hours for one date. Never claims "open" for unknown data. */
export function dayHoursText(info: OpeningInfo, date: string, t: T<"shared"> = activeT("shared")): string {
  if (info.status === "unknown") return t("hours.unknown");
  if (info.alwaysOpen) return t("hours.free");
  const weekday = isoWeekday(date);
  if (!info.weekly || weekday === null) return t("hours.noData");
  const windows = info.weekly[weekday];
  return windows && windows.length > 0 ? formatWindows(windows, t) : t("hours.closed");
}

function dayLabel(date: string, tr: HoursT): string {
  const weekday = isoWeekday(date);
  return weekday
    ? tr.shared("hours.dayLabel", { weekday: tr.common(`weekday.long.${weekday}`), date: formatShortDate(date) })
    : formatShortDate(date);
}

export interface HoursDescription {
  tone: HoursTone;
  statusLabel: string;
  rows: HoursRow[];
  /** Present only when a date is given. */
  day?: { label: string; text: string };
  note?: string;
}

export function describeHours(info: OpeningInfo, date?: string | null, tr: HoursT = activeHoursT()): HoursDescription {
  return {
    tone: info.status,
    statusLabel: hoursStatusLabel(info, tr.shared),
    rows: weeklyRows(info, tr),
    day: date ? { label: dayLabel(date, tr), text: dayHoursText(info, date, tr.shared) } : undefined,
    note: info.note,
  };
}

/** Access is only described as accessible when verified as step-free. */
export function accessLabel(access: AccessInfo, t: T<"shared"> = activeT("shared")): string {
  if (access.status !== "verified") return t("access.unknown");
  if (access.stepFree === true) return t("access.stepFree");
  if (access.stepFree === false) return t("access.barriers");
  return t("access.seeNote");
}
