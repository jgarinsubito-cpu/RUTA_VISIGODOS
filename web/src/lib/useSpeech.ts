"use client";
/**
 * Reads text aloud with the browser's speech synthesis: in the page's language, or in the language
 * of the text when it is not the page's (a transcript shown in Spanish). Only on the visitor's
 * request (no automatic audio, PLAN.md). It takes the audio focus (lib/audio-focus.ts), so a
 * recording stops when reading starts and the other way round, and it stops when the component
 * unmounts if it was the one speaking.
 */
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/components/shell/I18nProvider";
import { INTL_TAG } from "@/i18n/locales";
import { claimAudioFocus, onAudioFocusLost } from "./audio-focus";

/** Longest piece handed to the synthesizer at once: some browsers stop long utterances midway. */
const MAX_PIECE_CHARS = 220;

const noSubscribe = () => () => {};

function subscribeVoices(onChange: () => void): () => void {
  if (!("speechSynthesis" in window)) return () => {};
  window.speechSynthesis.addEventListener("voiceschanged", onChange);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", onChange);
}

/** The languages of the installed voices, as one string so the snapshot stays stable between reads. */
function voiceLanguages(): string {
  if (!("speechSynthesis" in window)) return "";
  return window.speechSynthesis
    .getVoices()
    .map((v) => v.lang.replace("_", "-").toLowerCase())
    .join(" ");
}

/** A voice for `tag` ("eu-ES"): exact match first, then any voice of the same language. */
function voiceFor(tag: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  const wanted = tag.toLowerCase();
  const language = wanted.split("-")[0];
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase();
  return voices.find((v) => norm(v) === wanted) ?? voices.find((v) => norm(v).split("-")[0] === language);
}

/** `text` in pieces of at most `max` characters, cut at sentence ends, then at commas or spaces. */
export function speechPieces(text: string, max = MAX_PIECE_CHARS): string[] {
  const sentences = text.replace(/\s+/g, " ").trim().match(/[^.!?…]+[.!?…]*["»”)]*\s*/g) ?? [];
  const pieces: string[] = [];
  let current = "";
  const push = (piece: string) => {
    const trimmed = piece.trim();
    if (trimmed) pieces.push(trimmed);
  };
  for (const sentence of sentences) {
    if ((current + sentence).length <= max) {
      current += sentence;
      continue;
    }
    push(current);
    current = "";
    let rest = sentence;
    while (rest.length > max) {
      const head = rest.slice(0, max);
      const cut = Math.max(head.lastIndexOf(", "), head.lastIndexOf("; "), head.lastIndexOf(" "));
      const at = cut > max / 3 ? cut + 1 : max;
      push(rest.slice(0, at));
      rest = rest.slice(at);
    }
    current = rest;
  }
  push(current);
  return pieces;
}

export function useSpeech() {
  const pageTag = INTL_TAG[useLocale()];
  const owner = useId();
  const supported = useSyncExternalStore(
    noSubscribe,
    () => "speechSynthesis" in window,
    () => false,
  );
  const voices = useSyncExternalStore(subscribeVoices, voiceLanguages, () => "");
  const [speaking, setSpeaking] = useState(false);
  const speakingRef = useRef(false);

  const setState = useCallback((value: boolean) => {
    speakingRef.current = value;
    setSpeaking(value);
  }, []);

  // Another player or reader starting stops this one; leaving stops it if it is the one speaking.
  useEffect(() => {
    if (!supported) return;
    const off = onAudioFocusLost(owner, () => {
      if (speakingRef.current) setState(false);
    });
    return () => {
      off();
      if (speakingRef.current) window.speechSynthesis.cancel();
    };
  }, [supported, owner, setState]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setState(false);
  }, [supported, setState]);

  /** Whether the device has a voice for `tag` (the page's language when absent). */
  const hasVoice = useCallback(
    (tag: string = pageTag) => {
      const language = tag.toLowerCase().split("-")[0];
      return voices.split(" ").some((lang) => lang.split("-")[0] === language);
    },
    [voices, pageTag],
  );

  const speak = useCallback(
    (text: string, tag: string = pageTag) => {
      if (!supported) return;
      const pieces = speechPieces(text);
      if (pieces.length === 0) return;
      claimAudioFocus(owner);
      window.speechSynthesis.cancel();
      const voice = voiceFor(tag);
      pieces.forEach((piece, i) => {
        const utterance = new SpeechSynthesisUtterance(piece);
        utterance.lang = tag;
        if (voice) utterance.voice = voice;
        if (i === pieces.length - 1) utterance.onend = () => setState(false);
        utterance.onerror = (e) => {
          // "interrupted"/"canceled" come from stop() or another reader; anything else ends the reading.
          if (e.error !== "interrupted" && e.error !== "canceled") setState(false);
        };
        window.speechSynthesis.speak(utterance);
      });
      setState(true);
    },
    [supported, pageTag, owner, setState],
  );

  return { supported, speaking, speak, stop, hasVoice };
}
