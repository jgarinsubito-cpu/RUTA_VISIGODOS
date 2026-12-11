"use client";
/**
 * Enlarges a photo: the thumbnail becomes a button that opens the picture as large as the screen
 * allows, with its caption and credit. With several images, arrows (and the arrow keys) move between
 * them. Native <dialog>: focus stays inside, Escape closes, focus returns to the thumbnail.
 */
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconChevronLeft, IconChevronRight, IconClose, IconSearch } from "@/components/shell/icons";

export interface LightboxImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Author and licence, as shown under the photo. */
  credit: string;
}

export function Zoomable({
  images,
  index = 0,
  className = "",
  children,
}: {
  /** The images the enlarged view can move through; `index` is the one this thumbnail shows. */
  images: readonly LightboxImage[];
  index?: number;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(index);
  const dialog = useRef<HTMLDialogElement>(null);
  const many = images.length > 1;
  const image = images[Math.min(current, images.length - 1)];

  useEffect(() => {
    const el = dialog.current;
    if (open && el && !el.open) el.showModal();
  }, [open]);

  if (!image) return <>{children}</>;

  const move = (step: number) => setCurrent((c) => (c + step + images.length) % images.length);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setCurrent(index);
          setOpen(true);
        }}
        aria-label={`Ampliar la foto: ${images[index]?.alt ?? image.alt}`}
        className={`group relative block w-full cursor-zoom-in text-left ${className}`}
      >
        {children}
        <span aria-hidden className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-surface/85 text-ink shadow-sm">
          <IconSearch width={16} />
        </span>
      </button>

      {open && (
        <dialog
          ref={dialog}
          aria-label={`Foto ampliada: ${image.alt}`}
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
          onKeyDown={(e) => {
            if (!many) return;
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          className="m-auto max-h-[100dvh] w-full max-w-6xl bg-transparent p-0 text-ink backdrop:bg-scrim md:p-4"
        >
          <div className="flex max-h-[100dvh] flex-col gap-2 overflow-auto bg-surface p-2 md:max-h-[calc(100dvh-2rem)] md:rounded-2xl md:p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-caption text-ink-muted" aria-live="polite">
                {many ? `Foto ${current + 1} de ${images.length}` : ""}
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => dialog.current?.close()}
                className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-ink hover:bg-surface-muted"
              >
                <IconClose width={18} />
                Cerrar
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <Image
                key={image.src}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="h-auto max-h-[78dvh] w-full rounded-xl object-contain"
              />
              {many && (
                <>
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Foto anterior"
                    className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm hover:bg-surface"
                  >
                    <IconChevronLeft width={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Foto siguiente"
                    className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm hover:bg-surface"
                  >
                    <IconChevronRight width={20} />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-0.5 px-1 pb-1">
              {image.caption && <p className="text-caption text-ink">{image.caption}</p>}
              <p className="text-2xs text-ink-muted">{image.credit}</p>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}

/** A place image as the enlarged view needs it: author and licence joined into one credit line. */
export function toLightbox(img: { src: string; width: number; height: number; alt: string; author: string; license: string; caption?: string }): LightboxImage {
  return { src: img.src, width: img.width, height: img.height, alt: img.alt, caption: img.caption, credit: `${img.author} · ${img.license}` };
}
