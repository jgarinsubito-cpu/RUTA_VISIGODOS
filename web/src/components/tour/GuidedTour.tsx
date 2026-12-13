"use client";
/**
 * Guided tour (VoiceMap-style start screen + stop-by-stop view) of a route or of the stops inside
 * one place (domain/tour). Live mode opens each stop when the visitor walks into its zone
 * (domain/geo geofencing) and also works by hand; indoor stops are always chosen by hand; virtual
 * mode steps through from anywhere. Audio plays only when asked: the recorded narration of the
 * stop when it has one, otherwise the browser reads the text. Location and progress stay on this
 * device.
 */
import { Link } from "@/i18n/navigation";
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { T } from "@/i18n/types";
import { useT } from "@/components/shell/I18nProvider";
import type { Story } from "@/domain/types";
import type { TourStop } from "@/domain/tour";
import { getRoute, getSite, storiesForSite, storiesForStop, stopsForSite, tourStopsForRoute, tourStopsForSite } from "@/data/content";
import { distanceMeters, formatDistance, MAX_ACCURACY_M, updateGeofence } from "@/domain/geo";
import { routeMinutes } from "@/domain/planner";
import { actions, useAppState } from "@/state/store";
import { directionsUrl } from "@/lib/directions";
import { aerialFirst, planStops, StopsPlanView } from "./StopsPlan";
import { formatDuration, KIND_LABEL, TRANSPORT_LABEL } from "@/lib/labels";
import { useGeolocation, type GeoStatus } from "@/lib/useGeolocation";
import { useSpeech } from "@/lib/useSpeech";
import { SiteImage } from "@/components/shared/SiteImage";
import { Zoomable } from "@/components/shared/Lightbox";
import { toLightbox } from "@/components/shared/lightbox-image";
import { Gallery, Paragraphs } from "@/components/shared/Gallery";
import { AudioPlayer } from "./AudioPlayer";
import { OfflinePack, useOnline } from "./OfflinePack";
import { StopModels } from "./StopModels";
import { StopPanoramas } from "./StopPanoramas";
import { StopPodcasts } from "./StopPodcasts";
import { StopVideos } from "./StopVideos";
import { StopVideos360 } from "./StopVideos360";
import { PiecesSection } from "@/components/shared/PieceCard";
import { pieces } from "@/data/content";
import { IllustratedRouteMap } from "./IllustratedRouteMap";
import { StoryEvidence } from "@/components/shared/Claim";
import { EvidenceLegend } from "@/components/shared/EvidenceBadge";
import { DemoBadge, NonVisigothicBadge } from "@/components/shared/DemoBadge";
import {
  IconBattery,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconDirections,
  IconHeadphones,
  IconInfo,
  IconLocate,
  IconPause,
  IconPin,
  IconPlay,
  IconResume,
  IconSpeaker,
} from "@/components/shell/icons";

type View = "start" | "tour";

const secondaryButton = "btn btn-secondary gap-1.5 px-3.5";

/**
 * Sticky to the bottom of the screen, just above the phone's bottom nav (docs/rediseno-visual.md
 * 4.1.1): the visit's step bar, and the start button while it is lower than the screen.
 */
const THUMB = "sticky bottom-[calc(var(--mobile-nav)+env(safe-area-inset-bottom))] z-20 md:bottom-0";

/**
 * What is read and shown at a stop: its published stories (with the claims they rest on); for a
 * place without stops, or a stop that is the only one of its place, the place's stories; else a
 * practical description, which is not a validated claim.
 */
function narration(t: TourStop, tr: T<"tour">): { title: string; text: string; stories: Story[] } {
  const own = t.stop ? storiesForStop(t.stop.id) : [];
  const stories = own.length > 0 ? own : !t.stop || stopsForSite(t.site.id).length === 1 ? storiesForSite(t.site.id) : [];
  if (stories.length > 0) {
    return { title: stories[0].title.replace(/ \(\d+\/\d+\)$/, ""), text: stories.map((s) => s.body).join("\n\n"), stories };
  }
  return { title: t.stop ? t.stop.name : tr("aboutPlace"), text: t.stop?.tagline ?? t.site.summary, stories: [] };
}

