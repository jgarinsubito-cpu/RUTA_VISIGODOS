"use client";
/**
 * The 3D models of a stop: each with its certainty seal and explanation. The viewer
 * (@google/model-viewer, three.js) loads only when the visitor asks for it, so a stop without
 * models, or a visitor who does not open them, never downloads it. Augmented reality is offered
 * where the device supports it, except for pieces modelled from photographs ("interpretive").
 * Under the model, buttons turn it, bring it closer and back to the start (D1): the same as the
 * gestures, and a turn stops the automatic spin.
 *
 * The open viewer keeps the frame of its cover (model-viewer brings its own height of 150 px,
 * undone with h-auto so the frame's proportion holds) and a model that turns starts looking from
 * above (startOrbit). "Ampliar" opens the same model in a dialog (Enlarged): the whole screen on
 * the phone, a large window where there is room.
 */
import { useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { StopModel } from "@/domain/types";
import { prefersReducedMotion } from "@/lib/motion";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { CertaintyBadge, CertaintyLegend } from "@/components/shared/CertaintyBadge";
import { IconClose } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";
import { CONTROL, VIEW_FRAME, ViewControls } from "./ViewerControls";

/** The camera of <model-viewer> that the buttons move (its public API). */
type Camera = HTMLElement & {
  cameraOrbit: string;
  fieldOfView: string;
  autoRotate: boolean;
  getCameraOrbit(): { theta: number; phi: number; radius: number };
  resetTurntableRotation(theta?: number): void;
  zoom(steps: number): void;
};

/**
 * Where the camera starts and where "Vista inicial" takes it back. model-viewer frames the sphere
 * round the model, so that no turn cuts it; its own start (75°, almost at ground level) leaves a
 * site, wide and low, as a thin strip, so a model that turns starts from higher up (60°) and the
 * same frame shows the whole plan. A piece seen only from the front keeps the 75°: from above it
 * would show its top, which the photographs did not record.
 */
const startOrbit = (frontOnly: boolean) => (frontOnly ? "0deg 75deg 105%" : "0deg 60deg 105%");

let viewerLoaded: Promise<unknown> | null = null;
/**
 * Compressed models (meshopt) need their decoder: served by the app itself, so it also works
 * offline. Official meshoptimizer 0.18.1 build, pinned by hash (docs/TERCEROS.md).
 */
const loadViewer = () =>
  (viewerLoaded ??= import("@google/model-viewer").then(({ ModelViewerElement }) => {
    ModelViewerElement.meshoptDecoderLocation = "/vendor/meshopt_decoder.js";
  }));

/** One model on its canvas, with the buttons under it (or beside it, see `controls`). */
function ModelView({
  model,
  canvas,
  controls,
  touchAction = "pan-y",
  children,
}: {
  model: StopModel;
  /** Size and shape of the canvas. */
  canvas: string;
  /** Extra layout for the buttons. */
  controls?: string;
  /** "pan-y": a vertical swipe scrolls the page; "none": every swipe moves the model. */
  touchAction?: "pan-y" | "none";
  children?: ReactNode;
}) {
  const t = useT("tour");
  const viewer = useRef<HTMLElement>(null);
  /** Moves the camera with a button; the visitor took over, so it stops spinning by itself. */
  function move(change: (cam: Camera) => void) {
    const cam = viewer.current as Camera | null;
    if (!cam) return;
    cam.autoRotate = false;
    change(cam);
  }
  // A piece modelled from photographs is only faithful from the front and has no real scale:
  // the visitor cannot turn it round, it does not spin by itself and it is not offered in AR.
  const frontOnly = model.certainty === "interpretive";

  return (
    <>
      <model-viewer
        ref={viewer}
        src={model.src}
        {...(model.iosSrc ? { "ios-src": model.iosSrc } : {})}
        alt={t("models.alt", { name: model.name, description: model.description })}
        camera-controls
        camera-orbit={startOrbit(frontOnly)}
        touch-action={touchAction}
        {...(frontOnly
          ? { "min-camera-orbit": "-75deg 30deg auto", "max-camera-orbit": "75deg 150deg auto" }
          : { ...(prefersReducedMotion() ? {} : { "auto-rotate": true }), ar: true, "ar-modes": "webxr scene-viewer quick-look" })}
        shadow-intensity="0.6"
        className={`${canvas} block h-auto bg-surface-muted`}
      />
      <ViewControls
        className={controls}
        onTurn={(dir) =>
          move((cam) => {
            const { theta, phi, radius } = cam.getCameraOrbit();
            cam.cameraOrbit = `${theta + (dir * Math.PI) / 6}rad ${phi}rad ${radius}m`;
          })
        }
        onZoom={(dir) => move((cam) => cam.zoom(dir))}
        onReset={() =>
          move((cam) => {
            cam.resetTurntableRotation(0);
            cam.cameraOrbit = startOrbit(frontOnly);
            cam.fieldOfView = "auto";
          })
        }
      >
        {children}
      </ViewControls>
    </>
  );
}

/**
 * The model enlarged, in a dialog over the page. On the phone it takes the whole screen and the
 * model the whole width; with room to spare (roomy) it is a large window over the dimmed page.
 * Lying down (landscape-short) the buttons stand in a column beside the model, so it keeps the
 * height. Escape, "Cerrar" or a click outside close it, and the focus goes back to "Ampliar". It
 * is drawn in <body>, above any sheet the place is shown in. Nothing scrolls in it, so every swipe
 * moves the model.
 */
function Enlarged({ model, onClose }: { model: StopModel; onClose: () => void }) {
  const t = useT("tour");
  const common = useT("common");
  const box = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useFocusTrap(box, true, onClose);
  return createPortal(
    <div className="fixed inset-0 z-50 flex roomy:items-center roomy:justify-center roomy:p-6">
      <div aria-hidden="true" className="absolute inset-0 bg-scrim" onClick={onClose} />
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative flex h-dvh w-full flex-col gap-3 bg-ivory pb-[max(env(safe-area-inset-bottom),0.75rem)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pt-[max(env(safe-area-inset-top),0.75rem)] roomy:h-full roomy:max-h-[52rem] roomy:max-w-wide roomy:rounded-card roomy:p-6 roomy:shadow-overlay"
      >
        <div className="flex items-center gap-3 px-4 roomy:px-0">
          <h2 id={titleId} className="min-w-0 flex-1 text-body font-semibold text-ink">
            <span className="sr-only">{t("models.dialogTitle")} </span>
            {model.name}
          </h2>
          <button type="button" data-autofocus onClick={onClose} className="btn btn-secondary shrink-0">
            <IconClose width={18} height={18} />
            {common("close")}
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2 landscape-short:flex-row landscape-short:pr-4">
          <ModelView
            model={model}
            canvas="min-h-0 min-w-0 w-full flex-1 roomy:rounded-card"
            controls="px-4 roomy:px-0 landscape-short:flex landscape-short:w-48 landscape-short:shrink-0 landscape-short:flex-col landscape-short:flex-nowrap landscape-short:overflow-y-auto landscape-short:px-0"
            touchAction="none"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Model({ model }: { model: StopModel }) {
  const t = useT("tour");
  const [state, setState] = useState<"closed" | "loading" | "open" | "failed">("closed");
  const [enlarged, setEnlarged] = useState(false);

  async function open() {
    setState("loading");
    try {
      await loadViewer();
      setState("open");
    } catch {
      setState("failed");
    }
  }

  return (
    <li className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <CertaintyBadge certainty={model.certainty} />
        <h3 className="text-body font-semibold text-ink">{model.name}</h3>
      </div>
      {state === "open" ? (
        <div className="flex flex-col gap-2">
          <ModelView model={model} canvas={VIEW_FRAME}>
            <button type="button" className={CONTROL} onClick={() => setEnlarged(true)} aria-haspopup="dialog">
              {t("models.enlarge")}
            </button>
          </ModelView>
          {enlarged && <Enlarged model={model} onClose={() => setEnlarged(false)} />}
        </div>
      ) : (
        <div className={`${VIEW_FRAME} grid place-items-center bg-surface-muted`}>
          <button type="button" onClick={open} disabled={state === "loading"} className="btn btn-secondary bg-surface">
            {state === "loading" ? t("models.loading") : t("models.view")}
          </button>
        </div>
      )}
      {state === "failed" && <p role="status" className="text-caption text-ink-muted">{t("models.failed")}</p>}
      <p className="text-body leading-relaxed text-ink">{model.description}</p>
      {model.source && <p className="text-caption text-ink-muted">{t("models.source", { source: model.source })}</p>}
    </li>
  );
}

export function StopModels({ models }: { models: readonly StopModel[] }) {
  const t = useT("tour");
  if (models.length === 0) return null;
  return (
    <section aria-label={t("models.label")} className="flex flex-col gap-2">
      <h3 className="font-display text-title text-ink">{t("models.heading")}</h3>
      <ul className="flex flex-col gap-8">
        {models.map((m) => (
          <Model key={m.src} model={m} />
        ))}
      </ul>
      <CertaintyLegend />
    </section>
  );
}
