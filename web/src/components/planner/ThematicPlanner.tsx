"use client";
/**
 * "Organiza tu recorrido": the tailored, theme-based planner. The visitor picks themes, days,
 * where they start, hours, transport, pace and profile; the plan updates as they choose and is
 * proposed to the trip for review (nothing changes until they accept). Where to eat, sleep and
 * rent a car is then chosen day by day in Mi viaje.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { useId, useState } from "react";
import { getSite, localities, showcase } from "@/data/content";
import { composeThematicPlan, type ThematicRequest } from "@/domain/thematic";
import { addDays, MAX_DAYS } from "@/domain/planner";
import { parseClock } from "@/domain/time";
import type { TransportMode, TravelPace, TripContext, VisitorProfile } from "@/domain/types";
import { formatShortDate } from "@/lib/hours";
import { useAppState } from "@/state/store";
import { requestPlan } from "@/components/tripview/proposals";
import { DayPicker, TimeSelect } from "@/components/shared/DateTimeFields";
import { NonVisigothicBadge } from "@/components/shared/DemoBadge";
import { IconInfo, IconRoute } from "@/components/shell/icons";

const PACES: readonly TravelPace[] = ["relaxed", "balanced", "full"];
const PROFILES: readonly VisitorProfile[] = ["general", "family", "expert"];
const TRANSPORTS: readonly TransportMode[] = ["walk", "car"];

const legend = "mb-1 text-caption font-semibold text-ink-muted";
const chip =
  "chip relative cursor-pointer text-body has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink";

function capitalize(t: string) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function Radios<T extends string | number>({ name, value, options, onChange, label }: { name: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <fieldset className="flex flex-col">
      <legend className={legend}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={String(o.value)} className={chip}>
            <input type="radio" name={name} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ThematicPlanner() {
  const id = useId();
  const t = useT("planner");
  const plannerT = { domain: useT("domain"), warnings: useT("warnings"), common: useT("common") };
  const stored = useAppState((s) => s.context);
  const preferences = useAppState((s) => s.preferences);
  const pending = useAppState((s) => s.pendingProposal !== null);
  const tripStops = useAppState((s) => s.trip.stops.length);
  const themes = showcase().themes;
  const towns = localities();

  const [chosenThemes, setThemes] = useState<string[]>(() => preferences.interests.filter((t) => themes.includes(t)));
  const [days, setDays] = useState(Math.max(1, Math.min(MAX_DAYS, stored.days ?? 1)));
  const [start, setStart] = useState(towns.includes(stored.area) ? stored.area : (towns[0] ?? ""));
  const [pace, setPace] = useState<TravelPace>(preferences.pace ?? "balanced");
  const [includeOther, setIncludeOther] = useState(false);
  const [context, setContext] = useState<TripContext>({ ...stored, startTime: stored.startTime || "09:30", endTime: stored.endTime || "19:00" });
  const [proposed, setProposed] = useState(false);
  const patch = (p: Partial<TripContext>) => setContext((c) => ({ ...c, ...p }));
  const timeError = parseClock(context.endTime) <= parseClock(context.startTime) ? t("timeError") : null;

  const request: ThematicRequest = { themes: chosenThemes, days, start, includeOther, pace, context: { ...context, area: start || context.area } };
  // A few dozen places: composing on every change is instant.
  const plan = timeError ? null : composeThematicPlan(request, { t: plannerT });

  function propose() {
    if (!plan || plan.entries.length === 0) return;
    const places = plan.leftovers.map((l) => getSite(l.siteId)?.name ?? l.siteId).join(", ");
    const notes = plan.leftovers.length ? [t.plural("leftoversNote", days, { places })] : [];
    if (requestPlan(plan.entries, plan.context, notes)) setProposed(true);
  }

  return (
    <div className="mx-auto flex w-full max-w-wide flex-col gap-8 px-4 py-5 md:px-8 md:py-8">
      <header className="flex flex-col gap-2">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 className="font-display text-heading leading-tight text-ink md:text-heading-lg">{t("title")}</h1>
        <p className="max-w-measure text-lead text-ink-muted">{t("intro")}</p>
        <p className="text-caption text-ink-muted">
          {t("readyMade")}{" "}
          <Link href="/rutas" className="font-semibold text-ink underline underline-offset-4">
            {t("seeRoutes")}
          </Link>
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <form
          className="flex min-w-0 flex-col gap-5 rounded-card border border-stone bg-surface p-4 md:p-5"
          onSubmit={(e) => {
            e.preventDefault();
            propose();
          }}
        >
          <fieldset className="flex flex-col">
            <legend className={legend}>{t("themes")}</legend>
            <div className="flex flex-wrap gap-2">
              {themes.map((t) => (
                <label key={t} className={chip}>
                  <input
                    type="checkbox"
                    checked={chosenThemes.includes(t)}
                    onChange={(e) => setThemes((list) => (e.target.checked ? [...list, t] : list.filter((x) => x !== t)))}
                    className="sr-only"
                  />
                  {capitalize(t)}
                </label>
              ))}
            </div>
            <p className="mt-1 text-caption text-ink-muted">{t("themesHint")}</p>
          </fieldset>

          <Radios
            name={`${id}-days`}
            label={t("days")}
            value={days}
            onChange={setDays}
            options={Array.from({ length: MAX_DAYS }, (_, i) => ({ value: i + 1, label: t.plural("dayCount", i + 1) }))}
          />

          <DayPicker value={context.date} onChange={(date) => patch({ date })} legend={t("firstDay")} />
          <p className="-mt-3 text-caption text-ink-muted">{t("dateHint")}</p>

          <div className="grid gap-4 md:grid-cols-[auto_auto_1fr] md:items-end">
            <div className="flex flex-col gap-1">
              <label htmlFor={`${id}-start`} className={legend}>
                {t("from")}
              </label>
              <TimeSelect id={`${id}-start`} value={context.startTime} onChange={(startTime) => patch({ startTime })} />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={`${id}-end`} className={legend}>
                {t("to")}
              </label>
              <TimeSelect id={`${id}-end`} value={context.endTime} onChange={(endTime) => patch({ endTime })} invalid={Boolean(timeError)} describedBy={timeError ? `${id}-time-error` : undefined} />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={`${id}-town`} className={legend}>
                {t("startTown")}
              </label>
              <select id={`${id}-town`} value={start} onChange={(e) => setStart(e.target.value)} className="field max-w-xs">
                {towns.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {timeError && (
            <p id={`${id}-time-error`} className="-mt-3 text-caption text-danger">
              {timeError}
            </p>
          )}

          <Radios
            name={`${id}-transport`}
            label={t("transport")}
            value={context.transport}
            onChange={(transport: TransportMode) => patch({ transport })}
            options={TRANSPORTS.map((m) => ({ value: m, label: t(`transport.${m}`) }))}
          />
          <fieldset className="flex flex-col">
            <legend className={legend}>{t("pace")}</legend>
            {/* Each pace says what it means on screen (a phone has no hover for a title). */}
            <div className="grid gap-2 md:grid-cols-3">
              {PACES.map((p) => (
                <label key={p} className={`${chip} h-auto flex-col items-start justify-center gap-0 rounded-card py-2 text-left`}>
                  <input type="radio" name={`${id}-pace`} checked={pace === p} onChange={() => setPace(p)} className="sr-only" />
                  {t(`pace.${p}`)}
                  <span className="sr-only">: </span>
                  <span className="text-caption font-normal">{t(`pace.${p}.hint`)}</span>
                </label>
              ))}
            </div>
            <p className="mt-1 text-caption text-ink-muted">{t("paceNote", { hint: t(`pace.${pace}.hint`) })}</p>
          </fieldset>
          <Radios
            name={`${id}-profile`}
            label={t("profile")}
            value={context.profile}
            onChange={(profile: VisitorProfile) => patch({ profile })}
            options={PROFILES.map((p) => ({ value: p, label: t(`profile.${p}`) }))}
          />

          <div className="flex flex-col gap-1">
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-body text-ink">
              <input type="checkbox" checked={includeOther} onChange={(e) => setIncludeOther(e.target.checked)} className="h-5 w-5 accent-primary" />
              {t("includeOther")}
            </label>
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-body text-ink">
              <input type="checkbox" checked={context.stepFreeRequired} onChange={(e) => patch({ stepFreeRequired: e.target.checked })} className="h-5 w-5 accent-primary" />
              {t("stepFree")}
            </label>
          </div>
        </form>

        <section aria-labelledby={`${id}-preview`} aria-live="polite" className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
          <div className="flex flex-col gap-4 rounded-card border border-stone bg-surface p-4 md:p-5">
            <h2 id={`${id}-preview`} className="font-display text-title text-ink">
              {t("preview")}
            </h2>
            {!plan || plan.entries.length === 0 ? (
              <p className="text-caption text-ink-muted">{plan && plan.matched === 0 ? t("noMatch") : t("adjust")}</p>
            ) : (
              <>
                <ol className="flex flex-col gap-4">
                  {Array.from({ length: plan.context.days ?? 1 }, (_, d) => {
                    const list = plan.entries.filter((e) => e.day === d);
                    return (
                      <li key={d} className="flex flex-col gap-1.5">
                        <h3 className="text-body font-semibold text-ink">
                          {t("day", { day: d + 1 })}
                          {context.date && <span className="ml-1.5 font-normal text-ink-muted">{formatShortDate(addDays(context.date, d))}</span>}
                        </h3>
                        {list.length === 0 ? (
                          <p className="text-caption text-ink-muted">{t("freeDay")}</p>
                        ) : (
                          <ol className="flex flex-col gap-1">
                            {list.map((e) => {
                              const site = getSite(e.siteId);
                              return (
                                <li key={e.siteId} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body text-ink">
                                  <span className="font-medium">{site?.name ?? e.siteId}</span>
                                  <span className="text-caption text-ink-muted">{site?.locality}</span>
                                  {site && !site.visigothic && <NonVisigothicBadge />}
                                </li>
                              );
                            })}
                          </ol>
                        )}
                      </li>
                    );
                  })}
                </ol>
                <p className="text-caption text-ink-muted">{t("lunchNote")}</p>
                {plan.leftovers.length > 0 && (
                  <div className="flex gap-2 rounded-card border border-warn/40 bg-warn-soft p-3 text-body text-ink">
                    <IconInfo width={18} height={18} className="mt-0.5 shrink-0 text-warn" />
                    <p>{t("leftovers", { places: plan.leftovers.map((l) => getSite(l.siteId)?.name ?? l.siteId).join(", ") })}</p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={propose}
                  disabled={pending}
                  className="btn btn-primary"
                >
                  <IconRoute width={18} height={18} />
                  {t("propose")}
                </button>
                {tripStops > 0 && <p className="text-caption text-ink-muted">{t("replaces")}</p>}
              </>
            )}
          </div>
          {proposed && tripStops > 0 && !pending && (
            <Link href="/mi-viaje" className="btn btn-secondary">
              {t("goToTrip")}
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}