/** The photo of a stop: the first of its gallery, else its place's. */
function stopPicture(t: TourStop) {
  return { name: t.name, imageTone: t.site.imageTone, imageCredit: t.site.imageCredit, image: t.stop?.gallery[0] ?? t.site.image };
}

export type TourSourceRef = { kind: "route"; id: string } | { kind: "site"; id: string };

/** A translated sentence with one placeholder rendered as a node (the other values already filled in). */
function withNode(text: string, token: string, node: ReactNode): ReactNode {
  return text.split(`{${token}}`).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && node}
      {part}
    </Fragment>
  ));
}

function LocationLine({ status, fix, target }: { status: GeoStatus; fix: { lat: number; lng: number; accuracy: number } | null; target: TourStop }) {
  const t = useT("tour");
  if (status === "locating") return <>{t("location.locating")}</>;
  if (status === "denied") return <>{t("location.denied")}</>;
  if (status === "unavailable") return <>{t("location.unavailable")}</>;
  if (!fix) return null;
  if (MAX_ACCURACY_M < fix.accuracy) return <>{t("location.imprecise", { distance: formatDistance(fix.accuracy) })}</>;
  const distance = <span className="font-semibold text-ink">{formatDistance(distanceMeters(fix, target.coordinates))}</span>;
  return <>{withNode(t("location.distanceTo", { name: target.name }), "distance", distance)}</>;
}

