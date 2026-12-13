/**
 * Honest descriptions of operational data (hours, access, duration) in the visitor's language
 * (message namespace "assistant"). Example hours are always labelled as such and unknown data is
 * "Sin verificar" — never presented as open/accessible.
 */
import type { OpeningInfo, Site, TimeWindow } from "@/domain/types";
import type { T } from "@/i18n/types";

type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

function windowsLabel(windows: TimeWindow[], t: T<"assistant">): string {
  return windows.map((w) => `${w.open}–${w.close}`).join(t("hours.windowSeparator"));
}

/** "mar–vie 10:00–14:30 y 16:00–18:30; sáb 10:00–18:30; lun cerrado". */
export function weeklyLabel(weekly: NonNullable<OpeningInfo["weekly"]>, t: T<"assistant">): string {
  const groups: { from: Weekday; to: Weekday; label: string }[] = [];
  for (let n = 1; n <= 7; n++) {
    const d = n as Weekday;
    const windows = weekly[d];
    const label = windows && windows.length > 0 ? windowsLabel(windows, t) : t("hours.closed");
    const last = groups[groups.length - 1];
    if (last && last.label === label && last.to === d - 1) last.to = d;
    else groups.push({ from: d, to: d, label });
  }
  const day = (d: Weekday) => t(`day.${d}`);
  return groups
    .map((g) => `${g.from === g.to ? day(g.from) : `${day(g.from)}–${day(g.to)}`} ${g.label}`)
    .join("; ");
}

export function hoursSentence(site: Site, t: T<"assistant">): string {
  const h = site.hours;
  if (h.status === "unknown") return t("hours.unknown");
  const prefix =
    h.status === "example" ? t("hours.example") : h.verifiedAt ? t("hours.verifiedOn", { date: h.verifiedAt }) : t("hours.verified");
  if (h.alwaysOpen) return t("hours.alwaysOpen", { prefix });
  if (h.weekly) return t("hours.weekly", { prefix, weekly: weeklyLabel(h.weekly, t) });
  return t("hours.noWindows", { prefix });
}

export function accessSentence(site: Site, t: T<"assistant">): string {
  if (site.access.status === "unknown") return t("access.unknown");
  if (site.access.stepFree) return t("access.stepFree");
  return site.access.note ? t("access.limitedNote", { note: site.access.note }) : t("access.limited");
}

export function durationLabel(minutes: number, t: T<"assistant">): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return t("duration.minutes", { minutes: rest });
  return rest === 0 ? t("duration.hours", { hours }) : t("duration.hoursMinutes", { hours, minutes: rest });
}
