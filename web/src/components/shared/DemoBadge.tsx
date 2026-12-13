"use client";
import { showsDemoContent } from "@/data/content";
import { useT } from "@/components/shell/I18nProvider";

/**
 * Visible marker for demo fixtures (product rule 1). The whole meaning is on screen (a phone has no
 * hover, so it never lives only in `title`); the warn colour is the fill, the words stay in ink.
 */
export function DemoBadge({ className = "" }: { className?: string }) {
  const t = useT("shared");
  return (
    <span
      className={`inline-flex items-center rounded-control bg-warn-soft px-2 py-0.5 text-2xs font-semibold normal-case tracking-normal text-ink ${className}`}
    >
      {t("demo.full")}
    </span>
  );
}

/** The page-wide demo seal: only while the app shows demo content, never with real content. */
export function DemoContentBadge({ className = "" }: { className?: string }) {
  return showsDemoContent() ? <DemoBadge className={className} /> : null;
}

/** Label for non-Visigothic heritage or services (product rule 4). */
export function NonVisigothicBadge({ className = "" }: { className?: string }) {
  const t = useT("shared");
  return (
    <span className={`inline-flex items-center rounded-control border border-stone px-2 py-0.5 text-2xs font-semibold text-ink-muted ${className}`}>
      {t("nonVisigothic")}
    </span>
  );
}