export function GuidedTour({ source }: { source: TourSourceRef }) {
  const t = useT("tour");
  const shared = useT("shared");
  const route = source.kind === "route" ? getRoute(source.id) : undefined;
  const place = source.kind === "site" ? getSite(source.id) : undefined;
  const tourId = source.id;
  const stops = useMemo(() => (route ? tourStopsForRoute(route) : place ? tourStopsForSite(place) : []), [route, place]);
  const saved = useAppState((s) => (s.tour?.tourId === tourId ? s.tour : null));
  const [view, setView] = useState<View>("start");
  const [locating, setLocating] = useState(false);
  const [howOpen, setHowOpen] = useState(false);
  const { fix, status } = useGeolocation(locating);
  const online = useOnline();
  const speech = useSpeech();
  const insideRef = useRef<string | null>(null);

  const live = saved?.mode === "live";
  const index = Math.min(saved?.currentIndex ?? 0, Math.max(0, stops.length - 1));
  const stop = stops[index];
  const finished = saved !== null && saved.visitedStopIds.length === stops.length && stops.length > 0;

  // Geofencing: entering a stop's zone opens that stop and records the arrival.
  useEffect(() => {
    if (!fix || view !== "tour" || !live) return;
    const update = updateGeofence(stops, fix, insideRef.current);
    insideRef.current = update.insideId;
    if (update.entered) {
      actions.markTourArrival(update.entered, stops.findIndex((s) => s.id === update.entered));
      if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(160);
    }
  }, [fix, view, live, stops]);

  if ((!route && !place) || stops.length === 0 || !stop) return null;
  const first = stops[0];
  const title = route ? route.name : t("visitTitle", { name: place!.name });
  const backHref = route ? `/rutas/${route.slug}` : `/lugares/${place!.slug}`;
  const backLabel = route ? route.name : place!.name;
  const tourHref = route ? `/rutas/${route.slug}/recorrido` : `/lugares/${place!.slug}/visita`;
  // Pages the tour links to, saved with it: the route or place page and each place's page.
  const tourPages = [backHref, ...new Set(stops.map((s) => `/lugares/${s.site.slug}`))];
  const illustrated = route?.illustratedMap;
  const stopNumbers = new Map(stops.map((s, i) => [s.id, i + 1]));
  const stopNames = new Map(stops.map((s) => [s.id, s.name]));
  const isDemo = route ? route.demo : place!.demo;
  // Every stop indoors (a museum): location cannot detect arrivals, so it is not asked for.
  const allManual = stops.every((s) => s.manualOnly);
  const audioMinutes = Math.round(stops.reduce((sum, s) => sum + (s.stop?.audio?.durationSeconds ?? 0), 0) / 60);
  const meta = route
    ? t("meta.route", { transport: TRANSPORT_LABEL[route.transport], duration: formatDuration(routeMinutes(route)) })
    : t("meta.walk", { duration: formatDuration(Math.max(place!.visitMinutes, audioMinutes)) });

  function start(mode: "live" | "virtual", withLocation: boolean) {
    speech.stop();
    actions.startTour(tourId, mode, 0);
    insideRef.current = null;
    setLocating(withLocation);
    setView("tour");
  }

  function go(to: number) {
    speech.stop();
    actions.setTourStop(Math.min(Math.max(0, to), stops.length - 1));
  }

  if (view === "start") {
    return (
      <div className="mx-auto flex w-full max-w-content flex-col gap-5 px-4 pb-12 pt-4 md:px-8 md:pt-8">
        <Link
          href={backHref}
          className="back-link"
        >
          <IconChevronLeft width={18} />
          {backLabel}
        </Link>

        <figure>
          <SiteImage site={stopPicture(first)} aspect="aspect-[16/10] md:aspect-[4/3]" rounded="rounded-card" whole priority sizes="(min-width: 768px) 672px, 100vw" />
          <figcaption className="mt-2 flex items-center gap-1.5 text-caption text-ink-muted">
            <IconPin width={14} />
            {t("startPoint", { name: first.name })}
          </figcaption>
        </figure>

        <header className="flex flex-col gap-2">
          <p className="text-caption text-ink-muted">
            {audioMinutes > 0
              ? t("header.withAudio", { stops: stops.length, meta, minutes: audioMinutes })
              : t("header", { stops: stops.length, meta })}
          </p>
          <h1 className="font-display text-heading leading-tight text-ink md:text-heading-lg">{title}</h1>
          {isDemo && <DemoBadge className="self-start" />}
        </header>

        {/* The primary stays within reach of the thumb until its place in the page comes up: it is a
            direct child of the page column, because a sticky element only moves inside its parent. */}
          {saved && !finished ? (
            <>
              <div className={`${THUMB} -mx-4 bg-ivory px-4 py-2 md:static md:m-0 md:p-0`}>
                <button type="button" onClick={() => { setLocating(live); setView("tour"); }} className="btn btn-primary w-full">
                  <IconResume width={18} />
                  {t("start.continue", { current: index + 1, total: stops.length })}
                </button>
              </div>
              <button type="button" onClick={() => start("live", !allManual)} className="btn btn-tertiary self-center">
                {t("start.restart")}
              </button>
            </>
          ) : (
            <>
              <div className={`${THUMB} -mx-4 bg-ivory px-4 py-2 md:static md:m-0 md:p-0`}>
                <button type="button" onClick={() => start("live", !allManual)} className="btn btn-primary w-full">
                  <IconPlay width={17} />
                  {allManual ? t("start.visit") : t("start.tour")}
                </button>
              </div>
              <p className="text-center text-caption text-ink-muted">
                {allManual ? t("start.indoorNote") : t("start.locationNote")}
              </p>
            </>
          )}
          {!allManual && (
            <button type="button" onClick={() => start("virtual", false)} className="btn btn-secondary">
              <IconHeadphones width={18} />
              {saved && !finished ? t("start.restartVirtual") : t("start.virtual")}
            </button>
          )}

        <div aria-live="polite" className="notice min-h-12 items-center justify-center text-center">
          <IconPin width={18} className="shrink-0 text-ink" />
          {locating ? (
            <span>
              <LocationLine status={status} fix={fix} target={first} />
            </span>
          ) : (
            <button type="button" onClick={() => setLocating(true)} className="min-h-11 font-semibold text-ink underline underline-offset-4">
              {t("start.distance")}
            </button>
          )}
        </div>

        <OfflinePack tourId={tourId} title={title} href={tourHref} pages={tourPages} stops={stops} extra={illustrated ? [illustrated.src] : []} />

        {illustrated && <IllustratedRouteMap map={illustrated} stopNumbers={stopNumbers} stopNames={stopNames} />}

        <ol className="flex flex-col divide-y divide-stone border-y border-stone">
          {stops.map((s, i) => (
            <li key={s.id} className="flex items-baseline gap-3 py-3">
              <span className="w-5 shrink-0 text-caption font-semibold tabular-nums text-ink-muted">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-body font-semibold text-ink">{s.name}</span>
                {route && s.stop && s.site.name !== s.name && <span className="block text-caption text-ink-muted">{s.site.name}</span>}
              </span>
              {s.stop?.audio && (
                <span className="shrink-0 text-caption tabular-nums text-ink-muted">
                  <span className="sr-only">{t("list.audio", { minutes: Math.max(1, Math.round(s.stop.audio.durationSeconds / 60)) })}</span>
                  <span aria-hidden="true">{t("list.minutes", { minutes: Math.max(1, Math.round(s.stop.audio.durationSeconds / 60)) })}</span>
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap gap-2">
          <a href={directionsUrl({ ...first.site, name: first.name, coordinates: first.coordinates })} target="_blank" rel="noreferrer" className={secondaryButton}>
            <IconDirections width={18} />
            {t("directions")}
            <span className="sr-only">{t("directions.startSr")}</span>
          </a>
          <button type="button" onClick={() => setHowOpen((o) => !o)} aria-expanded={howOpen} className={secondaryButton}>
            <IconInfo width={18} />
            {t("how")}
          </button>
        </div>
        {howOpen && (
          <ul className="flex max-w-measure list-disc flex-col gap-1.5 pl-5 text-body text-ink">
            <li>{t("how.arrival")}</li>
            <li>{t("how.virtual")}</li>
            <li>{t("how.listen")}</li>
            <li>{t("how.indoor")}</li>
            <li>{t("how.privacy")}</li>
            <li>{t("how.approximate")}</li>
          </ul>
        )}

        <ul className="flex flex-col gap-2 text-caption text-ink-muted">
          <li className="inline-flex items-center gap-1.5">
            <IconHeadphones width={15} />
            {t("tip.headphones")}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <IconBattery width={15} />
            {t("tip.charge")}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <IconLocate width={15} />
            {t("tip.location")}
          </li>
        </ul>
      </div>
    );
  }

  const reached = saved?.visitedStopIds.includes(stop.id) ?? false;
  const text = narration(stop, t);
  const audio = stop.stop?.audio;
  const moreImages = stop.stop?.gallery.slice(1) ?? [];
  const picture = stopPicture(stop).image;
  const last = index === stops.length - 1;

  return (
    <div className="mx-auto flex w-full max-w-content flex-col gap-5 px-4 pt-4 md:px-8 md:pt-8">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            speech.stop();
            setView("start");
          }}
          className="back-link"
        >
          <IconChevronLeft width={18} />
          {t("backToTour")}
        </button>
        <p className="text-body font-semibold text-ink">
          {t("stopOf", { current: index + 1, total: stops.length })}
        </p>
      </div>

      <ol aria-label={t("progress.label")} className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${stops.length}, minmax(0, 1fr))` }}>
        {stops.map((s, i) => {
          const done = saved?.visitedStopIds.includes(s.id);
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === index ? "step" : undefined}
                aria-label={t(done ? "progress.stopVisited" : "progress.stop", { number: i + 1, name: s.name })}
                className="flex min-h-11 w-full items-center"
              >
                <span
                  className={`h-1.5 w-full rounded-full transition-colors duration-300 ${
                    i === index ? "bg-ink" : done ? "bg-ink/45" : "bg-stone"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ol>

      <figure className="flex flex-col gap-1.5">
        {picture ? (
          <Zoomable key={stop.id} images={[toLightbox(picture, shared)]}>
            <SiteImage site={stopPicture(stop)} aspect="aspect-[16/10]" rounded="rounded-card" whole priority sizes="(min-width: 768px) 672px, 100vw" />
          </Zoomable>
        ) : (
          <SiteImage key={stop.id} site={stopPicture(stop)} aspect="aspect-[16/10]" rounded="rounded-card" whole priority sizes="(min-width: 768px) 672px, 100vw" />
        )}
        {picture && (
          <figcaption className="text-2xs text-ink-muted">
            {picture.caption && <span className="text-ink">{picture.caption} </span>}
            {picture.author} · {picture.license}
          </figcaption>
        )}
      </figure>

      <header className="flex flex-col gap-1.5">
        <p className="text-caption text-ink-muted">
          {stop.site.locality} · {stop.stop ? stop.site.name : (stop.site.category ?? KIND_LABEL[stop.site.kind])}
        </p>
        <h1 className="font-display text-heading leading-tight text-ink">{stop.name}</h1>
        <p className="flex flex-wrap items-center gap-x-2">
          {stop.site.demo && <DemoBadge />}
          {!stop.site.visigothic && <NonVisigothicBadge />}
        </p>
      </header>

      {!online && (
        <p role="status" className="notice notice-warn">
          {t("offlineNotice")}
        </p>
      )}

      <p aria-live="polite" className="notice min-h-12 items-center">
        {reached ? (
          <>
            <IconCheck width={18} className="shrink-0 text-ok" />
            <span className="font-semibold text-ink">{t("arrived", { name: stop.name })}</span>
          </>
        ) : saved?.mode === "virtual" ? (
          <>
            <IconHeadphones width={18} className="shrink-0" />
            {t("virtualHint")}
          </>
        ) : stop.manualOnly ? (
          <>
            <IconInfo width={18} className="shrink-0" />
            {t("indoorHint")}
          </>
        ) : locating ? (
          <>
            <IconPin width={18} className="shrink-0" />
            <span>
              <LocationLine status={status} fix={fix} target={stop} />
            </span>
          </>
        ) : (
          <>
            <IconLocate width={18} className="shrink-0" />
            <button type="button" onClick={() => setLocating(true)} className="min-h-11 font-semibold text-ink underline underline-offset-4">
              {t("enableLocation")}
            </button>
          </>
        )}
      </p>

      {stops.length > 0 && (
        <details className="max-w-measure border-t border-stone pt-2">
          <summary className="min-h-11 cursor-pointer content-center text-body font-semibold text-ink underline-offset-4 hover:underline">
            {t("stopsMap")}
          </summary>
          <div className="mt-2 flex flex-col gap-2">
            <StopsPlanView
              stops={planStops(stop.site, stops.map((s) => ({ id: s.id, name: s.name, coordinates: s.stop ? s.stop.coordinates : s.coordinates })))}
              currentIndex={index}
              fix={fix}
              aerial={aerialFirst(stop.site)}
            />
            <p className="text-caption text-ink-muted">{fix ? t("stopsMap.withPosition") : t("stopsMap.noPosition")}</p>
          </div>
        </details>
      )}

      <section aria-labelledby="tour-story" className="flex max-w-measure flex-col gap-4">
        <h2 id="tour-story" className="font-display text-title text-ink">
          {text.title}
        </h2>
        {audio && <AudioPlayer audio={audio} title={stop.name} shown={stop.stop?.shown} />}
        <Paragraphs text={text.text} className="text-body leading-relaxed text-ink" />
        {text.stories.length > 0 ? (
          <>
            <details className="border-t border-stone pt-2">
              <summary className="min-h-11 cursor-pointer content-center text-body font-semibold text-ink underline-offset-4 hover:underline">
                {t("basis")}
              </summary>
              <div className="mt-2 flex flex-col gap-3">
                {text.stories.map((story) => (
                  <StoryEvidence key={story.id} story={story} />
                ))}
                <EvidenceLegend />
              </div>
            </details>
          </>
        ) : (
          <p className="text-caption text-ink-muted">{t("practical")}</p>
        )}
        <div className="flex flex-wrap gap-2">
          {!audio && speech.supported && (
            <button
              type="button"
              onClick={() => (speech.speaking ? speech.stop() : speech.speak(`${stop.name}. ${text.text}`))}
              aria-pressed={speech.speaking}
              className={secondaryButton}
            >
              {speech.speaking ? <IconPause width={18} /> : <IconSpeaker width={18} />}
              {speech.speaking ? t("stopSpeaking") : t("listen")}
            </button>
          )}
          <a href={directionsUrl({ ...stop.site, name: stop.name, coordinates: stop.coordinates })} target="_blank" rel="noreferrer" className={secondaryButton}>
            <IconDirections width={18} />
            {t("directions")}
            <span className="sr-only">{t("directions.sr")}</span>
          </a>
          <Link href={`/lugares/${stop.site.slug}`} className={secondaryButton}>
            {t("viewPlace")}
          </Link>
        </div>
        {(live || stop.manualOnly) && saved?.mode !== "virtual" && !reached && (
          <button
            type="button"
            onClick={() => actions.markTourArrival(stop.id, index)}
            className="btn btn-tertiary self-start"
          >
            {t("imHere")}
          </button>
        )}
      </section>

      {stop.stop?.podcasts && <StopPodcasts podcasts={stop.stop.podcasts} shown={stop.stop.shown} />}
      {stop.stop?.models && <StopModels models={stop.stop.models} />}
      {stop.stop?.videos && <StopVideos videos={stop.stop.videos} shown={stop.stop.shown} />}
      {stop.stop?.panoramas && <StopPanoramas panoramas={stop.stop.panoramas} />}
      {stop.stop?.videos360 && <StopVideos360 videos={stop.stop.videos360} />}
      {stop.stop && (
        <PiecesSection
          headingId={`pieces-${stop.stop.id}`}
          title={t("pieces")}
          items={pieces().filter((p) => p.originStopId === stop.stop!.id)}
          from="stop"
          level={3}
        />
      )}

      {moreImages.length > 0 && <Gallery images={moreImages} label={t("gallery", { name: stop.name })} />}

      {illustrated && (
        <details className="border-y border-stone">
          <summary className="min-h-target cursor-pointer content-center text-body font-semibold text-ink">{t("mapDetails")}</summary>
          <div className="mt-2">
            <IllustratedRouteMap
              map={illustrated}
              stopNumbers={stopNumbers}
              stopNames={stopNames}
              current={stop.id}
              onPin={(id) => go(stops.findIndex((s) => s.id === id))}
            />
          </div>
        </details>
      )}

      {/* Step bar (4.1.1): one 64px row over the bottom nav, so the stop keeps about 80% of a
          375×667 screen. The line repeats the progress above for the eye; the steps are there. */}
      <div className={`${THUMB} -mx-4 mt-7 border-t border-stone bg-surface px-4 pb-2 md:-mx-8 md:px-8`}>
        <div aria-hidden="true" className="mb-2 flex gap-1 pt-1">
          {stops.map((s, i) => (
            <span
              key={s.id}
              className={`h-1 flex-1 rounded-full ${i === index ? "bg-ink" : saved?.visitedStopIds.includes(s.id) ? "bg-ink/45" : "bg-stone"}`}
            />
          ))}
        </div>
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="btn btn-secondary gap-1.5 px-3">
          {/* Below 360 px the arrows give way so both labels stay on one line. */}
          <IconChevronLeft width={18} className="max-[359px]:hidden" />
          {t("previous")}
        </button>
        {last ? (
          <button
            type="button"
            onClick={() => {
              speech.stop();
              actions.endTour();
              setLocating(false);
              setView("start");
            }}
            className="btn btn-primary gap-1.5 px-3"
          >
            {t("finish")}
          </button>
        ) : (
          <button type="button" onClick={() => go(index + 1)} className="btn btn-primary gap-1.5 px-3">
            {t("nextStop")}
            <IconChevronRight width={18} className="max-[359px]:hidden" />
          </button>
        )}
      </div>
      </div>

    </div>
  );
}
