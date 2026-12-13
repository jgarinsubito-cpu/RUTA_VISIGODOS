"use client";
/**
 * One assistant turn: text with inline place chips, a carousel of mentioned places, the sources
 * drawer, an explicit (never automatic) trip suggestion and follow-up prompts.
 */
import type { AssistantAnswer, Citation, SiteId } from "@/domain/types";
import { getPublishedClaim, getRoute, getSite } from "@/data/content";
import { proposeAdd, proposeFromRoute, routeMinutes } from "@/domain/planner";
import { formatClock } from "@/domain/time";
import { formatDuration } from "@/lib/labels";
import { Link } from "@/i18n/navigation";
import { actions, getAppState, useAppState } from "@/state/store";
import { IconInfo, IconPlus, IconRoute, IconTrip } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { Carousel } from "@/components/shared/Carousel";
import { ClaimBody } from "@/components/shared/Claim";
import { SiteCard } from "@/components/shared/SiteCard";
import { mergePlaceNames, paragraphs, parseInline } from "./format";

function proposeSafely(make: () => ReturnType<typeof proposeAdd>, failed: string) {
  if (getAppState().pendingProposal) return;
  try {
    actions.propose(make());
  } catch {
    actions.notify(failed);
  }
}

function PlaceChip({ siteId, selected }: { siteId: SiteId; selected: boolean }) {
  const t = useT("chat");
  const site = getSite(siteId);
  if (!site) return null;
  return (
    <button
      type="button"
      onClick={() => actions.selectSite(siteId)}
      aria-pressed={selected}
      className={`inline font-semibold text-ink underline decoration-1 underline-offset-4 hover:decoration-2 ${
        selected ? "decoration-ink decoration-2" : "decoration-ink/40"
      }`}
    >
      {site.name}
      <span className="sr-only"> {t("message.placeChipSr")}</span>
    </button>
  );
}

function AnswerText({ text, selectedSiteId }: { text: string; selectedSiteId: SiteId | null }) {
  return (
    <div className="flex flex-col gap-3 text-body leading-relaxed text-ink">
      {paragraphs(text).map((p, i) => (
        <p key={i} className="whitespace-pre-line">
          {mergePlaceNames(parseInline(p), (id) => getSite(id)?.name).map((part, j) =>
            part.type === "text" ? (
              <span key={j}>{part.value}</span>
            ) : (
              <PlaceChip key={j} siteId={part.siteId} selected={part.siteId === selectedSiteId} />
            ),
          )}
        </p>
      ))}
    </div>
  );
}

/**
 * Citations are re-read from the live catalog: saved chats keep only what is still published, with
 * its current evidence level and source, and say when a source was withdrawn.
 */
function Sources({ citations }: { citations: Citation[] }) {
  const t = useT("chat");
  if (citations.length === 0) return null;
  const live = citations.map((c) => getPublishedClaim(c.claimId)).filter((c) => c !== undefined);
  const withdrawn = citations.length - live.length;
  return (
    <>
      {withdrawn > 0 && (
        <p className="notice notice-warn">
          <IconInfo width={18} height={18} className="mt-0.5 shrink-0 text-warn" />
          {t.plural("sources.withdrawn", withdrawn)}
        </p>
      )}
      {live.length > 0 && (
        <details className="group rounded-card border border-stone bg-surface [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-card px-4 text-body font-semibold text-ink">
            <span>
              {t("sources.title", { count: live.length })}
              <span className="ml-2 font-normal text-ink-muted">{t("sources.evidence")}</span>
            </span>
            <span aria-hidden="true" className="inline-block text-ink-muted group-open:rotate-180 motion-safe:transition-transform">
              ▾
            </span>
          </summary>
          <ol className="flex flex-col gap-2 border-t border-stone px-4 py-3">
            {live.map((claim) => (
              <li key={claim.id} className="flex flex-col gap-1 border-b border-stone pb-3 last:border-b-0 last:pb-0">
                <ClaimBody claim={claim} />
              </li>
            ))}
          </ol>
        </details>
      )}
    </>
  );
}

