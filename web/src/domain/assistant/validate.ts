/**
 * Post-generation checks (PLAN.md, assistant step 4). Runs on every answer, local or model-made:
 * citations must point to published claims (metadata is re-derived from the catalog, never trusted),
 * [[site-id]] tokens must name real sites, placeIds mirror the tokens, and a heritage answer with no
 * valid citation becomes an honest abstention.
 */
import { getPublishedClaim, getRoute, getSite, showcase } from "@/data/content";
import type { AssistantAnswer, Citation, Site, SiteId } from "@/domain/types";
import { activeT } from "@/i18n/runtime";
import type { T } from "@/i18n/types";
import { SHOW_PENDING_VALIDATION } from "@/lib/pending-validation";
import { referenceMessages } from "@/i18n/messages";
import { citationFor } from "./compose-local";
import { resolveSites } from "./retrieval";
import { normalize, unique } from "./text";

/** Added when an answer cites a claim pending validation and its text does not say so (only while the seal is shown). */
/** The Spanish wording of the note (the reference catalog), for tests and the Spanish check. */
export const PENDING_NOTE = referenceMessages().assistant["pending.note"];
const PENDING_WORDING = /\bpendientes? de validacion\b/;

/** True when a cited claim is still pending validation by the scientific adviser (product rule 2). */
export function citesPendingClaim(citations: readonly Citation[]): boolean {
  return citations.some((c) => getPublishedClaim(c.claimId)?.validation === "pending");
}

/**
 * True when a sentence presents something as validated ("está validado", "lo han validado") without
 * a qualifier that says it is not. Used to discard model text that cites a pending claim.
 */
export function statesValidation(text: string): boolean {
  return text
    .replace(TOKEN, " ")
    .split(/(?<=[.!?])\s+|\n+/)
    .map(normalize)
    .some((s) => /\b(validad[oa]s?|validaron)\b/.test(s) && !/\b(pendientes?|sin|no|aun|todavia)\b/.test(s));
}

const TOKEN = /\[\[([^\]\s]+)\]\]/g;

export function placeTokens(text: string): SiteId[] {
  return unique(Array.from(text.matchAll(TOKEN), (m) => m[1]));
}

/** Remove tokens for unknown sites and tidy the whitespace/punctuation they leave behind. */
function stripUnknownTokens(text: string): string {
  return text
    .replace(TOKEN, (whole, id: string) => (getSite(id) ? whole : ""))
    .replace(/\(\s*\)/g, "")
    .replace(/[ \t]+(?:y|e|o)[ \t]*([.,;:])/g, "$1")
    .replace(/[ \t]+([.,;:])/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ +\n/g, "\n")
    .trim();
}

/** `t`: the request's language, for the abstention that replaces an uncited historical answer. */
export function validateAnswer(answer: AssistantAnswer, t: T<"assistant"> = activeT("assistant")): AssistantAnswer {
  const lead = t("abstain.lead");
  const seen = new Set<string>();
  const citations: Citation[] = [];
  for (const c of answer.citations) {
    const claim = getPublishedClaim(c.claimId);
    if (!claim || seen.has(claim.id)) continue;
    seen.add(claim.id);
    citations.push(citationFor(claim));
  }

  let text = stripUnknownTokens(answer.text);
  let abstained = answer.abstained;
  // A model answer to a mixed question carries a historical part too: it needs a citation as well.
  // An open-mode answer labelled as general knowledge is shown as unverified instead.
  const needsCitation =
    !answer.generalKnowledge &&
    (answer.intent === "heritage" || (answer.intent === "mixed" && answer.provider !== "local"));
  if (needsCitation && citations.length === 0 && !abstained) {
    const example = showcase().assistantExamples.find((e) => getSite(e.siteId));
    text = example ? t("abstain.askExample", { lead, topic: example.topic, place: `[[${example.siteId}]]` }) : lead;
    abstained = true;
  }
  if (!text) {
    text = lead;
    abstained = true;
  }
  // A pending claim never reads as validated: the text itself says so, not only the folded sources.
  // With the seal hidden (NEXT_PUBLIC_SHOW_PENDING_VALIDATION) there is nothing in the sources to point to.
  if (SHOW_PENDING_VALIDATION && citesPendingClaim(citations) && !PENDING_WORDING.test(normalize(text))) text = `${text}\n\n${PENDING_NOTE}`;

  let suggestedAction = answer.suggestedAction;
  if (suggestedAction?.type === "add-stop" && !getSite(suggestedAction.siteId)) suggestedAction = undefined;
  if (suggestedAction?.type === "use-route" && !getRoute(suggestedAction.routeId)) suggestedAction = undefined;

  const suggestedPrompts = unique(
    answer.suggestedPrompts.map((p) => p.trim()).filter((p) => p.length > 0 && p.length <= 140),
  ).slice(0, 4);

  return {
    intent: answer.intent,
    provider: answer.provider,
    text,
    citations,
    placeIds: placeTokens(text),
    suggestedPrompts,
    ...(suggestedAction ? { suggestedAction } : {}),
    abstained,
    ...(answer.generalKnowledge && !abstained && answer.provider !== "local" ? { generalKnowledge: true } : {}),
  };
}

/**
 * Wording that states opening hours or access as fact, and qualifiers saying the data is an
 * example or unverified (normalized text). Spanish first, then the app's other languages, so a
 * model answering in English or Basque is held to the same rule.
 */
