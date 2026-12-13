/**
 * Deterministic answer composer (provider "local"). Default provider: works without an API
 * key and is the fallback whenever the model fails. Heritage text is built only from retrieved
 * published claims, phrased by evidence level; operational text only from catalog records. Fixed
 * wording comes from message namespace "assistant" in the request's language (ComposeInput.t).
 */
import { claimsForSite, getSite, regionArea, routes, showcase, sites, storiesForSite } from "@/data/content";
import { routeMinutes } from "@/domain/planner";
import { needsStepFree, routeInterestScore } from "@/domain/recommend";
import { parseClockStrict } from "@/domain/time";
import { activeT } from "@/i18n/runtime";
import type { T } from "@/i18n/types";
import { SHOW_PENDING_VALIDATION } from "@/lib/pending-validation";
import type {
  AssistantAnswer,
  AssistantRequest,
  Citation,
  Route,
  Site,
  SiteId,
  ValidatedClaim,
  VisitorProfile,
} from "@/domain/types";
import { accessSentence, durationLabel, hoursSentence } from "./operational";
import type { ResolvedSites, RetrievalResult } from "./retrieval";
import { type Intent, TRAVEL_WORDS, isPlanRequest, keywordHits } from "./router";
import { normalize, stem, unique } from "./text";
import { type TravelTopic, topicWords } from "./vocabulary";

export interface ComposeInput {
  req: AssistantRequest;
  intent: Intent;
  sites: ResolvedSites;
  retrieval: RetrievalResult;
  /** Fixed wording in the request's language. */
  t: T<"assistant">;
}

/** "No consta en las fuentes aprobadas…": the honest abstention opener. */
export function abstainLead(t: T<"assistant"> = activeT("assistant")): string {
  return t("abstain.lead");
}

/* ---------- Evidence phrasing ---------- */

/** Sentence openers that may be lowercased after "Está documentado que…". Proper nouns never are. */
function lowerable(t: T<"assistant">): Set<string> {
  return new Set(t("lowerableWords").split(/\s+/).filter(Boolean));
}

