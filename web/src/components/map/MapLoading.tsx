"use client";
import { useT } from "@/components/shell/I18nProvider";

/** Placeholder shown while the client-only map bundle loads. */
export function MapLoading({ className = "" }: { className?: string }) {
  const t = useT("map");
  return (
    <div
      role="status"
      className={`grid min-h-40 place-items-center rounded-card border border-stone bg-surface-muted text-caption text-ink-muted ${className}`}
    >
      {t("loading")}
    </div>
  );
}