const HOURS_WORDING = new RegExp(
  [
    /\b(abre|abren|abierto|abierta|abiertos|abiertas|cierra|cierran|cerrado|cerrada)\b|\b\d{1,2} \d{2}\b/,
    /\b(open|opens|opened|closed|closes)\b/,
    /\b(ouvert|ouverte|ouverts|ouvertes|ouvre|ouvrent|ferme|fermee|fermes|fermees|ferment)\b/,
    /\b(aberto|aberta|abertos|abertas|abrem|fechado|fechada|fechados|fechadas|fecham|pechado|pechada|pechan)\b/,
    /\b(aperto|aperta|aperti|aperte|apre|aprono|chiuso|chiusa|chiusi|chiuse|chiude|chiudono)\b/,
    /\b(geoffnet|offen|offnet|geschlossen|schlie\w*)\b/,
    /\b(obert|oberta|oberts|obertes|obre|obren|tancat|tancada|tancats|tancades|tanca|tanquen)\b/,
    /\b(irekita|irekitzen|zabalik|itxita|ixten)\b/,
  ]
    .map((r) => r.source)
    .join("|"),
);
const ACCESS_WORDING = new RegExp(
  [
    /\b(accesible|accesibles|sin escalones|silla de ruedas|adaptado|adaptada)\b/,
    /\b(accessible|accessibles|step free|wheelchair\w*|barrier free|adapted)\b/,
    /\b(sans marches|fauteuil roulant|adapte|adaptee)\b/,
    /\b(acessivel|acessiveis|sem degraus|cadeira de rodas|sen chanzos)\b/,
    /\b(accessibile|accessibili|senza gradini|sedia a rotelle|adattato|adattata)\b/,
    /\b(barrierefrei\w*|rollstuhl\w*|stufenlos|zuganglich\w*)\b/,
    /\b(sense graons|cadira de rodes|adaptat)\b/,
    /\b(irisgarri\w*|eskailerarik gabe|gurpil aulki\w*|egokitu\w*)\b/,
  ]
    .map((r) => r.source)
    .join("|"),
);
const QUALIFIER = new RegExp(
  [
    /\b(de ejemplo|no verificad[oa]s?|sin verificar|consulta)\b/,
    /\b(example|not verified|unverified|check)\b/,
    /\b(exemple|non verifie\w*|a verifier|consult\w*)\b/,
    /\b(exemplo|nao verificad\w*|non verificad\w*|por verificar|sen verificar)\b/,
    /\b(esempio|non verificat\w*|da verificare)\b/,
    /\b(beispiel\w*|nicht verifiziert|nicht gepruft|unverifiziert|ungepruft|prufen)\b/,
    /\b(no verificat\w*|sense verificar)\b/,
    /\b(adibide\w*|egiaztatu\w*)\b/,
  ]
    .map((r) => r.source)
    .join("|"),
);

/** "09:00" -> also "9:00", so the visitor's own times match however the text writes them. */
function clockVariants(times: string[]): RegExp | null {
  const variants = times.flatMap((t) => (/^\d{2}:\d{2}$/.test(t) ? [t, t.replace(/^0/, "")] : []));
  if (variants.length === 0) return null;
  return new RegExp(`(?<![\\d:])(?:${unique(variants).join("|")})(?![\\d:])`, "g");
}

/**
 * Post-generation check for model text: when a mentioned site's hours or access are not verified,
 * no sentence may state them as fact (open/closed times, "accesible", "sin escalones") without
 * saying the data is an example or unverified. `visitorTimes` are the visitor's own start/end
 * times: repeating them ("entre las 10:00 y las 18:00") is not a claim about opening hours.
 * Returns false when the answer must be discarded.
 */
export function operationalWordingOk(text: string, mentioned: Site[], visitorTimes: string[] = []): boolean {
  const unverifiedHours = mentioned.some((s) => s.hours.status !== "verified");
  const unverifiedAccess = mentioned.some((s) => s.access.status !== "verified");
  if (!unverifiedHours && !unverifiedAccess) return true;
  const own = clockVariants(visitorTimes);
  const sentences = text.replace(TOKEN, " ").split(/(?<=[.!?])\s+|\n+/);
  for (const raw of sentences) {
    const sentence = normalize(own ? raw.replace(own, " ") : raw);
    if (!sentence || QUALIFIER.test(sentence)) continue;
    if (unverifiedHours && HOURS_WORDING.test(sentence)) return false;
    if (unverifiedAccess && ACCESS_WORDING.test(sentence)) return false;
  }
  return true;
}

/** Sites a text refers to by [[token]], name or alias. */
export function mentionedSites(text: string, sites: readonly Site[]): Site[] {
  const tokens = new Set(placeTokens(text));
  const named = new Set(resolveSites(text.replace(TOKEN, " ")).mentioned.map((s) => s.id));
  return sites.filter((s) => tokens.has(s.id) || named.has(s.id));
}

/** True when the text describes the suggested action's route (by name) or site (token or name). */
export function describesAction(text: string, action: NonNullable<AssistantAnswer["suggestedAction"]>): boolean {
  const n = normalize(text);
  if (action.type === "use-route") {
    const route = getRoute(action.routeId);
    return route !== undefined && n.includes(normalize(route.name));
  }
  const site = getSite(action.siteId);
  return site !== undefined && (placeTokens(text).includes(site.id) || n.includes(normalize(site.name)));
}
