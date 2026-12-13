"use client";
/**
 * The podcasts of a stop: longer pieces than the narration, usually an interview. A stop can have
 * several; each one shows its name and length, a photo of who speaks (optional), what it is about,
 * and the same player as the narration (transcript on demand, only one player sounding at a time,
 * nothing plays on its own). Laid out like the stop's videos (StopVideos.tsx). They are part of an
 * offline download (lib/offline.ts).
 */
import type { ContentLanguage, StopPodcast } from "@/domain/types";
import type { T } from "@/i18n/types";
import { useT } from "@/components/shell/I18nProvider";
import { AudioPlayer } from "./AudioPlayer";

function formatLength(seconds: number, t: T<"tour">): string {
  const m = Math.round(seconds / 60);
  return m > 0 ? t("video.length.min", { minutes: m }) : t("video.length.sec", { seconds });
}

export function StopPodcasts({ podcasts, shown }: { podcasts: readonly StopPodcast[]; shown?: ContentLanguage }) {
  const t = useT("tour");
  if (podcasts.length === 0) return null;
  return (
    <section aria-label={t("podcast.label")} className="flex flex-col gap-2">
      <h3 className="font-display text-title text-ink">{t("podcast.label")}</h3>
      <ul className="flex flex-col gap-8">
        {podcasts.map((p) => (
          <li key={p.src} className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h4 className="text-body font-semibold text-ink">{p.name}</h4>
              <span className="text-caption text-ink-muted">{t("podcast.meta", { length: formatLength(p.durationSeconds, t) })}</span>
            </div>
            {p.image && (
              // eslint-disable-next-line @next/next/no-img-element -- a still served from /media or the content store
              <img src={p.image.src} alt={p.image.alt} loading="lazy" className="aspect-video w-full rounded-card bg-surface-muted object-cover" />
            )}
            {p.description && <p className="text-body leading-relaxed text-ink">{p.description}</p>}
            <AudioPlayer
              audio={{ src: p.src, durationSeconds: p.durationSeconds, label: t("podcast.label"), transcript: p.transcript, credit: p.credit }}
              title={p.name}
              shown={shown}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