function SuggestedAction({ action }: { action: NonNullable<AssistantAnswer["suggestedAction"]> }) {
  const t = useT("chat");
  const stops = useAppState((s) => s.trip.stops);
  const sourceRouteId = useAppState((s) => s.trip.sourceRouteId);
  const pending = useAppState((s) => s.pendingProposal !== null);
  const box = "flex flex-col gap-2 rounded-card border border-stone bg-surface p-3 md:flex-row md:items-center md:justify-between";
  const primary =
    "btn btn-primary";

  if (action.type === "add-stop") {
    const site = getSite(action.siteId);
    if (!site) return null;
    const stop = stops.find((s) => s.siteId === site.id);
    if (stop) {
      return (
        <div className={box}>
          <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-ink">
            <IconTrip width={18} height={18} className="shrink-0 text-ok" />
            {t("action.inTrip", { site: site.name, time: formatClock(stop.visitStart ?? stop.arrival) })}
          </p>
          <Link href="/mi-viaje" className="btn btn-tertiary self-start">
            {t("action.viewTrip")}
          </Link>
        </div>
      );
    }
    return (
      <div className={box}>
        <p className="text-caption text-ink-muted">{t("action.review")}</p>
        <button
          type="button"
          disabled={pending}
          onClick={() => proposeSafely(() => proposeAdd(getAppState().trip, site.id), t("recalcFailed"))}
          className={primary}
        >
          <IconPlus width={18} height={18} />
          {t("action.add", { site: site.name })}
        </button>
      </div>
    );
  }

  const route = getRoute(action.routeId);
  if (!route) return null;
  const followsRoute =
    sourceRouteId === route.id &&
    stops.length === route.stopIds.length &&
    stops.every((s, i) => s.siteId === route.stopIds[i]);
  if (followsRoute) {
    return (
      <div className={box}>
        <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-ink">
          <IconTrip width={18} height={18} className="shrink-0 text-ok" />
          {t("action.followsRoute", { route: route.name })}
        </p>
        <Link href="/mi-viaje" className="btn btn-tertiary self-start">
          {t("action.viewTrip")}
        </Link>
      </div>
    );
  }
  return (
    <div className={box}>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="inline-flex items-center gap-1.5 text-body font-semibold text-ink">
          <IconRoute width={18} height={18} className="shrink-0 text-accent" />
          {t("action.route", { route: route.name })}
        </p>
        <p className="text-caption text-ink-muted">
          {t.plural(stops.length > 0 ? "action.routeSummaryReplaces" : "action.routeSummary", route.stopIds.length, {
            duration: formatDuration(routeMinutes(route)),
            transport: t(`transport.${route.transport}`),
          })}
        </p>
        {route.demo && <DemoBadge className="self-start" />}
      </div>
      <button
        type="button"
        disabled={pending}
        onClick={() => proposeSafely(() => proposeFromRoute(getAppState().trip, route), t("recalcFailed"))}
        className={primary}
      >
        <IconTrip width={18} height={18} />
        {t("action.proposeRoute")}
      </button>
    </div>
  );
}

export function AssistantMessage({
  answer,
  text,
  latest,
  sending,
  onPrompt,
}: {
  answer?: AssistantAnswer;
  text: string;
  latest: boolean;
  sending: boolean;
  onPrompt: (text: string) => void;
}) {
  const t = useT("chat");
  const selectedSiteId = useAppState((s) => s.selectedSiteId);
  const sites = (answer?.placeIds ?? []).filter((id, i, all) => all.indexOf(id) === i).map(getSite).filter((s) => s !== undefined);

  return (
    <div className="flex gap-3">
      <span
        aria-hidden="true"
        className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-2xs font-bold text-on-primary"
      >
        RV
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <p className="sr-only">{t("message.saysSr")}</p>
        {answer?.abstained ? (
          <div className="notice notice-warn flex-col gap-2 p-4 text-body">
            <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-ink">
              <IconInfo width={18} height={18} className="shrink-0 text-warn" />
              {t("message.notInSources")}
            </p>
            <AnswerText text={text} selectedSiteId={selectedSiteId} />
          </div>
        ) : (
          <AnswerText text={text} selectedSiteId={selectedSiteId} />
        )}
        {answer?.generalKnowledge && !answer.abstained && (
          <p className="notice notice-warn">
            <IconInfo width={18} height={18} className="mt-0.5 shrink-0 text-warn" aria-hidden="true" />
            {t("message.generalKnowledge")}
          </p>
        )}

        {sites.length > 0 && (
          <Carousel label={t("message.places")}>
            {sites.map((site) => (
              <li key={site.id} className="shrink-0 snap-start">
                <SiteCard
                  site={site}
                  variant="compact"
                  selected={site.id === selectedSiteId}
                  onSelect={(id) => actions.selectSite(id)}
                />
              </li>
            ))}
          </Carousel>
        )}

        {answer && <Sources citations={answer.citations} />}
        {answer?.suggestedAction && <SuggestedAction action={answer.suggestedAction} />}


        {latest && answer && answer.suggestedPrompts.length > 0 && (
          <div>
            <h3 className="sr-only">{t("suggestedPrompts")}</h3>
            <ul className="flex flex-wrap gap-2">
              {answer.suggestedPrompts.map((p) => (
                <li key={p}>
                  <button
                    type="button"
                    disabled={sending}
                    onClick={() => onPrompt(p)}
                    className="chip h-auto py-2 text-left text-body font-normal disabled:opacity-60"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