function lowerFirst(text: string, t: T<"assistant">): string {
  const first = text.split(" ")[0] ?? "";
  if (!lowerable(t).has(first.toLowerCase())) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function stripPeriod(text: string): string {
  return text.trim().replace(/[.\s]+$/, "");
}

/** Words that mark a claim the scientific adviser has not validated yet (product rule 2, Spanish form used by the answer checks). */
export const PENDING_MARK = "pendiente de validación";

/**
 * D documented, I with attribution, H as possibility, T as tradition (PLAN.md, assistant step 3).
 * A claim pending validation says so in the same sentence while the seal is shown
 * (NEXT_PUBLIC_SHOW_PENDING_VALIDATION); hidden, nothing is added, and it is still never called validated.
 */
export function phraseClaim(claim: ValidatedClaim, t: T<"assistant"> = activeT("assistant")): string {
  const sentence = phraseByEvidence(claim, t);
  return SHOW_PENDING_VALIDATION && claim.validation === "pending" ? `${sentence.slice(0, -1)} (${t("pending.mark")}).` : sentence;
}

function phraseByEvidence(claim: ValidatedClaim, t: T<"assistant">): string {
  const body = lowerFirst(stripPeriod(claim.text), t);
  switch (claim.evidence) {
    case "D":
      return t("evidence.D", { body });
    case "I":
      return claim.attribution
        ? t("evidence.I", { attribution: lowerFirst(stripPeriod(claim.attribution), t), body })
        : t("evidence.I.noAttribution", { body });
    case "H":
      return t("evidence.H", { body });
    case "T":
      return t("evidence.T", { body });
  }
}

export function citationFor(claim: ValidatedClaim): Citation {
  return {
    claimId: claim.id,
    evidence: claim.evidence,
    sourceTitle: claim.source.title,
    ...(claim.source.page ? { page: claim.source.page } : {}),
    ...(claim.attribution ? { attribution: claim.attribution } : {}),
  };
}

/* ---------- Place references ---------- */

function siteRef(site: Site, t: T<"assistant">): string {
  return site.visigothic ? `[[${site.id}]]` : t("place.nonVisigothic", { place: `[[${site.id}]]` });
}

function joinList(items: string[], t: T<"assistant">, conjunction: "list.and" | "list.or" = "list.and"): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(t("list.separator"))} ${t(conjunction)} ${items[items.length - 1]}`;
}

function placeSentence(siteIds: SiteId[], t: T<"assistant">): string {
  const sites = unique(siteIds).map(getSite).filter((s): s is Site => Boolean(s));
  if (sites.length === 0) return "";
  return t.plural("place.related", sites.length, { places: joinList(sites.map((s) => siteRef(s, t)), t) });
}

/* ---------- Heritage ---------- */

const MAX_CLAIMS: Record<VisitorProfile, number> = { family: 2, general: 3, expert: 4 };

const TRAVEL_STEMS = new Set(
  TRAVEL_WORDS.flatMap((k) => k.replace("*", "").split(" ")).map((w) => stem(normalize(w))),
);

interface Part {
  text: string;
  citations: Citation[];
  placeIds: SiteId[];
  abstained: boolean;
  action?: AssistantAnswer["suggestedAction"];
}

function heritagePart({ req, retrieval, t }: ComposeInput): Part | null {
  const claims = retrieval.claims.slice(0, MAX_CLAIMS[req.context.profile]).map((c) => c.claim);
  if (claims.length === 0) return null;
  const paragraphs: string[] = [];
  const unmatched = retrieval.unmatchedTerms.filter((t) => !TRAVEL_STEMS.has(t) && !/^\d{1,2}$/.test(t));
  const matchedCount = retrieval.topicalTerms.length - retrieval.unmatchedTerms.length;
  // The first content word of a Spanish question is usually what it asks about ("¿Cuánto *pesa*
  // la corona…?"): when no claim covers it, the answer must say so before offering what is known.
  const focusUnmatched = retrieval.topicalTerms.length > 1 && unmatched.includes(retrieval.topicalTerms[0]);
  if (unmatched.length > 0 && (unmatched.length >= matchedCount || focusUnmatched)) {
    paragraphs.push(t("heritage.partial"));
  } else if (req.context.profile === "family") {
    paragraphs.push(t("heritage.family"));
  }
  paragraphs.push(claims.map((c) => phraseClaim(c, t)).join(" "));
  const siteIds = unique(claims.map((c) => c.siteId));
  paragraphs.push(placeSentence(siteIds, t));
  return {
    text: paragraphs.filter(Boolean).join("\n\n"),
    citations: claims.map(citationFor),
    placeIds: siteIds,
    abstained: false,
  };
}

/** Honest abstention plus related documented material (PLAN.md, assistant step 5). */
function abstainPart({ sites, t }: ComposeInput): Part {
  const lead = t("abstain.lead");
  const site = sites.all[0];
  if (site) {
    const related = claimsForSite(site.id);
    const claim = related.find((c) => c.evidence === "D") ?? related[0];
    if (claim) {
      return {
        text: t("abstain.related", { lead, place: siteRef(site, t), claim: phraseClaim(claim, t) }),
        citations: [citationFor(claim)],
        placeIds: [site.id],
        abstained: true,
      };
    }
  }
  const examples = showcase().assistantExamples.filter((e) => getSite(e.siteId));
  return {
    text:
      examples.length > 0
        ? t("abstain.examples", {
            lead,
            examples: joinList(
              examples.map((e) => t("exampleTopic", { topic: e.topic, place: `[[${e.siteId}]]` })),
              t,
              "list.or",
            ),
          })
        : lead,
    citations: [],
    placeIds: examples.map((e) => e.siteId),
    abstained: true,
  };
}

/* ---------- Travel ---------- */

/** Operational topics with no data in the catalog, and how the answer names each. */
const UNSUPPORTED_OPERATIONS: { topic: TravelTopic; label: "unsupported.parking" | "unsupported.prices" | "unsupported.food" | "unsupported.transport" }[] = [
  { topic: "parking", label: "unsupported.parking" },
  { topic: "prices", label: "unsupported.prices" },
  { topic: "food", label: "unsupported.food" },
  { topic: "publicTransport", label: "unsupported.transport" },
];

const OTHER_NEEDS = ["low-vision", "hearing", "quiet"] as const;
type OtherNeed = (typeof OTHER_NEEDS)[number];

/** Time a "medio día / una mañana / una tarde" request leaves for visits. */
const HALF_DAY_MINUTES = 240;

function hoursHonesty(stops: Site[], t: T<"assistant">): string {
  const example = stops.some((s) => s.hours.status === "example");
  const unknown = stops.some((s) => s.hours.status === "unknown");
  if (example && unknown) return t("honesty.mixed");
  if (example) return t("honesty.example");
  if (unknown) return t("honesty.unknown");
  return "";
}

/**
 * The curated route that best fits the request: its keywords in the message, the places the
 * message names among its stops, and the chosen area. Ties keep catalog order.
 */
function chooseRoute({ req, sites }: ComposeInput): Route {
  const mentioned = new Set(sites.mentioned.map((s) => s.id));
  const score = (route: Route) => {
    const stops = route.stopIds.map(getSite).filter((s): s is Site => Boolean(s));
    let points = keywordHits(req.message, route.keywords ?? []).length * 2;
    // The visitor's interests tip the balance, never over what the message asks for.
    points += Math.min(routeInterestScore(route, getSite, req.preferences), 1);
    points += route.stopIds.filter((id) => mentioned.has(id)).length * 2;
    if (req.context.area !== regionArea() && stops.some((s) => s.locality === req.context.area)) points += 1;
    return points;
  };
  let best = routes()[0];
  let bestScore = -1;
  for (const route of routes()) {
    const points = score(route);
    if (points > bestScore) {
      best = route;
      bestScore = points;
    }
  }
  return best;
}

function planPart(input: ComposeInput): Part {
  const { req, t } = input;
  const route = chooseRoute(input);
  const stops = route.stopIds.map(getSite).filter((s): s is Site => Boolean(s));
  const family = req.context.profile === "family";
  const how = t(route.transport === "car" ? "plan.how.car" : "plan.how.walk");
  const minutes = routeMinutes(route);
  const paragraphs: string[] = [
    t(family ? "plan.introFamily" : "plan.intro", {
      route: route.name,
      duration: durationLabel(minutes, t),
      how,
      stops: joinList(stops.map((s) => siteRef(s, t)), t),
    }),
  ];

  const notes: string[] = [];
  const start = parseClockStrict(req.context.startTime);
  const end = parseClockStrict(req.context.endTime);
  const halfDay = keywordHits(req.message, topicWords("halfDay")).length > 0;
  const available = halfDay ? HALF_DAY_MINUTES : start !== null && end !== null ? end - start : null;
  if (available !== null && available > 0 && minutes > available) {
    notes.push(t("plan.tight", { available: durationLabel(available, t) }));
  }
  if (route.transport === "car" && req.context.transport === "walk") {
    notes.push(t("plan.needsCar"));
  }
  if (route.limitations.length > 0) notes.push(t("plan.limitations", { limitations: route.limitations.join("; ").toLowerCase() }));
  const honesty = hoursHonesty(stops, t);
  if (honesty) notes.push(honesty);
  const needs = req.preferences?.accessNeeds ?? [];
  if (req.context.stepFreeRequired || needsStepFree(needs)) {
    notes.push(t("plan.stepFree"));
  }
  if (needs.includes("avoid-slopes") && route.transport === "walk") {
    notes.push(t("plan.slopes"));
  }
  if (needs.includes("rest-stops") || req.preferences?.pace === "relaxed") {
    notes.push(t("plan.relaxed"));
  }
  const otherNeeds = needs.filter((n): n is OtherNeed => (OTHER_NEEDS as readonly string[]).includes(n));
  if (otherNeeds.length > 0) {
    notes.push(t("plan.otherNeeds", { needs: otherNeeds.map((n) => t(`need.${n}`)).join(t("list.separator")) }));
  }
  if (family) {
    const story = stops.flatMap((s) => storiesForSite(s.id)).find((s) => s.audience === "family");
    if (story) notes.push(t("plan.familyStory", { place: `[[${story.siteId}]]`, title: story.title }));
  }
  paragraphs.push(notes.join(" "));

  const inTrip = new Set(req.tripSiteIds);
  const allIn = route.stopIds.every((id) => inTrip.has(id));
  let action: Part["action"];
  if (allIn) {
    paragraphs.push(t("plan.allIn"));
  } else {
    paragraphs.push(t("plan.useRoute"));
    action = { type: "use-route", routeId: route.id };
  }
  return {
    text: paragraphs.filter(Boolean).join("\n\n"),
    citations: [],
    placeIds: stops.map((s) => s.id),
    abstained: false,
    action,
  };
}

function siteTravelPart({ req, sites, t }: ComposeInput, unsupported: string[]): Part {
  const targets = sites.all.slice(0, 2);
  const askedAccess = keywordHits(req.message, topicWords("access")).length > 0;
  const askedGetting = keywordHits(req.message, topicWords("gettingThere")).length > 0;
  const paragraphs = targets.map((site) => {
    const parts = [t("site.visit", { place: siteRef(site, t), duration: durationLabel(site.visitMinutes, t) }), hoursSentence(site, t)];
    if (askedAccess || req.context.stepFreeRequired) parts.push(accessSentence(site, t));
    if (askedGetting) {
      const how = showcase().gettingThere[site.locality];
      if (how) parts.push(how);
      if (site.coordinates.approximate) parts.push(t("site.approximate"));
    }
    return parts.join(" ");
  });
  if (unsupported.length > 0) {
    paragraphs.push(t("site.unsupported", { topics: joinList(unsupported, t) }));
  }
  const first = targets[0];
  let action: Part["action"];
  if (targets.length === 1 && first) {
    if (req.tripSiteIds.includes(first.id)) {
      paragraphs.push(t("site.inTrip"));
    } else {
      paragraphs.push(t("site.add"));
      action = { type: "add-stop", siteId: first.id };
    }
  }
  return { text: paragraphs.join("\n\n"), citations: [], placeIds: targets.map((s) => s.id), abstained: false, action };
}

/** «de demostración» only while the routes are demo fixtures (product rule 1); otherwise «propuestas». */
function routesAdjective(count: number, t: T<"assistant">): string {
  if (routes().some((r) => r.demo)) return t("travel.routes.demo");
  return t.plural("travel.routes.proposed", count);
}

/** What the hours on offer are: example hours are named as such, verified ones only where they are. */
function hoursOnOffer(t: T<"assistant">): string {
  return sites().some((s) => s.hours.status === "verified") ? t("travel.hours.verified") : t("travel.hours.example");
}

function travelPart(input: ComposeInput): Part {
  const { req, sites, t } = input;
  const unsupported = UNSUPPORTED_OPERATIONS.filter((o) => keywordHits(req.message, topicWords(o.topic)).length > 0).map((o) =>
    t(o.label),
  );
  if (isPlanRequest(req.message)) return planPart(input);
  if (sites.all.length > 0) return siteTravelPart(input, unsupported);
  if (unsupported.length > 0) {
    return {
      text: routes()[0]
        ? t("travel.unsupportedWithRoute", { topics: joinList(unsupported, t), hours: hoursOnOffer(t), routes: routesAdjective(2, t), route: routes()[0].name })
        : t("travel.unsupported", { topics: joinList(unsupported, t), hours: hoursOnOffer(t), routes: routesAdjective(2, t) }),
      citations: [],
      placeIds: [],
      abstained: true,
    };
  }
  const options = routes().map((r) =>
    t(r.transport === "car" ? "travel.option.car" : "travel.option.walk", { route: r.name, duration: durationLabel(routeMinutes(r), t) }),
  );
  return {
    text: t.plural("travel.overview", options.length, { options: joinList(options, t), hours: hoursOnOffer(t), routes: routesAdjective(options.length, t) }),
    citations: [],
    placeIds: [],
    abstained: false,
  };
}

/* ---------- Suggested prompts ---------- */

export function suggestedPromptsFor(input: ComposeInput, planned = false): string[] {
  const { req, sites: resolved, t } = input;
  const pool: string[] = [];
  if (planned) pool.push(t("prompt.stopHours"));
  if (req.context.profile === "family") pool.push(showcase().familyPrompt);
  const primary = resolved.all[0] ?? (planned ? undefined : sites().find((s) => req.tripSiteIds.includes(s.id)));
  if (primary) pool.push(...(primary.suggestedPrompts ?? []));
  pool.push(...showcase().generalPrompts);
  const asked = normalize(req.message);
  return unique(pool).filter((p) => normalize(p) !== asked).slice(0, 3);
}

/* ---------- Entry point ---------- */

export function composeLocal(input: ComposeInput): AssistantAnswer {
  const { intent, t } = input;
  let part: Part;
  if (intent === "heritage") {
    part = heritagePart(input) ?? abstainPart(input);
  } else if (intent === "travel") {
    part = travelPart(input);
  } else if (intent === "mixed") {
    const heritage = heritagePart(input);
    const travel = travelPart(input);
    part = {
      text: [heritage?.text ?? t("mixed.noHeritage"), travel.text].join("\n\n"),
      citations: heritage?.citations ?? [],
      placeIds: unique([...(heritage?.placeIds ?? []), ...travel.placeIds]),
      abstained: !heritage && travel.abstained,
      action: travel.action,
    };
  } else {
    part = abstainPart(input);
  }
  return {
    intent,
    text: part.text,
    citations: part.citations,
    placeIds: part.placeIds,
    suggestedPrompts: suggestedPromptsFor(input, part.action?.type === "use-route"),
    ...(part.action ? { suggestedAction: part.action } : {}),
    abstained: part.abstained,
    provider: "local",
  };
}
