"use client";
/**
 * Contextual place detail (Mindtrip's right-hand detail panel adapted to heritage).
 * "panel": fills its container (chat/map side panel) with its own scroll and a bottom action bar.
 * "page": full page on /lugares/[slug]. The action bar closes the head (photo, title, summary, visit
 * details) and sticks above the phone's bottom nav only while the head is on screen (sticky inside
 * that block, no JS): lower down, at the stops and viewers, it has gone and covers nothing. Not
 * sticky on desktop. With a guided visit, starting it is the primary action and "Añadir a mi viaje"
 * the secondary (D8).
 * Only published claims are shown; scheduling always goes through a planner proposal.
 * «Servicios cercanos» (Google Maps, `nearby`) only on the page, never in the panel beside the app's map.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { T } from "@/i18n/types";
import { useId, ViewTransition, type ReactNode } from "react";
import type { Site } from "@/domain/types";
import { claimsForSite, getSite, piecesFromSite, piecesInMuseum, storiesForSite, storiesForStop, visitStopsForSite } from "@/data/content";
import { PiecesSection } from "@/components/shared/PieceCard";
import { ContentLanguageNote, contentLang } from "@/components/shared/ContentLanguageNote";
import { splitMessage } from "@/components/shared/splitMessage";
import { Zoomable } from "@/components/shared/Lightbox";
import { toLightbox } from "@/components/shared/lightbox-image";
import { proposeAdd } from "@/domain/planner";
import { formatClock } from "@/domain/time";
import { phoneDisplay, telHref } from "@/lib/tel";
import { actions, getAppState, useAppState } from "@/state/store";
import { directionsUrl } from "@/lib/directions";
import { accessLabel } from "@/lib/hours";
import { formatDuration, KIND_LABEL } from "@/lib/labels";
import {
  IconChat,
  IconChevronLeft,
  IconClose,
  IconDirections,
  IconGlobe,
  IconHeadphones,
  IconHeart,
  IconInfo,
  IconPhone,
  IconPin,
  IconPlus,
  IconTrip,
} from "@/components/shell/icons";
import { DemoBadge, NonVisigothicBadge } from "@/components/shared/DemoBadge";
import { DownloadedNote } from "@/components/shared/DownloadedNote";
import { ClaimCard, StoryEvidence } from "@/components/shared/Claim";
import { EvidenceLegend } from "@/components/shared/EvidenceBadge";
import { HoursLabel } from "@/components/shared/HoursLabel";
import { SiteImage } from "@/components/shared/SiteImage";
import { Gallery, Paragraphs } from "@/components/shared/Gallery";
import { AudioPlayer } from "@/components/tour/AudioPlayer";
import { StopModels } from "@/components/tour/StopModels";
import { StopPanoramas } from "@/components/tour/StopPanoramas";
import { StopPodcasts } from "@/components/tour/StopPodcasts";
import { StopVideos } from "@/components/tour/StopVideos";
import { StopVideos360 } from "@/components/tour/StopVideos360";
import { StopsPlan } from "@/components/tour/StopsPlan";

export interface PlacePanelProps {
  siteId: string;
  onClose?: () => void;
  variant: "panel" | "page";
  /** Shown after the head on the page only: «Servicios cercanos», prepared on the server (NearbyServices). */
  nearby?: ReactNode;
}

function addToTrip(siteId: string, t: T<"place">) {
  try {
    const proposal = proposeAdd(getAppState().trip, siteId);
    actions.propose(proposal);
  } catch {
    actions.notify(t("addError"));
  }
}

