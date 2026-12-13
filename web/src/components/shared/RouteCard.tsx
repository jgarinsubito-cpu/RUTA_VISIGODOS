"use client";
/** Curated route card linking to /rutas/[slug]: three stops as small photos (decorative; every stop is named below), then the essentials. */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { Route } from "@/domain/types";
import { getSite } from "@/data/content";
import { routeMinutes } from "@/domain/planner";
import { formatDuration, TRANSPORT_LABEL } from "@/lib/labels";
import { SiteImage } from "./SiteImage";
import { DownloadedNote } from "./DownloadedNote";

/**
 * `sizes` of a mosaic photo, matched to the real layout. Cards go one to a row on phones: a cell is
 * a third of the card's inside, 100vw less the page padding (2×16), the borders (2×1), the card
 * padding (2×16) and the two 6px gaps. From 768px the cards go two to a row beside the 257px rail,
 * up to the 75rem page: a cell measures at most 166px (Explorar 163, /rutas 166). The cells are
 * square and crop with object-cover, so a landscape photo is drawn wider than its cell by its
 * width/height ratio; the file must cover that width, or a 3:2 photo comes out a third short.
 */
export function mosaicSizes(image: { width: number; height: number } | undefined): string {
  const wider = image ? Math.max(1, image.width / image.height) : 1;
  return `(min-width: 768px) ${Math.ceil(168 * wider)}px, calc((100vw - 78px) * ${+(wider / 3).toFixed(4)})`;
}

export function RouteCard({ route, className = "" }: { route: Route; className?: string }) {
  const t = useT("shared");
  const stops = route.stopIds.map((id) => getSite(id)).filter((s) => s !== undefined);
  return (
    <Link
      href={`/rutas/${route.slug}`}
      className={`group flex h-full flex-col gap-4 rounded-card border border-stone bg-surface p-4 transition-colors duration-150 hover:bg-surface-muted md:p-6 ${className}`}
    >
      <span aria-hidden="true" className="grid grid-cols-3 gap-1.5">
        {stops.slice(0, 3).map((s) => (
          <SiteImage key={s.id} site={s} aspect="aspect-square" rounded="rounded-card" sizes={mosaicSizes(s.image)} />
        ))}
      </span>
      <span className="flex flex-col gap-1.5">
        <span className="text-caption text-ink-muted">
          {t.plural("route.meta", route.stopIds.length, {
            transport: TRANSPORT_LABEL[route.transport],
            duration: formatDuration(routeMinutes(route)),
          })}
        </span>
        <span className="font-display text-title leading-tight text-ink">{route.name}</span>
        <span className="line-clamp-2 text-caption leading-relaxed text-ink-muted">{stops.map((s) => s.name).join(" → ")}</span>
        <DownloadedNote tourId={route.id} />
      </span>
      <span className="mt-auto text-right text-body font-semibold text-ink underline underline-offset-4">{t("route.view")}</span>
    </Link>
  );
}
