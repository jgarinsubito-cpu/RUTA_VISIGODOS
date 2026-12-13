"use client";
/**
 * Certainty seal of a 3D model: what was excavated, what is restored from it, what is a
 * hypothesis, what is only the footprint of a geophysical survey, and what is a museum piece
 * modelled from photographs. Text and glyph shape carry
 * the meaning, never colour alone.
 */
import type { ModelCertainty } from "@/domain/types";
import { useT } from "@/components/shell/I18nProvider";
import shared from "@/i18n/messages/es/shared";

const CERTAINTIES: ModelCertainty[] = ["excavated", "restored", "hypothesis", "geophysical", "interpretive"];

/** Spanish labels, for the Spanish-only content admin. Visitor screens use CertaintyBadge. */
export const CERTAINTY_LABEL: Record<ModelCertainty, string> = {
  excavated: shared["certainty.excavated"],
  restored: shared["certainty.restored"],
  hypothesis: shared["certainty.hypothesis"],
  geophysical: shared["certainty.geophysical"],
  interpretive: shared["certainty.interpretive"],
};

/** Spanish descriptions, for the content admin. */
export const CERTAINTY_DESCRIPTION: Record<ModelCertainty, string> = {
  excavated: shared["certainty.excavated.description"],
  restored: shared["certainty.restored.description"],
  hypothesis: shared["certainty.hypothesis.description"],
  geophysical: shared["certainty.geophysical.description"],
  interpretive: shared["certainty.interpretive.description"],
};

function Glyph({ certainty }: { certainty: ModelCertainty }) {
  const common = { "aria-hidden": true, viewBox: "0 0 12 12", width: 14, height: 14, focusable: false } as const;
  switch (certainty) {
    case "excavated": // solid square
      return (
        <svg {...common}>
          <rect x="1" y="1" width="10" height="10" rx="1.5" fill="currentColor" />
        </svg>
      );
    case "restored": // half-filled square
      return (
        <svg {...common}>
          <rect x="1" y="1" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth={1.4} />
          <path d="M1.7 10.3V6h8.6v4.3z" fill="currentColor" />
        </svg>
      );
    case "hypothesis": // dashed square
      return (
        <svg {...common}>
          <rect x="1" y="1" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth={1.4} strokeDasharray="2 1.4" />
        </svg>
      );
    case "interpretive": // solid front, dashed back
      return (
        <svg {...common}>
          <rect x="4" y="1" width="7" height="7" rx="1" fill="none" stroke="currentColor" strokeWidth={1.2} strokeDasharray="1.6 1.2" />
          <rect x="1" y="4" width="7" height="7" rx="1" fill="currentColor" />
        </svg>
      );
    default: // dotted footprint
      return (
        <svg {...common}>
          {[2.5, 6, 9.5].flatMap((x) => [2.5, 6, 9.5].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="currentColor" />))}
        </svg>
      );
  }
}

export function CertaintyBadge({ certainty }: { certainty: ModelCertainty }) {
  const t = useT("shared");
  return (
    <span className="inline-flex items-center gap-1.5 rounded-control border border-stone bg-surface px-2 py-0.5 text-2xs font-semibold text-ink">
      <Glyph certainty={certainty} />
      {t(`certainty.${certainty}`)}
    </span>
  );
}

export function CertaintyLegend() {
  const t = useT("shared");
  return (
    <details>
      <summary className="min-h-11 cursor-pointer content-center text-body font-semibold text-ink underline-offset-4 hover:underline">{t("certainty.legend")}</summary>
      <dl className="mt-1 flex flex-col gap-2">
        {CERTAINTIES.map((c) => (
          <div key={c} className="flex flex-col gap-0.5">
            <dt>
              <CertaintyBadge certainty={c} />
            </dt>
            <dd className="text-caption text-ink-muted">{t(`certainty.${c}.description`)}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
