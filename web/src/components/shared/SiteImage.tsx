"use client";
/**
 * Place photo: the licensed image in a plain rounded frame on piedra. Without a photo, the piedra
 * frame shows the rosette in low contrast (docs/identidad-visual.md); `imageTone` stays in the data
 * but no longer colours the frame. Credits are shown next to the photo by the caller (place panel,
 * hero); `caption` overlays a short one when needed.
 */
import Image from "next/image";
import type { Site } from "@/domain/types";
import { useT } from "@/components/shell/I18nProvider";

/**
 * Whether a photo is shown whole (object-contain, on the piedra of its frame) where `whole` is
 * asked for — the place and stop headers and the galleries — instead of cropped to the frame: a
 * portrait photo. Museum pieces are mostly photographed upright (the crowns of Guarrazar, a
 * pilaster), and a landscape frame would cut away half of them. Landscape photos keep the crop,
 * and cards always crop.
 */
export function showsWhole(img: { width: number; height: number }): boolean {
  return img.height > img.width;
}

export function SiteImage({
  site,
  aspect = "aspect-[4/3]",
  className = "",
  caption = false,
  rounded = "rounded-card",
  sizes = "(min-width: 768px) 40vw, 100vw",
  priority = false,
  width = "w-full",
  whole = false,
}: {
  site: Pick<Site, "name" | "imageTone" | "imageCredit" | "image">;
  /** Tailwind aspect-ratio class; pass "" when the parent sets the size. */
  aspect?: string;
  className?: string;
  /** Overlays the credit (photo) or "Imagen provisional" (placeholder). */
  caption?: boolean;
  rounded?: string;
  /** `sizes` for the responsive photo; match the rendered width. */
  sizes?: string;
  /** Above the fold: eager with high fetch priority (Next 16 deprecated `priority`). */
  priority?: boolean;
  /** Tailwind width class (full width by default). */
  width?: string;
  /** A header (place, stop), not a card: a portrait photo is shown whole (see showsWhole). */
  whole?: boolean;
}) {
  const t = useT("shared");
  const photo = site.image;
  const contain = whole && !!photo && showsWhole(photo);
  return (
    <div
      className={`relative ${width} max-w-full overflow-hidden bg-surface-muted ${photo ? "" : "rosette"} ${rounded} ${aspect} ${className}`}
      {...(photo ? {} : { role: "img", "aria-label": t("image.placeholder", { name: site.name }) })}
    >
      {photo && (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
          className={contain ? "object-contain" : "object-cover"}
          style={contain ? undefined : { objectPosition: photo.focus ?? "50% 50%" }}
        />
      )}
      {caption && (
        <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-md bg-surface/85 px-1.5 py-0.5 text-2xs font-medium text-ink-muted">
          {photo
            ? t("image.photoCredit", { author: photo.author, license: photo.license })
            : site.imageCredit
              ? t("image.provisionalCredit", { credit: site.imageCredit })
              : t("image.provisional")}
        </span>
      )}
    </div>
  );
}