function hostname(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

const quickAction = "btn btn-secondary";

/** Directions, website and phone, as on a map place card. External links open in a new tab. */
function QuickActions({ site }: { site: Site }) {
  const t = useT("place");
  const shared = useT("shared");
  return (
    <ul className="flex flex-wrap gap-2" aria-label={t("quickActions")}>
      <li>
        <a href={directionsUrl(site)} target="_blank" rel="noreferrer" className={quickAction}>
          <IconDirections width={18} height={18} />
          {t("directions")}
          <span className="sr-only"> {t("directionsNewTab")}</span>
        </a>
      </li>
      {site.officialUrl && (
        <li>
          <a href={site.officialUrl} target="_blank" rel="noreferrer" className={quickAction}>
            <IconGlobe width={18} height={18} />
            {t("website")}
            <span className="sr-only"> {shared("newTab")}</span>
          </a>
        </li>
      )}
      {site.phone && (
        <li>
          <a href={telHref(site.phone)} className={quickAction}>
            <IconPhone width={18} height={18} />
            {t("call")}
          </a>
        </li>
      )}
    </ul>
  );
}

/** Only images that really come from Wikimedia Commons are credited to it. */
function isCommons(url: string): boolean {
  try {
    return new URL(url).hostname === "commons.wikimedia.org";
  } catch {
    return false;
  }
}

/** The place photo opens enlarged, whole; without a photo the placeholder stays as it is. */
function ZoomablePhoto({ site, children }: { site: Site; children: ReactNode }) {
  const shared = useT("shared");
  return site.image ? <Zoomable images={[toLightbox(site.image, shared)]}>{children}</Zoomable> : <>{children}</>;
}

function PhotoCredit({ site }: { site: Site }) {
  const t = useT("place");
  const shared = useT("shared");
  if (!site.image) return <p className="text-caption text-ink-muted">{t("galleryPending")}</p>;
  const { caption, author, license, sourceUrl } = site.image;
  // Only a photo that really comes from Wikimedia Commons is credited to it.
  const credit = sourceUrl && isCommons(sourceUrl) ? t("photoCredit", { license }) : shared("image.photoCredit", { license });
  const [before, after] = splitMessage(credit, "author");
  return (
    // The credit line one step smaller than the caption (ca57bf8): it is there, it does not compete.
    <p className="text-2xs text-ink-muted">
      {caption && <span className="block text-caption text-ink">{caption}</span>}
      {before}
      {sourceUrl ? (
        <a href={sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
          {author}
        </a>
      ) : (
        author
      )}
      {after}
    </p>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-stone py-3 last:border-b-0">
      <dt className="text-caption text-ink-muted">{label}</dt>
      <dd className="text-body text-ink">{children}</dd>
    </div>
  );
}

function ActionBar({ site, variant, hasVisit }: { site: Site; variant: PlacePanelProps["variant"]; hasVisit: boolean }) {
  const t = useT("place");
  const saved = useAppState((s) => s.savedSiteIds.includes(site.id));
  const stop = useAppState((s) => s.trip.stops.find((st) => st.siteId === site.id));
  const pending = useAppState((s) => s.pendingProposal !== null);

  return (
    <div
      className={
        variant === "page"
          ? "sticky bottom-[calc(var(--mobile-nav)+env(safe-area-inset-bottom))] z-20 -mx-4 border-t border-stone bg-surface px-4 py-3 md:static md:mx-0 md:border-0 md:bg-transparent md:p-0"
          : "border-t border-stone bg-surface px-4 py-3"
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => actions.toggleSaved(site.id)} aria-pressed={saved} className="btn btn-secondary gap-1.5 px-3">
          <IconHeart
            key={saved ? "on" : "off"}
            width={18}
            fill={saved ? "currentColor" : "none"}
            className={`max-[359px]:hidden ${saved ? "heart-pop text-granate" : ""}`}
          />
          {saved ? t("saved") : t("save")}
        </button>

        {stop ? (
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-x-3 gap-y-1">
            <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-ink">
              <IconTrip width={18} height={18} className="shrink-0 text-ok" />
              {t("inTrip", { time: formatClock(stop.visitStart ?? stop.arrival) })}
              {stop.status === "provisional" && <span className="font-medium">{t("provisional")}</span>}
            </p>
            <Link href="/mi-viaje" className="btn btn-tertiary">
              {t("viewInTrip")}
            </Link>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addToTrip(site.id, t)}
            disabled={pending}
            className={`btn ${hasVisit ? "btn-secondary" : "btn-primary"} flex-1 gap-1.5 px-3 md:flex-none md:px-5`}
          >
            <IconPlus width={18} height={18} className="max-[359px]:hidden" />
            {t("addToTrip")}
          </button>
        )}
      </div>
    </div>
  );
}

export function PlacePanel({ siteId, onClose, variant, nearby }: PlacePanelProps) {
  const t = useT("place");
  const common = useT("common");
  const shared = useT("shared");
  const site = getSite(siteId);
  const headingId = useId();
  const isPage = variant === "page";
  const H1 = isPage ? "h1" : "h2";
  const H2 = isPage ? "h2" : "h3";
  const H3 = isPage ? "h3" : "h4";

  if (!site) {
    return (
      <div className="p-6 text-caption text-ink-muted">
        <p>{t("notFound")}</p>
        {onClose && (
          <button type="button" onClick={onClose} className="mt-3 min-h-11 font-semibold text-ink underline">
            {common("close")}
          </button>
        )}
      </div>
    );
  }

  const claims = claimsForSite(site.id);
  // A place with several stops shows them as a guided visit, each with its audio and stories. A
  // place with one stop is shown as a whole: that stop's audio and stories are the place's.
  const visit = visitStopsForSite(site.id);
  const stops = visit.length > 1 ? visit : [];
  const single = visit.length === 1 ? visit[0] : null;
  const visitIds = new Set(stops.map((s) => s.id));
  const stories = storiesForSite(site.id).filter((s) => !s.stopId || !visitIds.has(s.stopId));
  const sectionTitle = "font-display text-title text-ink";

  const content = (
    <div className={`flex flex-col gap-10 ${isPage ? "px-4 py-5 md:px-8 md:py-8" : "px-4 py-4 md:px-5"}`}>
      <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        {isPage ? (
          <ViewTransition name={`place-${site.id}`} share="place-morph" default="none">
            <div>
              <ZoomablePhoto site={site}>
                <SiteImage site={site} aspect="aspect-[16/10]" rounded="rounded-card" whole priority sizes="(min-width: 768px) 768px, 100vw" />
              </ZoomablePhoto>
            </div>
          </ViewTransition>
        ) : (
          <ZoomablePhoto site={site}>
            <SiteImage site={site} aspect="aspect-[16/10]" whole priority sizes="(min-width: 768px) 420px, 100vw" />
          </ZoomablePhoto>
        )}
        <PhotoCredit site={site} />
      </div>

      <header className="flex flex-col gap-2">
        <p className="text-caption text-ink-muted">
          {site.locality} · {site.category ?? KIND_LABEL[site.kind]}
        </p>
        <H1 id={headingId} className={`font-display leading-tight text-ink ${isPage ? "text-heading md:text-heading-lg" : "text-title"}`}>
          {site.name}
        </H1>
        <div className="flex flex-wrap gap-1.5">
          {!site.visigothic && <NonVisigothicBadge />}
          {site.demo && <DemoBadge />}
        </div>
        <DownloadedNote tourId={site.id} variant="notice" />
        <p className="max-w-measure text-lead text-ink" lang={contentLang(site)}>
          {site.tagline}
        </p>
        <p className="max-w-measure text-body text-ink-muted" lang={contentLang(site)}>
          {site.summary}
        </p>
        <ContentLanguageNote records={[site, ...stories]} />
        <Link
          href={`/tu-guia?site=${encodeURIComponent(site.id)}`}
          className="btn btn-secondary mt-2 w-full md:w-auto md:self-start"
        >
          <IconChat width={18} height={18} />
          {t("askAbout")}
        </Link>
        <QuickActions site={site} />
      </header>

      <section aria-labelledby={`${headingId}-visit`}>
        <H2 id={`${headingId}-visit`} className={sectionTitle}>
          {t("visitData")}
        </H2>
        <dl>
          <Fact label={t("fact.duration")}>{t("fact.durationValue", { duration: formatDuration(site.visitMinutes) })}</Fact>
          <Fact label={t("fact.hours")}>
            <HoursLabel hours={site.hours} variant="full" />
          </Fact>
          <Fact label={t("fact.access")}>
            <span className={site.access.status === "verified" ? "font-medium" : "font-medium text-ink-muted"}>
              {accessLabel(site.access, shared)}
            </span>
            {site.access.note && <span className="mt-0.5 block text-caption text-ink-muted">{site.access.note}</span>}
          </Fact>
          <Fact label={t("fact.address")}>
            <span className="inline-flex items-start gap-1.5">
              <IconPin width={16} height={16} className="mt-0.5 shrink-0 text-ink-muted" />
              <span>
                {site.address ?? site.locality}
                {site.coordinates.approximate && (
                  <span className="block text-caption text-ink-muted">
                    {t("fact.approximate")}
                  </span>
                )}
              </span>
            </span>
          </Fact>
          {site.phone && (
            <Fact label={t("fact.phone")}>
              <a href={telHref(site.phone)} className="font-medium text-ink underline underline-offset-4">
                {phoneDisplay(site.phone)}
              </a>
            </Fact>
          )}
          <Fact label={t("fact.web")}>
            {site.officialUrl ? (
              <a href={site.officialUrl} target="_blank" rel="noreferrer" className="font-medium text-ink underline underline-offset-4">
                {hostname(site.officialUrl)}
              </a>
            ) : (
              <span className="text-ink-muted">{t("fact.noWeb")}</span>
            )}
          </Fact>
        </dl>
      </section>
      {isPage && <ActionBar site={site} variant={variant} hasVisit={stops.length > 0} />}
      </div>

      {isPage && nearby}

      {stops.length > 0 && (
        <section aria-labelledby={`${headingId}-stops`} className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <H2 id={`${headingId}-stops`} className={sectionTitle}>
              {t.plural("guided", stops.length)}
            </H2>
          </div>
          <Link href={`/lugares/${site.slug}/visita`} className="btn btn-primary w-full md:w-auto md:self-start">
            <IconHeadphones width={18} height={18} />
            {t("startGuided")}
          </Link>
          <StopsPlan site={site} stops={stops} />
          <ol className="flex flex-col divide-y divide-stone border-y border-stone">
            {stops.map((stop) => {
              const own = storiesForStop(stop.id);
              return (
                <li key={stop.id}>
                  <details className="group">
                    <summary className="flex min-h-target cursor-pointer items-baseline gap-3 py-3">
                      <span className="w-5 shrink-0 text-caption font-semibold tabular-nums text-ink-muted">{stop.order}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-body font-semibold text-ink">{stop.name}</span>
                        {stop.tagline && <span className="block text-caption text-ink-muted">{stop.tagline}</span>}
                      </span>
                      {stop.audio && (
                        <span className="shrink-0 text-caption tabular-nums text-ink-muted">
                          <span className="sr-only">{t("audioOf")} </span>
                          {t("audioMinutes", { minutes: Math.max(1, Math.round(stop.audio.durationSeconds / 60)) })}
                        </span>
                      )}
                    </summary>
                    <div className="flex flex-col gap-6 pb-8 pt-2">
                      {stop.audio && <AudioPlayer audio={stop.audio} title={stop.name} shown={stop.shown} />}
                      {own.map((story) => (
                        <article key={story.id} className="flex flex-col gap-2">
                          <Paragraphs text={story.body} className="text-body leading-relaxed text-ink" />
                          <StoryEvidence story={story} collapsible />
                        </article>
                      ))}
                      {stop.podcasts && <StopPodcasts podcasts={stop.podcasts} shown={stop.shown} />}
                      {stop.models && <StopModels models={stop.models} />}
                      {stop.videos && <StopVideos videos={stop.videos} shown={stop.shown} />}
                      {stop.panoramas && <StopPanoramas panoramas={stop.panoramas} />}
                      {stop.videos360 && <StopVideos360 videos={stop.videos360} />}
                      <Gallery images={stop.gallery} label={t("imagesOf", { name: stop.name })} />
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {(stories.length > 0 || single?.audio) && (
        <section aria-labelledby={`${headingId}-stories`} className="flex flex-col gap-3">
          <H2 id={`${headingId}-stories`} className={sectionTitle}>
            {t("stories")}
          </H2>
          {single?.audio && <AudioPlayer audio={single.audio} title={site.name} shown={single.shown} />}
          {stories.map((story) => (
            <article key={story.id} className="max-w-measure border-t border-stone pt-4">
              <H3 className="text-lead font-semibold text-ink" lang={contentLang(story)}>
                {story.title}
              </H3>
              <p className="mt-0.5 text-caption text-ink-muted">{t("readingTime", { minutes: story.minutes })}</p>
              <div lang={contentLang(story)}>
                <Paragraphs text={story.body} className="mt-2 text-body leading-relaxed text-ink" />
              </div>
              <StoryEvidence story={story} className="mt-3" collapsible />
            </article>
          ))}
        </section>
      )}

      {single?.podcasts && <StopPodcasts podcasts={single.podcasts} shown={single.shown} />}
      {single?.models && <StopModels models={single.models} />}
      {single?.videos && <StopVideos videos={single.videos} shown={single.shown} />}
      {single?.panoramas && <StopPanoramas panoramas={single.panoramas} />}
      {single?.videos360 && <StopVideos360 videos={single.videos360} />}
      {single && single.gallery.length > 1 && <Gallery images={single.gallery.slice(1)} label={t("imagesOf", { name: site.name })} />}

      <PiecesSection
        headingId={`${headingId}-pieces-found`}
        title={t("piecesFound")}
        intro={t("piecesFoundIntro")}
        items={piecesFromSite(site.id)}
        from="origin"
        level={isPage ? 2 : 3}
      />
      <PiecesSection headingId={`${headingId}-pieces-museum`} title={t("piecesMuseum")} items={piecesInMuseum(site.id)} from="museum" level={isPage ? 2 : 3} />

      <section aria-labelledby={`${headingId}-claims`} className="flex flex-col gap-3">
        <H2 id={`${headingId}-claims`} className={sectionTitle}>
          {t("claims")}
        </H2>
        {claims.length === 0 ? (
          <p className="flex items-start gap-2 text-caption text-ink-muted">
            <IconInfo width={16} height={16} className="mt-0.5 shrink-0" />
            {t("noClaims")}
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {claims.map((c) => (
              <ClaimCard key={c.id} claim={c} />
            ))}
          </ul>
        )}
        <EvidenceLegend />
      </section>

      {site.sources && site.sources.length > 0 && (
        <section aria-labelledby={`${headingId}-sources`} className="flex flex-col gap-2">
          <H2 id={`${headingId}-sources`} className={sectionTitle}>
            {t("sources")}
          </H2>
          <ul className="flex flex-col gap-1 text-caption">
            {site.sources.map((source) => (
              <li key={source.title}>
                {source.url ? (
                  <a href={source.url} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4">
                    {source.title}
                  </a>
                ) : (
                  source.title
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );

  if (isPage) {
    return (
      <article aria-labelledby={headingId} className="mx-auto w-full max-w-content">
        {onClose && (
          <div className="px-4 pt-3 md:px-8">
            <button
              type="button"
              onClick={onClose}
              className="back-link"
            >
              <IconChevronLeft width={18} height={18} />
              {common("back")}
            </button>
          </div>
        )}
        {content}
      </article>
    );
  }

  return (
    <article aria-labelledby={headingId} className="slide-in-right flex h-full min-h-0 flex-col bg-ivory">
      <div className="flex items-center justify-between border-b border-stone bg-surface px-4 py-1.5">
        <p className="text-caption font-medium text-ink-muted">{t("panelTitle")}</p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closePanel")}
            className="grid h-11 w-11 place-items-center rounded-full text-ink-muted hover:bg-surface-muted"
          >
            <IconClose />
          </button>
        )}
      </div>
      <div className="relative min-h-0 flex-1 overflow-y-auto">{content}</div>
      <ActionBar site={site} variant={variant} hasVisit={stops.length > 0} />
    </article>
  );
}
