"use client";
/**
 * "Descargado en este dispositivo" when a tour is saved for offline use (D7): a status notice on the
 * place and route pages, a line on their cards. Nothing when it is not downloaded.
 */
import { useT } from "@/components/shell/I18nProvider";
import { useDownloaded } from "@/lib/useDownloaded";
import { IconCheck } from "@/components/shell/icons";

export function DownloadedNote({ tourId, variant = "line" }: { tourId: string; variant?: "line" | "notice" }) {
  const t = useT("shared");
  if (!useDownloaded(tourId)) return null;
  // A span on cards: they are links or buttons, which only take phrasing content.
  const Tag = variant === "notice" ? "p" : "span";
  return (
    <Tag className={variant === "notice" ? "notice notice-ok items-center font-semibold" : "flex items-center gap-1.5 text-caption font-semibold text-ink"}>
      <IconCheck width={18} height={18} className="shrink-0 text-ok" />
      {t("downloaded")}
    </Tag>
  );
}
