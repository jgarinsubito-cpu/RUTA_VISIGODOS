"use client";
/**
 * What the 3D and 360° viewers share (docs/rediseno-visual.md 4.3, D1):
 * - VIEW_FRAME: the viewer's frame, 4:3 on the phone and 16:9 from md. The closed cover uses the
 *   same frame, so opening a viewer does not move the page.
 * - ViewControls: buttons with words under the canvas, never over it (no fixed bar can cover them):
 *   turn, zoom and back to the start, then the viewer's own buttons. Every gesture has a button.
 * - useFullscreen: the canvas and its controls go full screen together; lying down (landscape) the
 *   controls stand in a column beside the canvas, so the picture keeps the height.
 */
import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { useT } from "@/components/shell/I18nProvider";

export const VIEW_FRAME =
  "relative aspect-[4/3] w-full overflow-hidden rounded-card md:aspect-video [:fullscreen_&]:aspect-auto [:fullscreen_&]:min-h-0 [:fullscreen_&]:flex-1 [:fullscreen_&]:rounded-none [[data-pseudo-fullscreen]_&]:aspect-auto [[data-pseudo-fullscreen]_&]:min-h-0 [[data-pseudo-fullscreen]_&]:flex-1 [[data-pseudo-fullscreen]_&]:rounded-none";

/** The element that goes full screen: the frame and its controls. */
export const VIEW_WRAP =
  "flex flex-col gap-2 [&:fullscreen]:gap-3 [&:fullscreen]:bg-ivory [&:fullscreen]:p-3 landscape:[&:fullscreen]:flex-row data-[pseudo-fullscreen]:fixed data-[pseudo-fullscreen]:inset-0 data-[pseudo-fullscreen]:z-50 data-[pseudo-fullscreen]:gap-3 data-[pseudo-fullscreen]:bg-ivory data-[pseudo-fullscreen]:p-3 landscape:data-[pseudo-fullscreen]:flex-row";

const CONTROLS =
  "grid auto-rows-fr grid-cols-2 gap-2 md:flex md:flex-wrap [:fullscreen_&]:shrink-0 landscape:[:fullscreen_&]:flex landscape:[:fullscreen_&]:w-52 landscape:[:fullscreen_&]:flex-col landscape:[:fullscreen_&]:overflow-y-auto [[data-pseudo-fullscreen]_&]:shrink-0 landscape:[[data-pseudo-fullscreen]_&]:flex landscape:[[data-pseudo-fullscreen]_&]:w-52 landscape:[[data-pseudo-fullscreen]_&]:flex-col landscape:[[data-pseudo-fullscreen]_&]:overflow-y-auto";

export const CONTROL = "chip w-full px-2 text-center md:w-auto md:px-4";

/** Where the camera looks in the 360° viewers: degrees, positive lon to the right, fov zooms. */
export interface Look {
  lon: number;
  lat: number;
  fov: number;
}
const clampFov = (fov: number) => Math.min(95, Math.max(40, fov));
/** One press of a button: a twelfth of a turn, or a step of zoom. */
export const turnLook = (l: Look, dir: 1 | -1) => void (l.lon += 30 * dir);
export const zoomLook = (l: Look, dir: 1 | -1) => void (l.fov = clampFov(l.fov - 10 * dir));

export function ViewControls({
  onTurn,
  onZoom,
  onReset,
  className = "",
  children,
}: {
  onTurn: (dir: 1 | -1) => void;
  /** 1 = closer, -1 = farther. */
  onZoom: (dir: 1 | -1) => void;
  onReset: () => void;
  /** Extra layout for one place, such as the column beside the enlarged 3D model. */
  className?: string;
  children?: ReactNode;
}) {
  const t = useT("tour");
  return (
    <div className={`${CONTROLS} ${className}`}>
      <button type="button" className={CONTROL} onClick={() => onTurn(-1)}>
        {t("view.turnLeft")}
      </button>
      <button type="button" className={CONTROL} onClick={() => onTurn(1)}>
        {t("view.turnRight")}
      </button>
      <button type="button" className={CONTROL} onClick={() => onZoom(1)}>
        {t("view.zoomIn")}
      </button>
      <button type="button" className={CONTROL} onClick={() => onZoom(-1)}>
        {t("view.zoomOut")}
      </button>
      <button type="button" className={CONTROL} onClick={onReset}>
        {t("view.reset")}
      </button>
      {children}
    </div>
  );
}

const subscribeFullscreen = (cb: () => void) => {
  document.addEventListener("fullscreenchange", cb);
  return () => document.removeEventListener("fullscreenchange", cb);
};

/**
 * Full screen for `ref` (the VIEW_WRAP element): whether it can, whether it is, and a toggle.
 * The iPhone has no Fullscreen API for page elements (only for video), so there the element fills
 * the window instead (`data-pseudo-fullscreen`: fixed over the page, same layout as real full
 * screen) and the button is offered all the same (field test of 12/12/2026).
 */
export function useFullscreen(ref: RefObject<HTMLElement | null>) {
  const can = useSyncExternalStore(subscribeFullscreen, () => true, () => false);
  const native = useSyncExternalStore(
    subscribeFullscreen,
    () => Boolean(ref.current) && document.fullscreenElement === ref.current,
    () => false,
  );
  const [pseudo, setPseudo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!pseudo || !el) return;
    el.setAttribute("data-pseudo-fullscreen", "");
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // The page behind does not scroll.
    window.dispatchEvent(new Event("resize")); // The viewers size their canvas on resize.
    return () => {
      el.removeAttribute("data-pseudo-fullscreen");
      document.body.style.overflow = overflow;
      window.dispatchEvent(new Event("resize"));
    };
  }, [pseudo, ref]);
  const toggle = useCallback(() => {
    if (!document.fullscreenEnabled) setPseudo((p) => !p);
    else if (document.fullscreenElement) void document.exitFullscreen();
    else void ref.current?.requestFullscreen();
  }, [ref]);
  return { can, on: native || pseudo, toggle };
}

/** "Pantalla completa", pressed while full screen. */
export function FullscreenButton({ fullscreen }: { fullscreen: ReturnType<typeof useFullscreen> }) {
  const t = useT("tour");
  if (!fullscreen.can) return null;
  return (
    <button type="button" className={CONTROL} onClick={fullscreen.toggle} aria-pressed={fullscreen.on}>
      {t("video.fullscreen")}
    </button>
  );
}
