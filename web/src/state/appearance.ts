/**
 * Appearance on this device: colour mode (as the system, light or dark) and high contrast. Both
 * only change which existing tokens are used (globals.css); no colour is added. The choice stays in
 * this browser ("en este dispositivo"), like the display answers kept by state/account.
 *
 * `applyAppearance` is the single source for putting it on <html>: the root layout inlines it as a
 * script in <head>, so the saved theme, contrast and display answers are there before the first
 * paint (no flash), and the menu calls it again with the new choice after every change
 * (state/appearance-store.ts). No React here: the root layout is a server component.
 */
export type ColorMode = "system" | "light" | "dark";

export interface Appearance {
  colorMode: ColorMode;
  highContrast: boolean;
}

export const APPEARANCE_KEY = "ruta-visigoda:appearance";
/** Display answers (text size, less motion) are owned by state/account; read here only to apply them before paint. */
export const DISPLAY_KEY = "ruta-visigoda:display";

/** "Texto más grande" in two steps over the normal size (globals.css, html[data-text-size]). */
export type TextSize = "normal" | "large" | "larger";

/** The text size in saved display answers; older answers only said whether text was larger. */
export function parseTextSize(raw: unknown): TextSize {
  const value = raw !== null && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  if (value.textSize === "large" || value.textSize === "larger" || value.textSize === "normal") return value.textSize;
  return value.largerText === true ? "large" : "normal";
}
/** Browser chrome colour per mode. Metadata cannot read CSS variables, so these mirror --ivory. */
export const THEME_COLOR = { light: "#f3f2ee", dark: "#0a0a0a" } as const;

export const DEFAULT_APPEARANCE: Appearance = { colorMode: "system", highContrast: false };

export function parseAppearance(raw: unknown): Appearance {
  const value = raw !== null && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const mode = value.colorMode;
  return {
    colorMode: mode === "light" || mode === "dark" ? mode : "system",
    highContrast: value.highContrast === true,
  };
}

/**
 * Sets (or clears) data-theme and data-contrast on <html> and the browser chrome colour, from
 * `chosen` or, on page load, from storage; on page load it also applies the saved display answers
 * (data-text-size, data-motion), which state/account keeps managing afterwards.
 * Self-contained on purpose: it is serialised into the inline script, so it may use only its
 * arguments and browser globals.
 */
export function applyAppearance(
  appearanceKey: string,
  displayKey: string,
  colors: { light: string; dark: string },
  chosen?: Appearance,
) {
  try {
    const root = document.documentElement;
    const read = (key: string) => {
      try {
        const value = JSON.parse(localStorage.getItem(key) || "null");
        return value !== null && typeof value === "object" ? value : {};
      } catch {
        return {};
      }
    };
    const a = chosen || read(appearanceKey);
    const mode: "light" | "dark" | null = a.colorMode === "light" || a.colorMode === "dark" ? a.colorMode : null;
    if (mode) root.setAttribute("data-theme", mode);
    else root.removeAttribute("data-theme");
    if (a.highContrast === true) root.setAttribute("data-contrast", "more");
    else root.removeAttribute("data-contrast");
    if (!chosen) {
      // The same reading as parseTextSize, which cannot be called from here.
      const d = read(displayKey);
      const size = d.textSize === "large" || d.textSize === "larger" || d.textSize === "normal" ? d.textSize : d.largerText === true ? "large" : "normal";
      if (size !== "normal") root.setAttribute("data-text-size", size);
      if (d.reduceMotion === true) root.setAttribute("data-motion", "reduce");
    }
    // Each theme-color meta follows the forced mode, or its own media query when following the system.
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      const dark = (meta.getAttribute("media") || "").indexOf("dark") >= 0;
      meta.setAttribute("content", mode ? colors[mode] : dark ? colors.dark : colors.light);
    });
  } catch {
    // Storage blocked or no DOM: the page keeps following the system.
  }
}

/** The inline <head> script (root layout). */
export const APPEARANCE_SCRIPT = `(${applyAppearance.toString()})(${JSON.stringify(APPEARANCE_KEY)},${JSON.stringify(DISPLAY_KEY)},${JSON.stringify(THEME_COLOR)})`;
