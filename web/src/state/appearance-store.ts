/**
 * The appearance kept on this device (state/appearance.ts) as a live value for the utility sheet:
 * read it with useAppearance, change it with setAppearance, which saves and applies it at once.
 * Kept apart from state/appearance.ts so the root layout (a server component) can inline the head
 * script without importing React hooks.
 */
import { useSyncExternalStore } from "react";
import {
  APPEARANCE_KEY,
  DEFAULT_APPEARANCE,
  DISPLAY_KEY,
  THEME_COLOR,
  applyAppearance,
  parseAppearance,
  type Appearance,
} from "./appearance";

const listeners = new Set<() => void>();
let current: Appearance | null = null;

function snapshot(): Appearance {
  if (current === null) {
    try {
      current = parseAppearance(JSON.parse(window.localStorage.getItem(APPEARANCE_KEY) ?? "null"));
    } catch {
      current = DEFAULT_APPEARANCE;
    }
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAppearance(): Appearance {
  return useSyncExternalStore(subscribe, snapshot, () => DEFAULT_APPEARANCE);
}

/**
 * Puts the saved appearance and display answers back on <html> once the app has mounted. The head
 * script set them before the first paint and a normal hydration keeps them; but if React ever
 * rebuilds <html> in the browser (it does after a failed hydration) it drops those attributes, and
 * the page fell back to the system's colour mode and the normal text size until the next change.
 */
export function restoreAppearance() {
  applyAppearance(APPEARANCE_KEY, DISPLAY_KEY, THEME_COLOR);
}

export function setAppearance(patch: Partial<Appearance>) {
  const next = parseAppearance({ ...snapshot(), ...patch });
  try {
    window.localStorage.setItem(APPEARANCE_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: the choice still applies for this visit.
  }
  current = next;
  applyAppearance(APPEARANCE_KEY, DISPLAY_KEY, THEME_COLOR, next);
  listeners.forEach((l) => l());
}
