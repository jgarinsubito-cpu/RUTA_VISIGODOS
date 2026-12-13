"use client";
/**
 * Recorded narration of a stop: play/pause, a seek bar, back 10 s, elapsed/total time and the full
 * transcript on demand. Never plays on its own (PLAN.md: no automatic audio); only one player plays
 * at a time. The file loads only when asked (preload="none"), which matters on rural connections.
 */
import { useEffect, useId, useRef, useState } from "react";
import type { ContentLanguage, StopAudio } from "@/domain/types";
import { IconPause, IconPlay } from "@/components/shell/icons";
import { useLocale, useT } from "@/components/shell/I18nProvider";
import { claimAudioFocus, onAudioFocusLost } from "@/lib/audio-focus";
import { ReadAloud } from "./ReadAloud";
import { RecordingLanguage, transcriptLang } from "./RecordingLanguage";


function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** `shown`: the language the stop's text is shown in, so the transcript says whether it is translated. */
export function AudioPlayer({ audio, title, shown }: { audio: StopAudio; title: string; shown?: ContentLanguage }) {
  const t = useT("tour");
  const locale = useLocale();
  const ref = useRef<HTMLAudioElement>(null);
  const id = useId();
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(audio.durationSeconds);
  const [failed, setFailed] = useState(false);

  // Another player starting pauses this one; leaving the stop stops it.
  useEffect(() => {
    const el = ref.current;
    const off = onAudioFocusLost(id, () => el?.pause());
    return () => {
      off();
      el?.pause();
    };
  }, [id]);

  async function toggle() {
    const el = ref.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    claimAudioFocus(id);
    try {
      setFailed(false);
      await el.play();
    } catch {
      setFailed(true);
    }
  }

  function seek(to: number) {
    const el = ref.current;
    if (!el) return;
    el.currentTime = Math.min(Math.max(0, to), duration || to);
    setTime(el.currentTime);
  }

  return (
    <div className="flex flex-col gap-3 rounded-card bg-surface-muted p-3">
      <audio
        ref={ref}
        src={audio.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={t(playing ? "audio.pause" : "audio.play", { label: audio.label, title })}
          className="btn-primary grid size-14 shrink-0 place-items-center rounded-full"
        >
          {playing ? <IconPause width={24} /> : <IconPlay width={24} />}
        </button>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="flex items-baseline justify-between gap-2 text-caption text-ink-muted">
            <span className="truncate font-semibold text-ink">{audio.label}</span>
            <span className="shrink-0 tabular-nums" aria-hidden="true">
              {clock(time)} / {clock(duration)}
            </span>
          </p>
          <input
            type="range"
            min={0}
            max={Math.max(1, Math.round(duration))}
            step={1}
            value={Math.round(time)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label={t("audio.position", { label: audio.label })}
            aria-valuetext={t("audio.valuetext", { time: clock(time), duration: clock(duration) })}
            className="seek h-11 w-full cursor-pointer accent-primary"
          />
        </div>
        <button
          type="button"
          onClick={() => seek(time - 10)}
          className="chip shrink-0 px-3 font-semibold"
          aria-label={t("audio.back10")}
        >
          {t("audio.back10Short")}
        </button>
      </div>
      {failed && (
        <p role="status" className="text-caption text-ink-muted">
          {t("audio.failed")}
        </p>
      )}
      <RecordingLanguage shown={shown} />
      <details className="group">
        <summary className="min-h-target cursor-pointer content-center text-body font-semibold text-ink underline underline-offset-4">
          {t("audio.transcript")}
        </summary>
        <div lang={transcriptLang(shown, locale)} className="mt-1 flex flex-col gap-2 text-body leading-relaxed text-ink">
          <div className="flex justify-end">
            <ReadAloud text={audio.transcript} lang={transcriptLang(shown, locale) ?? locale} />
          </div>
          {audio.transcript.split(/\n+/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {audio.credit && <p className="text-caption text-ink-muted">{audio.credit}</p>}
        </div>
      </details>
    </div>
  );
}
