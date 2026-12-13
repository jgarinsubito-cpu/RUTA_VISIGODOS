"use client";
/**
 * Evidence level badge (D/I/H/T). Each level shows its word (Documentado, Interpretación…) and a
 * distinct glyph shape, so the status never depends on color alone.
 */
import type { EvidenceLevel } from "@/domain/types";
import { useT } from "@/components/shell/I18nProvider";
import common from "@/i18n/messages/es/common";

const LEVELS: EvidenceLevel[] = ["D", "I", "H", "T"];

/** Spanish labels, for the Spanish-only content admin. Visitor screens use EvidenceBadge. */
export const EVIDENCE_LABEL: Record<EvidenceLevel, string> = {
  D: common["evidence.D"],
  I: common["evidence.I"],
  H: common["evidence.H"],
  T: common["evidence.T"],
};

/** Spanish descriptions, for the content admin. */
export const EVIDENCE_DESCRIPTION: Record<EvidenceLevel, string> = {
  D: common["evidence.D.description"],
  I: common["evidence.I.description"],
  H: common["evidence.H.description"],
  T: common["evidence.T.description"],
};

/** Monochrome on purpose: the glyph shape, letter and label carry the level, not colour. */
const TONE: Record<EvidenceLevel, string> = {
  D: "border-stone text-ink",
  I: "border-stone text-ink",
  H: "border-stone text-ink",
  T: "border-stone text-ink",
};

function Glyph({ level }: { level: EvidenceLevel }) {
  const common = { "aria-hidden": true, viewBox: "0 0 12 12", width: 14, height: 14, focusable: false } as const;
  switch (level) {
    case "D": // filled circle with check
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="5.5" fill="currentColor" />
          <path d="M3.4 6.2 5.2 8l3.4-3.8" fill="none" stroke="var(--surface)" strokeWidth={1.5} strokeLinecap="round" />
        </svg>
      );
    case "I": // diamond
      return (
        <svg {...common}>
          <path d="M6 .8 11.2 6 6 11.2.8 6z" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
          <circle cx="6" cy="6" r="1.4" fill="currentColor" />
        </svg>
      );
    case "H": // dashed triangle
      return (
        <svg {...common}>
          <path
            d="M6 1.2 11 10.5H1z"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeDasharray="2 1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default: // double ring (tradition)
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth={1.4} />
          <circle cx="6" cy="6" r="2" fill="none" stroke="currentColor" strokeWidth={1.2} />
        </svg>
      );
  }
}

export function EvidenceBadge({
  level,
  attribution,
  className = "",
}: {
  level: EvidenceLevel;
  /** Shown as visible text for interpretations ("según …"). */
  attribution?: string;
  className?: string;
}) {
  const t = useT("common");
  return (
    <span className={`inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 ${className}`}>
      <span
        className={`inline-flex shrink-0 items-center gap-1 rounded-control border px-2 py-0.5 text-caption font-semibold ${TONE[level]}`}
      >
        <Glyph level={level} />
        <span>
          <span className="sr-only">{t("evidence.label")} </span>
          {t(`evidence.${level}`)}
        </span>
      </span>
      {attribution && <span className="text-caption text-ink-muted">{t("evidence.attribution", { name: attribution })}</span>}
    </span>
  );
}

/** Collapsible legend explaining the four levels. */
export function EvidenceLegend({ className = "" }: { className?: string }) {
  const t = useT("common");
  return (
    <details className={`rounded-card border border-stone px-4 text-caption ${className}`}>
      <summary className="flex min-h-11 cursor-pointer items-center font-medium">{t("evidence.legend")}</summary>
      <dl className="grid gap-2 pb-3">
        {LEVELS.map((lvl) => (
          <div key={lvl} className="flex flex-wrap items-start gap-2">
            <dt>
              <EvidenceBadge level={lvl} />
            </dt>
            <dd className="text-ink-muted">{t(`evidence.${lvl}.description`)}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
