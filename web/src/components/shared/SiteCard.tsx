"use client";
/**
 * Place card. "default" (Explorar, Guardados, route stops): a row with a 96px photo while its list
 * is narrower than 36rem, a 4:3 photo with text below from there (container query on the list's
 * `@container/list`, so it fits a phone, the sheet and wide grids alike; the list draws the thin
 * line between rows: shared/placeList.ts); no box, and no fixed width, so it never widens the
 * page at 320px. Its photo morphs into the place page on navigation.
 * "compact": a fixed-size row (chat carousel, map list), so every card in a list matches.
 * With `onSelect` it is a button (e.g. opens the contextual PlacePanel); otherwise it links to
 * /lugares/[slug]. Saved/scheduled indicators come from the store and are text, not color only.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { ViewTransition } from "react";
import type { Site } from "@/domain/types";
import { formatClock } from "@/domain/planner";
import { useAppState } from "@/state/store";
import { formatDuration, KIND_LABEL, themeLabel } from "@/lib/labels";
import { matchingInterests } from "@/domain/recommend";
import { SiteImage } from "./SiteImage";
import { NonVisigothicBadge } from "./DemoBadge";
import { DownloadedNote } from "./DownloadedNote";

export interface SiteCardProps {
  site: Site;
  variant?: "default" | "compact";
  onSelect?: (siteId: string) => void;
  /** Highlights the card when its place is open in the contextual panel. */
  selected?: boolean;
  /** "En tu viaje · Guardado"; off where the screen already says it (Guardados). */
  indicators?: boolean;
  className?: string;
}

/**
 * `sizes` of a default card's photo in the place lists (`PLACE_LIST`: Explorar, a route's stops,
 * Guardados). Below 608px the list has one column and the photo is a 96px square. From there the
 * cards may go in a grid with a 4:3 photo: at most 372px wide while the list has two columns,
 * 325px with three (Explorar from 1105px, beside the rail), 266px with four (from 1361px); a list
 * on a narrower page switches to more columns sooner, so its cards are never wider. The photo crops
 * with object-cover, so one wider than its frame is drawn wider by that ratio, and the file must
 * cover that width too.
 */
export function cardSizes(image: { width: number; height: number } | undefined): string {
  const ratio = image ? image.width / image.height : 1;
  const grid = (px: number) => `${Math.ceil(px * Math.max(1, ratio / (4 / 3)))}px`;
  const row = `${Math.ceil(96 * Math.max(1, ratio))}px`;
  return `(min-width: 1361px) ${grid(266)}, (min-width: 1105px) ${grid(330)}, (min-width: 608px) ${grid(380)}, ${row}`;
}

/** "Te interesa: Arqueología" when the place matches the visitor's interests. */
function InterestMatch({ site }: { site: Site }) {
  const t = useT("shared");
  const prefs = useAppState((s) => s.preferences);
  const matches = matchingInterests(site, prefs);
  if (matches.length === 0) return null;
  return <span className="truncate text-caption font-semibold text-accent">{t("site.interest", { themes: matches.map(themeLabel).join(", ") })}</span>;
}

function Indicators({ siteId }: { siteId: string }) {
  const t = useT("shared");
  const saved = useAppState((s) => s.savedSiteIds.includes(siteId));
  const arrival = useAppState((s) => {
    const stop = s.trip.stops.find((st) => st.siteId === siteId);
    return stop ? (stop.visitStart ?? stop.arrival) : undefined;
  });
  if (!saved && arrival === undefined) return null;
  return (
    <span className="truncate text-caption font-semibold text-ink">
      {[arrival !== undefined ? t("site.inTrip", { time: formatClock(arrival) }) : null, saved ? t("site.saved") : null]
        .filter(Boolean)
        .join(" · ")}
    </span>
  );
}

/** The non-Visigothic label when it applies (rule 4); demo status is marked once per screen. */
function StatusLine({ site }: { site: Site }) {
  if (site.visigothic) return null;
  return (
    <span className="flex min-w-0 items-center truncate whitespace-nowrap">
      <NonVisigothicBadge />
    </span>
  );
}

export function SiteCard({ site, variant = "default", onSelect, selected = false, indicators = true, className = "" }: SiteCardProps) {
  const t = useT("shared");
  const compact = variant === "compact";
  const kind = site.category ?? KIND_LABEL[site.kind];

  const frame = compact
    ? `group flex h-28 w-72 items-center gap-3 rounded-card border bg-surface p-2.5 pr-3 text-left transition-colors duration-150 hover:bg-surface-muted ${
        selected ? "border-ink" : "border-stone"
      } ${className}`
    : `group flex w-full min-w-0 items-center gap-4 rounded-card text-left @xl/list:h-full @xl/list:flex-col @xl/list:items-stretch @xl/list:gap-3 ${
        selected ? "ring-2 ring-ink ring-offset-4 ring-offset-ivory" : ""
      } ${className}`;

  const body = compact ? (
    <>
      <SiteImage site={site} aspect="" rounded="rounded-card" width="w-[88px]" className="h-[88px] shrink-0" sizes="88px" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="line-clamp-2 text-body font-semibold leading-snug text-ink">{site.name}</span>
        <span className="truncate text-caption text-ink-muted">
          {site.locality} · {formatDuration(site.visitMinutes)}
        </span>
        <StatusLine site={site} />
      </span>
    </>
  ) : (
    <>
      <ViewTransition name={`place-${site.id}`} share="place-morph" default="none">
        <div className="w-24 shrink-0 self-start overflow-hidden rounded-card @xl/list:w-full">
          <SiteImage
            site={site}
            aspect="aspect-square @xl/list:aspect-[4/3]"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            sizes={cardSizes(site.image)}
          />
        </div>
      </ViewTransition>
      <span className="flex min-w-0 flex-1 flex-col gap-1 px-0.5">
        <span className="truncate text-caption text-ink-muted">
          {site.locality} · {kind}
        </span>
        <span className="line-clamp-2 font-display text-title leading-tight text-ink">{site.name}</span>
        <span className="truncate text-caption text-ink-muted">{t("site.visit", { duration: formatDuration(site.visitMinutes) })}</span>
        <StatusLine site={site} />
        <InterestMatch site={site} />
        {indicators && <Indicators siteId={site.id} />}
        <DownloadedNote tourId={site.id} />
      </span>
    </>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={() => onSelect(site.id)} aria-pressed={selected} className={frame}>
        {body}
      </button>
    );
  }
  return (
    <Link href={`/lugares/${site.slug}`} className={frame}>
      {body}
    </Link>
  );
}
