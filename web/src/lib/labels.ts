/**
 * Shared labels and small formatters for UI text, in the page's language (message namespace
 * "labels"). The tables read the active language on each access (i18n/runtime), so existing
 * `KIND_LABEL[kind]` call sites stay as they are; the admin pages render in Spanish.
 */
import type { AccessNeed, ServiceCategory, SiteKind, TransportMode, TravelGroup, TravelPace } from "@/domain/types";
import { activeT } from "@/i18n/runtime";
import type { MessageKey } from "@/i18n/types";

type LabelKey = MessageKey<"labels">;

/** A read-only table whose values are looked up in the active language when read. */
function liveTable<K extends string, V>(keys: readonly K[], read: (key: K) => V): Readonly<Record<K, V>> {
  const table = {} as Record<K, V>;
  for (const key of keys) Object.defineProperty(table, key, { enumerable: true, get: () => read(key) });
  return table;
}

const label = (key: string) => activeT("labels")(key as LabelKey);

const KINDS: readonly SiteKind[] = ["museum", "archaeological", "monument", "landscape", "service"];
const TRANSPORTS: readonly TransportMode[] = ["walk", "car"];
const PACES: readonly TravelPace[] = ["relaxed", "balanced", "full"];
const GROUPS: readonly TravelGroup[] = ["solo", "couple", "family", "friends", "seniors"];
const ACCESS_NEEDS: readonly AccessNeed[] = ["wheelchair", "reduced-mobility", "stroller", "avoid-slopes", "rest-stops", "low-vision", "hearing", "quiet"];
const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  "restaurant",
  "cafe",
  "lodging",
  "car-rental",
  "guided-visit",
  "experience",
  "transport",
  "shop",
  "parking",
  "tourist-office",
];

export const KIND_LABEL = liveTable(KINDS, (k) => label(`kind.${k}`));

export const TRANSPORT_LABEL = liveTable(TRANSPORTS, (k) => label(`transport.${k}`));

export const PACE_LABEL = liveTable(PACES, (k) => ({ label: label(`pace.${k}`), hint: label(`pace.${k}.hint`) }));

export const GROUP_LABEL = liveTable(GROUPS, (k) => label(`group.${k}`));

/** Access needs as visitors would say them, with what the app does about each. */
export const ACCESS_NEED_LABEL = liveTable(ACCESS_NEEDS, (k) => ({ label: label(`access.${k}`), effect: label(`access.${k}.effect`) }));

/** "arqueología" -> "Arqueología" (themes are content, written by editors). */
export function themeLabel(theme: string): string {
  return theme.charAt(0).toUpperCase() + theme.slice(1);
}

/** 45 -> "45 min", 60 -> "1 h", 210 -> "3 h 30 min". */
export function formatDuration(minutes: number): string {
  const total = Math.max(0, Math.round(minutes));
  const h = Math.floor(total / 60);
  const m = total % 60;
  const t = activeT("labels");
  if (h === 0) return t("duration.minutes", { m });
  return m === 0 ? t("duration.hours", { h }) : t("duration.hoursMinutes", { h, m });
}

export function travelLegText(minutes: number, transport?: TransportMode): string {
  const key = transport === "car" ? "leg.car" : transport === "walk" ? "leg.walk" : "leg.other";
  return activeT("labels")(key, { duration: formatDuration(minutes) });
}

/** Complementary service categories, as visitors read them. */
export const SERVICE_CATEGORY_LABEL = liveTable(SERVICE_CATEGORIES, (k) => label(`service.${k}`));

/** Plural headings for lists of services. */
export const SERVICE_CATEGORY_PLURAL = liveTable(SERVICE_CATEGORIES, (k) => label(`servicePlural.${k}`));

/** "€€" for a price level. */
export function priceLabel(level: 1 | 2 | 3 | 4): string {
  return "€".repeat(level);
}
