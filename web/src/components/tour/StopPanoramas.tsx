"use client";
/**
 * The 360° panoramas of a stop: still images (equirectangular, 2:1), such as the rendered interior
 * of a reconstruction. Each one is a card with its name, its certainty seal when it is a
 * reconstruction, a description and its credit; the viewer (three.js) and the image load only when
 * the visitor opens it. Inside, the visitor looks around by dragging, with the arrow keys, or by
 * moving the phone (opt-in: iPhone asks for permission).
 *
 * Unlike 360° videos, panoramas are light enough to be part of an offline download.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { StopPanorama } from "@/domain/types";
import { CertaintyBadge, CertaintyLegend } from "@/components/shared/CertaintyBadge";

type OrientationEventCtor = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<"granted" | "denied"> };

const noSubscribe = () => () => {};
/** A phone or tablet that reports its orientation. */
const hasGyro = () => "DeviceOrientationEvent" in window && window.matchMedia("(pointer: coarse)").matches;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** The viewer itself: a sphere textured with the image, seen from inside. */
function Viewer({ panorama, onClose }: { panorama: StopPanorama; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const look = useRef({ lon: panorama.startYaw ?? 0, lat: 0, fov: 75 });
  const gyro = useRef<{ alpha0: number; lon0: number } | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [gyroOn, setGyroOn] = useState(false);
  const gyroAvailable = useSyncExternalStore(noSubscribe, hasGyro, () => false);
  const canFullscreen = useSyncExternalStore(noSubscribe, () => Boolean(document.fullscreenEnabled), () => false);
  const src = panorama.src;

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

        const renderer = new THREE.WebGLRenderer({ antialias: false });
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

        const resize = () => {
          const { clientWidth: w, clientHeight: h } = el;
          renderer.setSize(w, h, false);
          camera.aspect = w / Math.max(1, h);
          camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(el);
        resize();

        const render = () => {
          frame = requestAnimationFrame(render);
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
        render();
        setStatus("ready");

        cleanup = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          texture.dispose();
          material.dispose();
          geometry.dispose();
          renderer.dispose();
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
        return;
      }
      if (!drag) return;
      const k = look.current.fov / el.clientHeight;
      look.current.lon = drag.lon - (e.clientX - drag.x) * k;
      look.current.lat = clamp(drag.lat + (e.clientY - drag.y) * k, -85, 85);
      if (gyro.current) gyro.current.lon0 = look.current.lon;
    };
    const up = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      drag = null;
      pinch = null;
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      look.current.fov = clamp(look.current.fov + e.deltaY * 0.05, 40, 95);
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
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.alpha === null || e.beta === null) return;
      gyro.current ??= { alpha0: e.alpha, lon0: look.current.lon };
      let turn = gyro.current.alpha0 - e.alpha;
      if (turn > 180) turn -= 360;
      if (turn < -180) turn += 360;
      look.current.lon = gyro.current.lon0 + turn;
      look.current.lat = clamp(e.beta - 90, -85, 85);
    };
    window.addEventListener("deviceorientation", onOrient);
    return () => {
      window.removeEventListener("deviceorientation", onOrient);
      gyro.current = null;
    };
  }, [gyroOn]);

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
  }

  const btn = "relative grid h-11 min-w-11 place-items-center rounded-full bg-surface/90 text-ink shadow-sm hover:bg-surface";

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={box}
        tabIndex={0}
        role="application"
        aria-roledescription="visor 360°"
        aria-label={`Panorámica 360°: ${panorama.name}. Arrastra o usa las flechas para mirar alrededor, + y − para acercar.`}
        onKeyDown={onKey}
        className="relative h-72 w-full cursor-grab overflow-hidden rounded-xl bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:cursor-grabbing md:h-[28rem] [&:fullscreen]:h-full [&:fullscreen]:rounded-none"
      >
        {status !== "ready" && (
          <p role="status" className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-surface">
            {status === "loading" ? "Cargando la panorámica…" : "No se pudo cargar la panorámica. Comprueba la conexión."}
          </p>
        )}
        <div className="absolute inset-x-2 bottom-2 flex gap-2">
          {gyroAvailable && (
            <button type="button" onClick={toggleGyro} className={`${btn} w-auto px-3 text-sm font-semibold`} aria-pressed={gyroOn}>
              {gyroOn ? "Mover con el dedo" : "Mover con el móvil"}
            </button>
          )}
          {canFullscreen && (
            <button
              type="button"
              onClick={() => (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen())}
              className={`${btn} ml-auto`}
              aria-label="Pantalla completa"
              title="Pantalla completa"
            >
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
              </svg>
            </button>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="inline-flex min-h-11 items-center self-start rounded-full border border-stone px-4 text-sm font-semibold text-ink hover:bg-surface-muted"
      >
        Cerrar la panorámica
      </button>
    </div>
  );
}

function Panorama({ panorama }: { panorama: StopPanorama }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <li className="flex flex-col gap-2 rounded-2xl border border-stone bg-surface p-3">
      <div className="flex flex-wrap items-center gap-2">
        {panorama.certainty && <CertaintyBadge certainty={panorama.certainty} />}
        <h3 className="text-sm font-semibold text-ink">{panorama.name}</h3>
        <span className="text-xs text-ink-muted">Panorámica 360°</span>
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
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-11 items-center self-start rounded-full border border-stone px-4 text-sm font-semibold text-ink hover:bg-surface-muted"
        >
          Ver en 360°
        </button>
      )}
      <p className="text-sm leading-relaxed text-ink">{panorama.description}</p>
      {panorama.source && <p className="text-xs text-ink-muted">Base: {panorama.source}</p>}
      {panorama.credit && <p className="text-xs text-ink-muted">{panorama.credit}</p>}
    </li>
  );
}

export function StopPanoramas({ panoramas }: { panoramas: readonly StopPanorama[] }) {
  if (panoramas.length === 0) return null;
  return (
    <section aria-label="Panorámicas 360°" className="flex flex-col gap-2">
      <h3 className="font-display text-lg text-ink">Panorámicas 360°</h3>
      <ul className="flex flex-col gap-3">
        {panoramas.map((p) => (
          <Panorama key={p.src} panorama={p} />
        ))}
      </ul>
      {panoramas.some((p) => p.certainty) && <CertaintyLegend />}
    </section>
  );
}
