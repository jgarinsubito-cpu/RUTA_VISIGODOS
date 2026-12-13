/**
 * Request router (PLAN.md, "Assistant behavior and reliability"): heritage, travel, mixed or unknown.
 * Keyword based, accent-insensitive, in any of the app's languages (word lists in ./vocabulary).
 */
import { perCatalog } from "@/data/content";
import type { AssistantAnswer } from "@/domain/types";
import { normalize } from "./text";
import { HERITAGE_WORDS, PLAN_WORDS, TRAVEL_WORDS, keywordHits, statesHoursAvailable } from "./vocabulary";

export { TRAVEL_KEYWORDS, TRAVEL_WORDS, keywordHits } from "./vocabulary";

export type Intent = AssistantAnswer["intent"];

/** Generic historical wording (every language) plus the current catalog's own vocabulary. */
export const heritageKeywords = perCatalog((catalog) => [...HERITAGE_WORDS, ...catalog.showcase.heritageKeywords]);

export function classifyIntent(message: string): Intent {
  const travel = keywordHits(message, TRAVEL_WORDS).length > 0;
  const heritage = keywordHits(message, heritageKeywords()).length > 0;
  if (travel && heritage) return "mixed";
  if (travel) return "travel";
  if (heritage) return "heritage";
  return "unknown";
}

/** True when the visitor asks for a plan/itinerary rather than a single fact. */
export function isPlanRequest(message: string): boolean {
  if (statesHoursAvailable(normalize(message))) return true;
  return keywordHits(message, PLAN_WORDS).length > 0;
}
