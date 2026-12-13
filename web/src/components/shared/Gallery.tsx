"use client";
/**
 * Images of a stop or place, in a scrolling row, each with its caption and the credit its licence
 * requires (author, licence, link to the source). Only images with complete credits reach here:
 * the catalog rules refuse the rest. Each photo opens enlarged (Lightbox), and the enlarged view
 * moves through the whole gallery.
 */
import Image from "next/image";
import type { PlaceImage } from "@/domain/types";
import { useT } from "@/components/shell/I18nProvider";
import { Carousel } from "./Carousel";
import { Zoomable } from "./Lightbox";
import { toLightbox } from "./lightbox-image";
import { showsWhole } from "./SiteImage";

export function Gallery({ images, label }: { images: readonly PlaceImage[]; label: string }) {
  const t = useT("shared");
  if (images.length === 0) return null;
  const enlarged = images.map((img) => toLightbox(img, t));
  return (
    <Carousel label={label}>
      {images.map((img, i) => (
        <li key={img.src} className="w-64 shrink-0 snap-start md:w-72">
          <figure className="flex flex-col gap-1.5">
            <Zoomable images={enlarged} index={i}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface-muted">
                {showsWhole(img) ? (
                  // A portrait photo (most museum pieces) is shown whole, on the piedra of the frame.
                  <Image src={img.src} alt={img.alt} fill sizes="288px" className="object-contain" />
                ) : (
                  <Image src={img.src} alt={img.alt} fill sizes="288px" className="object-cover" style={{ objectPosition: img.focus ?? "50% 50%" }} />
                )}
              </div>
            </Zoomable>
            <figcaption className="flex flex-col gap-0.5">
              {img.caption && <span className="text-caption leading-snug text-ink">{img.caption}</span>}
              <span className="text-2xs text-ink-muted">
                {img.author} ·{" "}
                {img.sourceUrl ? (
                  <a href={img.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {img.license}
                  </a>
                ) : (
                  img.license
                )}
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </Carousel>
  );
}

/** A story or transcript body: its paragraphs as paragraphs. */
export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {text
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </div>
  );
}
