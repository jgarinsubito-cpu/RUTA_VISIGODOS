"use client";
/**
 * Enlarges a photo (from the PO's ca57bf8, adapted to caliza): the thumbnail becomes a button that
 * opens the picture as large as the screen allows, whole, with its caption and credit. With several
 * images, the arrows (buttons, arrow keys or a swipe) move between them.
 *
 * Built like the app's other dialogs, not on <dialog>: useFocusTrap keeps focus inside, Escape
 * closes and focus returns to the thumbnail, and the traps stack, so a photo opened from the
 * place sheet on the map closes alone. Rendered in <body> so no transformed ancestor clips it.
 * Offline it shows the photo the tour download keeps: the service worker answers /_next/image
 * with the cached original.
 */
import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IconChevronLeft, IconChevronRight, IconClose, IconSearch } from "@/components/shell/icons";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useT } from "@/components/shell/I18nProvider";
import type { LightboxImage } from "./lightbox-image";

const roundButton =
  "grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-field-border bg-surface text-ink transition-colors hover:bg-surface-muted";

function Viewer({ images, start, onClose }: { images: readonly LightboxImage[]; start: number; onClose: () => void }) {
  const t = useT("shared");
  const [current, setCurrent] = useState(start);
  const ref = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const titleId = useId();
  useFocusTrap(ref, true, onClose);
  const many = images.length > 1;
  const image = images[current];
  const move = (step: number) => setCurrent((c) => (c + step + images.length) % images.length);

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center md:items-center md:p-6">
      <div aria-hidden="true" className="absolute inset-0 bg-scrim" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") move(1);
          else if (e.key === "ArrowLeft") move(-1);
        }}
        className="relative flex w-full flex-col gap-2 overflow-y-auto bg-surface p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] md:max-h-[calc(100dvh-3rem)] md:max-w-wide md:rounded-card md:p-4 md:shadow-overlay"
      >
        <header className="flex items-center justify-between gap-2">
          <h2 id={titleId} className="text-caption text-ink-muted" aria-live="polite">
            {many ? t("lightbox.count", { current: current + 1, total: images.length }) : t("lightbox.single")}
          </h2>
          <button type="button" data-autofocus onClick={onClose} className="btn btn-tertiary">
            <IconClose width={18} height={18} />
            {t("lightbox.close")}
          </button>
        </header>

        <div
          className="flex min-h-0 flex-1 items-center justify-center gap-2"
          onTouchStart={(e) => {
            touch.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const from = touch.current;
            const to = e.changedTouches[0]?.clientX;
            touch.current = null;
            if (!many || from === null || to === undefined || Math.abs(to - from) < 48) return;
            move(to < from ? 1 : -1);
          }}
        >
          {many && (
            <button type="button" onClick={() => move(-1)} aria-label={t("lightbox.previous")} className={`${roundButton} hidden md:grid`}>
              <IconChevronLeft width={20} height={20} />
            </button>
          )}
          {/* Whole, never cropped: as large as the screen allows. */}
          <Image
            key={image.src}
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes="(min-width: 1200px) 1200px, 100vw"
            className="h-auto max-h-[calc(100dvh-11rem)] w-auto min-w-0 max-w-full rounded-card bg-surface-muted object-contain md:max-h-[calc(100dvh-14rem)]"
          />
          {many && (
            <button type="button" onClick={() => move(1)} aria-label={t("lightbox.next")} className={`${roundButton} hidden md:grid`}>
              <IconChevronRight width={20} height={20} />
            </button>
          )}
        </div>

        <footer className="flex items-end gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {image.caption && <p className="text-caption text-ink">{image.caption}</p>}
            <p className="text-2xs text-ink-muted">{image.credit}</p>
          </div>
          {/* On the phone the arrows sit under the photo, within thumb reach; a swipe also works. */}
          {many && (
            <div className="flex gap-2 md:hidden">
              <button type="button" onClick={() => move(-1)} aria-label={t("lightbox.previous")} className={roundButton}>
                <IconChevronLeft width={20} height={20} />
              </button>
              <button type="button" onClick={() => move(1)} aria-label={t("lightbox.next")} className={roundButton}>
                <IconChevronRight width={20} height={20} />
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}

/**
 * Wraps a thumbnail in the button that enlarges it. `images` are the photos the enlarged view can
 * move through (a gallery's, a piece's); `index` is the one this thumbnail shows.
 */
export function Zoomable({
  images,
  index = 0,
  className = "",
  children,
}: {
  images: readonly LightboxImage[];
  index?: number;
  className?: string;
  children: ReactNode;
}) {
  const t = useT("shared");
  const [open, setOpen] = useState(false);
  const image = images[index];
  if (!image) return <>{children}</>;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("lightbox.zoom", { alt: image.alt })}
        aria-haspopup="dialog"
        className={`group relative block w-full cursor-zoom-in rounded-card text-left ${className}`}
      >
        {children}
        <span aria-hidden="true" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-surface/90 text-ink shadow-overlay">
          <IconSearch width={16} height={16} />
        </span>
      </button>
      {open && createPortal(<Viewer images={images} start={index} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
