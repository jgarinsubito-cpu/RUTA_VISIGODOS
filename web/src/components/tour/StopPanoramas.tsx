"use client";
/**
 * The 360° panoramas of a stop: still images (equirectangular, 2:1), such as the rendered interior
 * of a reconstruction. Each one has its name, its certainty seal when it is a reconstruction, a
 * description and its credit; the viewer (three.js) and the image load only when the visitor opens
 * it, in the frame the cover already holds. Inside, the visitor looks around by dragging, with the
 * arrow keys, with the buttons under the picture, or by moving the phone (opt-in: iPhone asks for
 * permission).
 *
 * Unlike 360° videos, panoramas are light enough to be part of an offline download.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { StopPanorama } from "@/domain/types";
import { useT } from "@/components/shell/I18nProvider";
import { CertaintyBadge, CertaintyLegend } from "@/components/shared/CertaintyBadge";
import { CONTROL, FullscreenButton, turnLook, useFullscreen, VIEW_FRAME, VIEW_WRAP, ViewControls, zoomLook } from "./ViewerControls";

type OrientationEventCtor = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<"granted" | "denied"> };

const noSubscribe = () => () => {};
/** A phone or tablet that reports its orientation. */
const hasGyro = () => "DeviceOrientationEvent" in window && window.matchMedia("(pointer: coarse)").matches;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** The viewer itself: a sphere textured with the image, seen from inside. */
function Viewer({ panorama, onClose }: { panorama: StopPanorama; onClose: () => void }) {
  const t = useT("tour");
  const box = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const fullscreen = useFullscreen(wrap);
  const look = useRef({ lon: panorama.startYaw ?? 0, lat: 0, fov: 75 });
  /** Asks for one new frame. A still image is drawn only when the view changes: no loop, the phone rests. */
  const redraw = useRef(() => {});
  const gyro = useRef<{ alpha0: number; lon0: number } | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [gyroOn, setGyroOn] = useState(false);
  const gyroAvailable = useSyncExternalStore(noSubscribe, hasGyro, () => false);
  const src = panorama.src;

  // "Ver en 360°" goes away when the viewer opens: keyboard focus moves into the viewer, not to the page.
  useEffect(() => {
    box.current?.focus();
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let disposed = false;
    let frame = 0;
    let cleanup = () => {};

    void import("three")
      .then(async (THREE) => {
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin("anonymous");
        const texture = await loader.loadAsync(src);
        if (disposed) return texture.dispose();
        texture.colorSpace = THREE.SRGBColorSpace;

        const newRenderer = () => {
          try {
            return new THREE.WebGLRenderer({ antialias: false });
          } catch (error) {
            texture.dispose(); // no WebGL: nothing else was created
            throw error;
          }
        };
        const renderer = newRenderer();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        el.prepend(renderer.domElement);
        renderer.domElement.setAttribute("aria-hidden", "true");
        renderer.domElement.className = "block h-full w-full touch-none";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(look.current.fov, 1, 1, 1100);
        const geometry = new THREE.SphereGeometry(500, 64, 40);
        geometry.scale(-1, 1, 1); // seen from inside
        const material = new THREE.MeshBasicMaterial({ map: texture });
        scene.add(new THREE.Mesh(geometry, material));
        const target = new THREE.Vector3();

        const draw = () => {
          frame = 0;
          const { lon, lat, fov } = look.current;
          if (camera.fov !== fov) {
            camera.fov = fov;
            camera.updateProjectionMatrix();
          }
          // lon 0 = centre of the image, positive to the right; lat positive = up.
          const phi = THREE.MathUtils.degToRad(lat);
          const theta = THREE.MathUtils.degToRad(lon);
          target.set(-Math.cos(phi) * Math.cos(theta), Math.sin(phi), -Math.cos(phi) * Math.sin(theta));
          camera.lookAt(target);
          renderer.render(scene, camera);
        };
        redraw.current = () => {
          if (!frame) frame = requestAnimationFrame(draw);
        };

        const resize = () => {
          const { clientWidth: w, clientHeight: h } = el;
          renderer.setSize(w, h, false);
          camera.aspect = w / Math.max(1, h);
          camera.updateProjectionMatrix();
          redraw.current();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(el);
        resize();
        setStatus("ready");

        cleanup = () => {
          redraw.current = () => {};
          cancelAnimationFrame(frame);
          observer.disconnect();
          texture.dispose();
          material.dispose();
          geometry.dispose();
          renderer.dispose();
          // Give the WebGL context back now: browsers keep only a few, and each opening makes one.
          renderer.forceContextLoss();
          renderer.domElement.remove();
        };
      })
      .catch(() => !disposed && setStatus("failed"));

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src]);

  // Drag to look around (mouse, finger or pen); two fingers or the wheel to zoom.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const pointers = new Map<number, { x: number; y: number }>();
    let drag: { x: number; y: number; lon: number; lat: number } | null = null;
    let pinch: { distance: number; fov: number } | null = null;
    const spread = () => {
      const [a, b] = [...pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      el.setPointerCapture(e.pointerId);
      if (pointers.size === 2) {
        drag = null;
        pinch = { distance: spread(), fov: look.current.fov };
      } else {
        drag = { x: e.clientX, y: e.clientY, lon: look.current.lon, lat: look.current.lat };
      }
    };
    const move = (e: PointerEvent) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pointers.size === 2) {
        look.current.fov = clamp((pinch.fov * pinch.distance) / Math.max(1, spread()), 40, 95);
        redraw.current();
        return;
      }
      if (!drag) return;
      const k = look.current.fov / el.clientHeight;
      look.current.lon = drag.lon - (e.clientX - drag.x) * k;
      look.current.lat = clamp(drag.lat + (e.clientY - drag.y) * k, -85, 85);
      if (gyro.current) gyro.current.lon0 = look.current.lon;
      redraw.current();
    };
    const up = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      drag = null;
      pinch = null;
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      look.current.fov = clamp(look.current.fov + e.deltaY * 0.05, 40, 95);
      redraw.current();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
    };
  }, []);

  // Moving the phone: turning it turns the view; tilting it looks up and down.
  useEffect(() => {
    if (!gyroOn) return;
    // With the image's bearing known (centreBearing), the first compass reading lines the view up
    // with the real place; from then on the view follows the phone's turns as before. iOS gives the
    // heading as webkitCompassHeading; Android in the alpha of deviceorientationabsolute.
    const bearing = panorama.centreBearing;
    let aligned = bearing === undefined;
    let lastAlpha: number | null = null;
    const align = (heading: number) => {
      if (aligned || bearing === undefined || lastAlpha === null || !Number.isFinite(heading)) return;
      aligned = true;
      gyro.current = { alpha0: lastAlpha, lon0: heading - bearing };
    };
    const onAbsolute = (e: DeviceOrientationEvent) => {
      if (e.absolute && e.alpha !== null) align(360 - e.alpha);
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.alpha === null || e.beta === null) return;
      lastAlpha = e.alpha;
      const compass = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof compass === "number") align(compass);
      else if (e.absolute) align(360 - e.alpha);
      gyro.current ??= { alpha0: e.alpha, lon0: look.current.lon };
      let turn = gyro.current.alpha0 - e.alpha;
      if (turn > 180) turn -= 360;
      if (turn < -180) turn += 360;
      look.current.lon = gyro.current.lon0 + turn;
      look.current.lat = clamp(e.beta - 90, -85, 85);
      redraw.current();
    };
    window.addEventListener("deviceorientation", onOrient);
    window.addEventListener("deviceorientationabsolute", onAbsolute as EventListener);
    return () => {
      window.removeEventListener("deviceorientation", onOrient);
      window.removeEventListener("deviceorientationabsolute", onAbsolute as EventListener);
      gyro.current = null;
    };
  }, [gyroOn, panorama.centreBearing]);

  async function toggleGyro() {
    if (gyroOn) return setGyroOn(false);
    const Ctor = DeviceOrientationEvent as OrientationEventCtor;
    try {
      if (Ctor.requestPermission && (await Ctor.requestPermission()) !== "granted") return;
      setGyroOn(true);
    } catch {
      setGyroOn(false);
    }
  }

  function onKey(e: React.KeyboardEvent) {
    const step = e.shiftKey ? 30 : 10;
    const l = look.current;
    if (e.key === "ArrowLeft") l.lon -= step;
    else if (e.key === "ArrowRight") l.lon += step;
    else if (e.key === "ArrowUp") l.lat = clamp(l.lat + step, -85, 85);
    else if (e.key === "ArrowDown") l.lat = clamp(l.lat - step, -85, 85);
    else if (e.key === "+" || e.key === "=") l.fov = clamp(l.fov - 5, 40, 95);
    else if (e.key === "-") l.fov = clamp(l.fov + 5, 40, 95);
    else if (e.key === "Escape" && !document.fullscreenElement) onClose();
    else return;
    e.preventDefault();
    redraw.current();
  }

  /** A button press: change the view, keep moving the phone in step, draw once. */
  function act(change: () => void) {
    const lon = look.current.lon;
    change();
    if (gyro.current) gyro.current.lon0 += look.current.lon - lon;
    redraw.current();
  }

  return (
    <div className="flex flex-col gap-2">
      <div ref={wrap} className={VIEW_WRAP}>
      <div
        ref={box}
        tabIndex={0}
        role="application"
        aria-roledescription={t("video.roledescription")}
        aria-label={t("panorama.label", { name: panorama.name })}
        onKeyDown={onKey}
        className={`${VIEW_FRAME} cursor-grab bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:cursor-grabbing`}
      >
        {status !== "ready" && (
          <p role="status" className="absolute inset-0 grid place-items-center p-4 text-center text-caption text-surface">
            {status === "loading" ? t("panorama.loading") : t("panorama.failed")}
          </p>
        )}
      </div>
      <ViewControls
        onTurn={(dir) => act(() => turnLook(look.current, dir))}
        onZoom={(dir) => act(() => zoomLook(look.current, dir))}
        onReset={() => act(() => (look.current = { lon: panorama.startYaw ?? 0, lat: 0, fov: 75 }))}
      >
        {gyroAvailable && (
          <button type="button" onClick={toggleGyro} className={CONTROL} aria-pressed={gyroOn}>
            {gyroOn ? t("video.gyroOff") : t("video.gyroOn")}
          </button>
        )}
        <FullscreenButton fullscreen={fullscreen} />
      </ViewControls>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="btn btn-secondary self-start"
      >
        {t("panorama.close")}
      </button>
    </div>
  );
}

