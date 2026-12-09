"use client";
/**
 * The podcasts of a stop: longer pieces than the narration, usually an interview. A stop can have
 * several; each one is a card with its name, a photo of who speaks (optional), what it is about, and the same player as the
 * narration (transcript on demand, only one player sounding at a time, nothing plays on its own).
 */
import type { StopPodcast } from "@/domain/types";
import { AudioPlayer } from "./AudioPlayer";

export function StopPodcasts({ podcasts }: { podcasts: readonly StopPodcast[] }) {
  if (podcasts.length === 0) return null;
  return (
    <section aria-label="Pódcast" className="flex flex-col gap-2">
      <h3 className="font-display text-lg text-ink">Pódcast</h3>
      <ul className="flex flex-col gap-3">
        {podcasts.map((p) => (
          <li key={p.src} className="flex flex-col gap-2 rounded-2xl border border-stone bg-surface p-3">
            {p.image && (
              // eslint-disable-next-line @next/next/no-img-element -- a still served from /media or any media host
              <img src={p.image.src} alt={p.image.alt} loading="lazy" className="aspect-video w-full rounded-xl bg-surface-muted object-cover" />
            )}
            <h3 className="text-sm font-semibold text-ink">{p.name}</h3>
            {p.description && <p className="text-sm leading-relaxed text-ink">{p.description}</p>}
            <AudioPlayer
              audio={{ src: p.src, durationSeconds: p.durationSeconds, label: "Pódcast", transcript: p.transcript, credit: p.credit }}
              title={p.name}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
