/**
 * The photo the enlarged view (Lightbox) shows, and how a place or stop photo becomes one. A plain
 * module, not a client one, so a server component can prepare the list it hands to Zoomable.
 */
import { activeT } from "@/i18n/runtime";
import type { T } from "@/i18n/types";

export interface LightboxImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Author and licence, as shown under the photo. */
  credit: string;
}

/** A place or stop photo as the enlarged view needs it: author and licence in one credit line. */
export function toLightbox(
  img: { src: string; width: number; height: number; alt: string; author: string; license: string; caption?: string },
  t: T<"shared"> = activeT("shared"),
): LightboxImage {
  return {
    src: img.src,
    width: img.width,
    height: img.height,
    alt: img.alt,
    caption: img.caption,
    credit: t("image.photoCredit", { author: img.author, license: img.license }),
  };
}
