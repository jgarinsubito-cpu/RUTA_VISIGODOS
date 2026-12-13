"use client";
/**
 * "Tiempo y tráfico" in Mi viaje (shown once the trip has a date): rain, storms, heat, frost, gusts and traffic incidents for the
 * trip's places and days, each with its source and time. When a different order keeps the outdoor
 * places drier, the assistant offers it as a proposal to review (never applied by itself).
 */
import { formatShortDate } from "@/lib/hours";
import { useTripConditions } from "@/lib/useTripConditions";
import type { Advisory } from "@/domain/conditions";
import type { Trip } from "@/domain/types";
import { actions, useAppState } from "@/state/store";
import { IconInfo } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";

export function AdvisoryItem({ advisory, multiDay }: { advisory: Advisory; multiDay: boolean }) {
  const t = useT("conditions");
  const warning = advisory.severity === "warning";
  const date = formatShortDate(advisory.date);
  return (
    <li className={`notice ${warning ? "notice-warn" : ""} flex-col gap-1 text-body`}>
      <p className="flex flex-wrap items-center gap-2 text-caption font-semibold text-ink-muted">
        <span className="inline-flex items-center gap-1 text-ink">
          {warning && <IconInfo width={16} height={16} className="shrink-0 text-warn" aria-hidden="true" />}
          {warning ? t("severity.warning") : t("severity.info")}
        </span>
        <span aria-hidden="true">·</span>
        <span>{t(`kind.${advisory.kind}`)}</span>
        <span aria-hidden="true">·</span>
        <span>{multiDay ? t("dayDate", { day: advisory.day + 1, date }) : date}</span>
      </p>
      <p className="font-semibold text-ink">{advisory.title}</p>
      <p className="text-body text-ink">{advisory.detail}</p>
      <p className="text-caption text-ink-muted">{advisory.source}</p>
    </li>
  );
}

export function TripAdvisories({ trip }: { trip: Trip }) {
  const t = useT("conditions");
  const state = useTripConditions(trip);
  const pending = useAppState((s) => s.pendingProposal !== null);
  const multiDay = (trip.context.days ?? 1) > 1;

  let body: React.ReactNode;
  switch (state.status) {
    case "no-trip":
    case "past":
    // Without a date the itinerary already asks for one ("Elegir fecha"); no second prompt here.
    case "no-date":
      return null;
    case "too-early":
      body = <p className="text-caption text-ink-muted">{t("tooEarly", { date: formatShortDate(state.from) })}</p>;
      break;
    case "loading":
      body = <p className="text-caption text-ink-muted">{t("loading")}</p>;
      break;
    case "error":
      body = <p className="text-caption text-ink-muted">{t("error")}</p>;
      break;
    case "ready": {
      const { data, advisories, proposal } = state;
      const weatherDown = data.weatherStatus !== "ok";
      const trafficDown = data.trafficStatus !== "ok";
      const gaps = Number(weatherDown) + Number(trafficDown);
      const noneText = gaps === 2 ? t("unavailable.both") : weatherDown ? t("none.traffic") : trafficDown ? t("none.weather") : t("none.all");
      body = (
        <div className="flex flex-col gap-3">
          {advisories.length === 0 ? (
            <p className="text-body text-ink">
              {noneText}
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {advisories.map((a) => (
                <AdvisoryItem key={a.id} advisory={a} multiDay={multiDay} />
              ))}
            </ul>
          )}
          {proposal && (
            <div className="flex flex-col gap-2 rounded-card border border-stone bg-surface p-3 md:flex-row md:items-center md:justify-between">
              <p className="text-body text-ink">{t("proposal.offer")}</p>
              <button
                type="button"
                disabled={pending}
                onClick={() => actions.propose(proposal)}
                className="btn btn-primary shrink-0"
              >
                {t("proposal.see")}
              </button>
            </div>
          )}
          {gaps === 1 && advisories.length > 0 && <p className="text-caption text-ink-muted">{weatherDown ? t("unavailable.weather") : t("unavailable.traffic")}</p>}
          <p className="flex items-start gap-1.5 text-caption text-ink-muted">
            <IconInfo width={16} height={16} className="mt-0.5 shrink-0" />
            {t("disclaimer")}
          </p>
        </div>
      );
      break;
    }
  }

  return (
    <section aria-labelledby="trip-advisories" className="flex flex-col gap-2 rounded-card border border-stone bg-surface p-4">
      <h2 id="trip-advisories" className="text-body font-semibold text-ink">
        {t("title")}
      </h2>
      {body}
    </section>
  );
}
