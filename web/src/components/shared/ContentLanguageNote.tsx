"use client";
/**
 * Says when catalog content is not in the visitor's language: "Sin traducir" when the Spanish
 * original is shown, or a machine-translation note. Nothing on Spanish pages or for records with a
 * reviewed translation. Text and an icon, never colour alone.
 */
import type { ContentLanguage } from "@/domain/types";
import { useT } from "@/components/shell/I18nProvider";
import { contentLang } from "@/domain/content-i18n";

type Shown = { shown?: ContentLanguage } | null | undefined;

export { contentLang };

export function ContentLanguageNote({ records, compact = false, className = "" }: { records: Shown[]; compact?: boolean; className?: string }) {
  const t = useT("common");
  const untranslated = records.some((r) => r?.shown?.fallback);
  const machine = !untranslated && records.some((r) => r?.shown?.machine);
  if (!untranslated && !machine) return null;
  const text = untranslated ? t(compact ? "content.untranslatedShort" : "content.untranslated") : t("content.machine");
  return (
    <p className={`inline-flex items-start gap-1.5 text-caption text-ink-muted ${className}`}>
      <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden focusable="false" className="mt-0.5 shrink-0">
        <path d="M2 3h7M5.5 1.5V3M3.5 3c.6 2.4 2.3 4.3 4.5 5.3M7.5 3c-.5 2.6-2.4 4.9-5 6" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
        <path d="M8.5 14.5 11 8.5l2.5 6M9.3 12.6h3.4" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{text}</span>
    </p>
  );
}
