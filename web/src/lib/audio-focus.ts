/**
 * Only one thing sounds at a time: a recording or text read aloud by the browser. Whatever starts
 * claims the focus; everything else that is sounding stops.
 */
const AUDIO_FOCUS_EVENT = "ruta:audio-play";

/** Tell every other player and reader to stop: `owner` is about to sound. */
export function claimAudioFocus(owner: string): void {
  window.dispatchEvent(new CustomEvent(AUDIO_FOCUS_EVENT, { detail: owner }));
}

/** Call `onLost` whenever another owner claims the focus. Returns the unsubscribe function. */
export function onAudioFocusLost(owner: string, onLost: () => void): () => void {
  const listener = (e: Event) => {
    if ((e as CustomEvent<string>).detail !== owner) onLost();
  };
  window.addEventListener(AUDIO_FOCUS_EVENT, listener);
  return () => window.removeEventListener(AUDIO_FOCUS_EVENT, listener);
}
