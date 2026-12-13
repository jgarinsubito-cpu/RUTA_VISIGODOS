"use client";
/**
 * The ordinary videos of a stop: an interview, a piece explained in front of its showcase, footage
 * of the place. Each one is a card with its name, length, description and credit; the video loads
 * only when the visitor opens it, in the browser's own player (controls, subtitles, full screen).
 *
 * The videos are streamed: they are not part of an offline download.
 */
import { useRef, useState } from "react";
import type { ContentLanguage, StopVideo } from "@/domain/types";
import type { T } from "@/i18n/types";
import { useLocale, useT } from "@/components/shell/I18nProvider";
import { ReadAloud } from "./ReadAloud";
import { RecordingLanguage, transcriptLang } from "./RecordingLanguage";

function formatLength(seconds: number, t: T<"tour">): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (minutes === 0) return t("video.length.sec", { seconds: rest });
  return rest ? t("video.length.minSec", { minutes, seconds: rest }) : t("video.length.min", { minutes });
}

function Video({ video, shown }: { video: StopVideo; shown?: ContentLanguage }) {
  const t = useT("tour");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <li className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <h3 className="text-body font-semibold text-ink">{video.name}</h3>
        <span className="text-caption text-ink-muted">{t("plainVideo.meta", { length: formatLength(video.durationSeconds, t) })}</span>
      </div>
      {open ? (
        <div className="flex flex-col gap-2">
          {/* Subtitles served from the content store (another domain) are only shown with CORS. */}
          <video
            src={video.src}
            poster={video.poster}
            crossOrigin="anonymous"
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label={t("plainVideo.label", { name: video.name })}
            onError={() => setFailed(true)}
            className="block aspect-video w-full rounded-card bg-ink"
          >
            {video.captions && <track kind="captions" src={video.captions} srcLang="es" label={t("plainVideo.captionsLabel")} default />}
          </video>
          {failed && <p role="status" className="text-caption text-ink-muted">{t("video.failed")}</p>}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setFailed(false);
              requestAnimationFrame(() => toggle.current?.focus());
            }}
            className="btn btn-secondary self-start"
          >
            {t("video.close")}
          </button>
        </div>
      ) : (
        <div className="grid aspect-video w-full place-items-center rounded-card bg-surface-muted">
          <button ref={toggle} type="button" onClick={() => setOpen(true)} className="btn btn-secondary bg-surface">
            {t("plainVideo.open")}
          </button>
        </div>
      )}
      <p className="text-body leading-relaxed text-ink">{video.description}</p>
      {video.transcript && (
        <>
          <RecordingLanguage shown={shown} />
          <details className="text-body text-ink">
            <summary className="min-h-11 cursor-pointer py-2 font-semibold">{t("plainVideo.transcript")}</summary>
            <div className="flex justify-end">
              <ReadAloud text={video.transcript} lang={transcriptLang(shown, locale) ?? locale} />
            </div>
            <p lang={transcriptLang(shown, locale)} className="whitespace-pre-line leading-relaxed">
              {video.transcript}
            </p>
          </details>
        </>
      )}
      {video.credit && <p className="text-caption text-ink-muted">{video.credit}</p>}
    </li>
  );
}

export function StopVideos({ videos, shown }: { videos: readonly StopVideo[]; shown?: ContentLanguage }) {
  const t = useT("tour");
  if (videos.length === 0) return null;
  return (
    <section aria-label={t("plainVideo.sectionLabel")} className="flex flex-col gap-2">
      <h3 className="font-display text-title text-ink">{t("plainVideo.heading")}</h3>
      <ul className="flex flex-col gap-8">
        {videos.map((v) => (
          <Video key={v.src} video={v} shown={shown} />
        ))}
      </ul>
      <p className="text-caption text-ink-muted">{t("plainVideo.note")}</p>
    </section>
  );
}
