/** Trip wording shared by the timeline, the summary and the review dialog (namespace "trip"). */
import type { TransportMode } from "@/domain/types";
import type { T } from "@/i18n/types";

/** 45 -> "45 min", 60 -> "1 h", 210 -> "3 h 30 min". */
export function durationText(t: T<"trip">, minutes: number): string {
  const total = Math.max(0, Math.round(minutes));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return t("duration.min", { m });
  return m === 0 ? t("duration.h", { h }) : t("duration.hmin", { h, m });
}

/** A travel leg: "12 min a pie", "1 h en coche", "20 min de trayecto". */
export function legText(t: T<"trip">, minutes: number, transport?: TransportMode): string {
  const duration = durationText(t, minutes);
  if (transport === "car") return t("leg.car", { duration });
  if (transport === "walk") return t("leg.walk", { duration });
  return t("leg.other", { duration });
}

export const TRANSPORT_MODES: readonly TransportMode[] = ["walk", "car"];
