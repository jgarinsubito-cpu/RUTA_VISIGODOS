"use client";
/**
 * The ordinary videos of a stop: an interview, a piece explained in front of its showcase, footage
 * of the place. Each one is a card with its name, length, description and credit; the video loads
 * only when the visitor opens it, in the browser's own player (controls, subtitles, full screen).
 *
 * The videos are streamed: they are not part of an offline download.
 */
import { useRef, useState } from "react";
import type { StopVideo } from "@/domain/types";

function formatLength(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m} min${s ? ` ${s} s` : ""}` : `${s} s`;
}

function Video({ video }: { video: StopVideo }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <li className="flex flex-col gap-2 rounded-2xl border border-stone bg-surface p-3">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <h3 className="text-sm font-semibold text-ink">{video.name}</h3>
        <span className="text-xs text-ink-muted">Vídeo · {formatLength(video.durationSeconds)}</span>
      </div>
      {open ? (
        <div className="flex flex-col gap-2">
          <video
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label={`Vídeo: ${video.name}`}
            onError={() => setFailed(true)}
            className="block aspect-video w-full rounded-xl bg-black"
          >
            {video.captions && <track kind="captions" src={video.captions} srcLang="es" label="Español" default />}
          </video>
          {failed && <p role="status" className="text-xs text-ink-muted">No se pudo cargar el vídeo. Comprueba la conexión.</p>}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setFailed(false);
              requestAnimationFrame(() => toggle.current?.focus());
            }}
            className="inline-flex min-h-11 items-center self-start rounded-full border border-stone px-4 text-sm font-semibold text-ink hover:bg-surface-muted"
          >
            Cerrar el vídeo
          </button>
        </div>
      ) : (
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-11 items-center self-start rounded-full border border-stone px-4 text-sm font-semibold text-ink hover:bg-surface-muted"
        >
          Ver el vídeo
        </button>
      )}
      <p className="text-sm leading-relaxed text-ink">{video.description}</p>
      {video.transcript && (
        <details className="text-sm text-ink">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold">Leer la transcripción</summary>
          <p className="whitespace-pre-line leading-relaxed">{video.transcript}</p>
        </details>
      )}
      {video.credit && <p className="text-xs text-ink-muted">{video.credit}</p>}
    </li>
  );
}

export function StopVideos({ videos }: { videos: readonly StopVideo[] }) {
  if (videos.length === 0) return null;
  return (
    <section aria-label="Vídeos" className="flex flex-col gap-2">
      <h3 className="font-display text-lg text-ink">En vídeo</h3>
      <ul className="flex flex-col gap-3">
        {videos.map((v) => (
          <Video key={v.src} video={v} />
        ))}
      </ul>
      <p className="text-xs text-ink-muted">Los vídeos necesitan conexión: no se guardan al descargar el recorrido.</p>
    </section>
  );
}
