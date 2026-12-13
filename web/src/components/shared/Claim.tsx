"use client";
/**
 * Published claims as visitors see them: evidence level (with attribution for interpretations),
 * the claim text and its source (product rule 2). Used by the place panel, the assistant's
 * sources and the guided tour, so a claim looks the same everywhere.
 */
import { ContentLanguageNote, contentLang } from "./ContentLanguageNote";
import type { Story, ValidatedClaim } from "@/domain/types";
import { claimsForStory } from "@/data/content";
import { useT } from "@/components/shell/I18nProvider";
import { SHOW_PENDING_VALIDATION } from "@/lib/pending-validation";
import { EvidenceBadge } from "./EvidenceBadge";

export function ClaimSource({ claim }: { claim: ValidatedClaim }) {
  const t = useT("shared");
  return (
    <p className="text-caption text-ink-muted">
      {t("claim.source")}{" "}
      {claim.source.url ? (
        <a href={claim.source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
          {claim.source.title}
          <span className="sr-only"> {t("newTab")}</span>
        </a>
      ) : (
        claim.source.title
      )}
      {claim.source.page ? ` · ${t("claim.page", { page: claim.source.page })}` : ""}
    </p>
  );
}

/**
 * Shown on claims that visitors can read before the scientific adviser has validated them (product
 * rule 2), while NEXT_PUBLIC_SHOW_PENDING_VALIDATION is on (lib/pending-validation.ts; off by default). Like the other state seals, the word carries the state and stays in ink (AAA in light and
 * dark); `warn` goes to the soft fill, the outline and the glyph (AA in both); 4px corners like every
 * seal (docs/identidad-visual.md 4 and 7).
 */
export function PendingValidation() {
  const t = useT("shared");
  return (
    <p className="inline-flex items-center gap-1 self-start rounded-control border border-warn bg-warn-soft px-2 py-0.5 text-caption font-semibold text-ink">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12" width={14} height={14} className="shrink-0 text-warn">
        <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth={1.4} />
        <path d="M6 3.2V6l2 1.4" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
      </svg>
      {t("claim.pending")}
    </p>
  );
}

/** Evidence badge, text and source, without a frame. */
export function ClaimBody({ claim, textSize = "text-caption" }: { claim: ValidatedClaim; textSize?: string }) {
  return (
    <>
      <EvidenceBadge level={claim.evidence} attribution={claim.evidence === "I" ? claim.attribution : undefined} />
      {SHOW_PENDING_VALIDATION && claim.validation === "pending" ? <PendingValidation /> : null}
      <p className={`${textSize} text-ink`} lang={contentLang(claim)}>
        {claim.text}
      </p>
      <ContentLanguageNote records={[claim]} compact />
      <ClaimSource claim={claim} />
    </>
  );
}

export function ClaimCard({ claim, className = "" }: { claim: ValidatedClaim; className?: string }) {
  return (
    <li className={`flex flex-col gap-1.5 border-b border-stone pb-3 last:border-b-0 ${className}`}>
      <ClaimBody claim={claim} />
    </li>
  );
}

/** "En qué se basa": the published claims behind a story, so its narrative is never unsourced. */
export function StoryEvidence({ story, className = "", collapsible = false }: { story: Story; className?: string; collapsible?: boolean }) {
  const t = useT("shared");
  const claims = claimsForStory(story);
  if (claims.length === 0) return null;
  const list = (
    <>
      <ul className="mt-1.5 flex flex-col gap-2">
        {claims.map((c) => (
          <li key={c.id} className="flex flex-col gap-1">
            <ClaimBody claim={c} textSize="text-caption" />
          </li>
        ))}
      </ul>
    </>
  );
  // On a place page the evidence folds away so photos, 3D and video are not pushed down (field test 12/12/2026).
  if (collapsible)
    return (
      <details className={className}>
        <summary className="min-h-11 cursor-pointer content-center text-caption font-semibold text-ink-muted underline-offset-4 hover:underline">
          {t("claim.basis")}
        </summary>
        {list}
      </details>
    );
  return (
    <div className={className}>
      <p className="text-caption font-semibold text-ink-muted">{t("claim.basis")}</p>
      {list}
    </div>
  );
}
