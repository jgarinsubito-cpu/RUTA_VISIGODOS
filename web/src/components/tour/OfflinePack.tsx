"use client";
/**
 * "Usar sin conexión" for a guided tour: download its pages, audio and images to this device,
 * with progress, size and date; update when the published content changed; retry; remove.
 */
import { useEffect, useState, useSyncExternalStore } from "react";
import type { TourStop } from "@/domain/tour";
import { catalogVersion } from "@/data/content";
import { downloadTour, formatBytes, getPack, offlineSupported, removePack, tourFiles, type PackProgress, type PackRecord } from "@/lib/offline";
import { useOnline } from "@/lib/useOnline";
import { refreshDownloads } from "@/lib/useDownloaded";
import { IconCheck } from "@/components/shell/icons";
import { useLocale, useT } from "@/components/shell/I18nProvider";
import { INTL_TAG, type Locale } from "@/i18n/locales";

export { useOnline };

const noSubscribe = () => () => {};

function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(INTL_TAG[locale], { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

export function OfflinePack({
  tourId,
  title,
  href,
  pages,
  stops,
  extra = [],
}: {
  tourId: string;
  title: string;
  href: string;
  pages: readonly string[];
  stops: readonly TourStop[];
  /** Other files the tour shows (the illustrated map). */
  extra?: readonly string[];
}) {
  const t = useT("tour");
  const locale = useLocale();
  const supported = useSyncExternalStore(noSubscribe, offlineSupported, () => false);
  const online = useOnline();
  const [pack, setPack] = useState<PackRecord | null>(null);
  const [progress, setProgress] = useState<PackProgress | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!supported) return;
    let live = true;
    void getPack(tourId).then((p) => live && setPack(p));
    return () => {
      live = false;
    };
  }, [supported, tourId]);

  if (!supported) return null;
  const audioCount = stops.filter((s) => s.stop?.audio).length;
  const modelCount = stops.reduce((n, s) => n + (s.stop?.models?.length ?? 0), 0);
  const outdated = pack !== null && pack.catalogVersion !== catalogVersion();

  async function download() {
    setBusy(true);
    setMessage(null);
    const record = await downloadTour({ tourId, title, href, catalogVersion: catalogVersion() }, tourFiles(href, pages, stops, extra), setProgress);
    setBusy(false);
    setProgress(null);
    refreshDownloads();
    if (record.urls.length && (await getPack(tourId))) {
      setPack(record);
      setMessage(t("offline.ready"));
    } else {
      setMessage(t("offline.failed"));
    }
  }

  async function remove() {
    await removePack(tourId);
    refreshDownloads();
    setPack(null);
    setMessage(t("offline.removed"));
  }

  const pct = progress && progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <section aria-labelledby={`${tourId}-offline`} className="flex flex-col gap-3 rounded-card bg-surface-muted p-4">
      <h2 id={`${tourId}-offline`} className="text-body font-semibold text-ink">
        {t("offline.title")}
      </h2>
      {pack && !busy ? (
        <>
          <p className="flex items-start gap-2 text-body text-ink">
            <IconCheck width={18} className="mt-0.5 shrink-0 text-ok" />
            <span>
              {t("offline.saved", { date: formatDate(pack.savedAt, locale), size: formatBytes(pack.bytes) })}
              {outdated && <span className="block text-ink-muted">{t("offline.outdated")}</span>}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {outdated && online && (
              <button type="button" onClick={download} className="btn btn-primary">
                {t("offline.update")}
              </button>
            )}
            <button type="button" onClick={remove} className="btn btn-danger">
              {t("offline.remove")}
            </button>
          </div>
        </>
      ) : busy && progress ? (
        <div className="flex flex-col gap-2" aria-live="polite">
          <p className="text-body text-ink">
            {t("offline.progress", { done: progress.done, total: progress.total, size: formatBytes(progress.bytes) })}
          </p>
          <div role="progressbar" aria-label={t("offline.progressLabel")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-2 overflow-hidden rounded-full bg-stone">
            <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-caption text-ink-muted">{t("offline.keepOpen")}</p>
        </div>
      ) : (
        <>
          <p className="text-caption text-ink-muted">
            {t(
              audioCount > 0
                ? modelCount > 0
                  ? "offline.intro.audioModels"
                  : "offline.intro.audio"
                : modelCount > 0
                  ? "offline.intro.models"
                  : "offline.intro",
              { audio: audioCount, models: modelCount },
            )}
          </p>
          <button
            type="button"
            onClick={download}
            disabled={!online || busy}
            className="btn btn-secondary bg-surface self-start"
          >
            {t("offline.download")}
          </button>
          {!online && <p className="text-caption text-ink-muted">{t("offline.noConnection")}</p>}
        </>
      )}
      {message && (
        <p role="status" className="text-caption text-ink-muted">
          {message}
        </p>
      )}
      <p className="text-caption text-ink-muted">{t("offline.limits")}</p>
    </section>
  );
}