function Panorama({ panorama }: { panorama: StopPanorama }) {
  const t = useT("tour");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <li className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {panorama.certainty && <CertaintyBadge certainty={panorama.certainty} />}
        <h3 className="text-body font-semibold text-ink">{panorama.name}</h3>
        <span className="text-caption text-ink-muted">{t("panorama.badge")}</span>
      </div>
      {open ? (
        <Viewer
          panorama={panorama}
          onClose={() => {
            setOpen(false);
            requestAnimationFrame(() => toggle.current?.focus());
          }}
        />
      ) : (
        <div className={`${VIEW_FRAME} grid place-items-center bg-surface-muted`}>
          <button ref={toggle} type="button" onClick={() => setOpen(true)} className="btn btn-secondary bg-surface">
            {t("video.open")}
          </button>
        </div>
      )}
      <p className="text-body leading-relaxed text-ink">{panorama.description}</p>
      {panorama.source && <p className="text-caption text-ink-muted">{t("models.source", { source: panorama.source })}</p>}
      {panorama.credit && <p className="text-caption text-ink-muted">{panorama.credit}</p>}
    </li>
  );
}

export function StopPanoramas({ panoramas }: { panoramas: readonly StopPanorama[] }) {
  const t = useT("tour");
  if (panoramas.length === 0) return null;
  return (
    <section aria-label={t("panorama.heading")} className="flex flex-col gap-2">
      <h3 className="font-display text-title text-ink">{t("panorama.heading")}</h3>
      <ul className="flex flex-col gap-8">
        {panoramas.map((p) => (
          <Panorama key={p.src} panorama={p} />
        ))}
      </ul>
      {panoramas.some((p) => p.certainty) && <CertaintyLegend />}
    </section>
  );
}
