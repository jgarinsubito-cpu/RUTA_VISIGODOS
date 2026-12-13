/**
 * Assistant orchestration: route -> resolve sites -> retrieve published claims -> compose -> validate.
 * The local composer always runs; a model (Claude, else DeepSeek) is tried only when configured and
 * never blocks an answer.
 */
import { getPublishedClaim, getSite, inLocale } from "@/data/content";
import type { AssistantAnswer, AssistantRequest, Site } from "@/domain/types";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import type { T } from "@/i18n/types";
import { answerWithAnthropic, anthropicEnabled } from "./anthropic";
import { answerWithDeepSeek, deepseekEnabled } from "./deepseek";
import { composeLocal, type ComposeInput } from "./compose-local";
import { prepare } from "./local";
import { validateAnswer } from "./validate";

export { answerLocally, prepare } from "./local";

export interface AnswerOptions {
  /**
   * Called only when the model would actually be used; returning false (e.g. rate limit reached)
   * keeps the deterministic local answer.
   */
  allowModel?: () => boolean;
  /** Wording for locally composed text; defaults to the catalog of `req.locale` (Spanish when absent). */
  t?: T<"assistant">;
}

/**
 * `input` with the retrieved claims and the places read in `locale`. Evidence is found on the Spanish
 * originals (aliases, keywords); what the visitor reads comes from the same records in their language.
 */
function inVisitorLanguage(input: ComposeInput): ComposeInput {
  const localSite = (s: Site) => getSite(s.id) ?? s;
  return {
    ...input,
    sites: { ...input.sites, mentioned: input.sites.mentioned.map(localSite), all: input.sites.all.map(localSite) },
    retrieval: { ...input.retrieval, claims: input.retrieval.claims.map((c) => ({ ...c, claim: getPublishedClaim(c.claim.id) ?? c.claim })) },
  };
}

/** The deterministic answer, written in the visitor's language with the content of that language. */
function composeInLanguage(input: ComposeInput, locale: Locale, t: AnswerOptions["t"] & object): AssistantAnswer {
  return inLocale(locale, () => validateAnswer(composeLocal(locale === DEFAULT_LOCALE ? input : inVisitorLanguage(input)), t));
}

export async function answerQuestion(req: AssistantRequest, options: AnswerOptions = {}): Promise<AssistantAnswer> {
  const locale = req.locale ?? DEFAULT_LOCALE;
  const t = options.t ?? getT(locale, "assistant");
  const input = prepare(req, t);
  const local = composeInLanguage(input, locale, t);
  // Strict mode: nothing for the model to add when there is no evidence to ground the historical
  // part of a heritage or mixed question; the local composer says honestly that it is not in the
  // sources. Open mode lets the model answer from general knowledge, labelled as unverified.
  // Everything else (travel, greetings, open questions) goes to the model when one is configured.
  const needsEvidence = input.intent === "heritage" || input.intent === "mixed";
  const grounded = req.mode === "open" || !(needsEvidence && input.retrieval.claims.length === 0);
  const answerWithModel = anthropicEnabled() ? answerWithAnthropic : deepseekEnabled() ? answerWithDeepSeek : null;
  if (!answerWithModel || !grounded) return local;
  if (options.allowModel && !options.allowModel()) return local;
  const remote = await answerWithModel(input, local);
  return remote ?? local;
}

export { classifyIntent, isPlanRequest } from "./router";
export { resolveSites, retrieveClaims } from "./retrieval";
export { validateAnswer, placeTokens } from "./validate";
export { abstainLead, phraseClaim } from "./compose-local";
