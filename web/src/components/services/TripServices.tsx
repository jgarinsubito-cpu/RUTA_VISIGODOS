"use client";
/**
 * Services for the trip, day by day (Mi viaje): where to eat when the lunch break comes, where to
 * sleep before the next day, a rental car, the guided visits and experiences of the day's places,
 * and other services near them. Choosing one is a planner proposal the visitor reviews (a
 * restaurant moves the lunch break there; a lodging moves where the next day starts).
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { T } from "@/i18n/types";
import { getService } from "@/data/content";
import { suggestForTrip, type ServiceSuggestion, type SlotSuggestions } from "@/domain/services";
import type { ServiceSlot, Trip } from "@/domain/types";
import { formatClock } from "@/domain/time";
import { formatShortDate } from "@/lib/hours";
import { useAppState } from "@/state/store";
import { requestService } from "@/components/tripview/proposals";
import { ServiceCard } from "./ServiceCard";

const choose =
  "inline-flex min-h-11 items-center rounded-control border border-primary px-4 text-body font-semibold text-primary hover:bg-primary hover:text-on-primary disabled:opacity-50";
const remove = "btn btn-secondary";

function whenText(s: SlotSuggestions, t: T<"services">): string {
  if (s.slot === "lunch" && s.time !== null) return t("when.lunch", { time: formatClock(s.time), where: s.where });
  return t("when.other", { where: `${s.where.charAt(0).toLocaleUpperCase(t.locale)}${s.where.slice(1)}` });
}

function Slot({ trip, day, data, disabled }: { trip: Trip; day: number; data: SlotSuggestions; disabled: boolean }) {
  const t = useT("services");
  const slot = data.slot as Exclude<ServiceSlot, "activity">;
  const title = t(`slot.${slot}`);
  const chosenId = trip.services?.find((s) => s.day === day && s.slot === slot)?.serviceId;
  const chosen = chosenId ? getService(chosenId) : undefined;
  const others = data.options.filter((o) => o.service.id !== chosenId);
  const list = (items: ServiceSuggestion[]) => (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((o) => (
        <li key={o.service.id}>
          <ServiceCard
            service={o.service}
            reasons={o.reasons}
            headingLevel={4}
            action={
              <button type="button" disabled={disabled} onClick={() => requestService(day, slot, o.service.id)} className={choose}>
                {t(`choose.${slot}`)}
              </button>
            }
          />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="flex flex-col gap-2" aria-label={t("slot.label", { slot: title, day: day + 1 })}>
      <h4 className="text-body font-semibold text-ink">
        {title} <span className="font-normal text-ink-muted">· {whenText(data, t)}</span>
      </h4>
      {chosen ? (
        <>
          <ServiceCard
            service={chosen}
            headingLevel={4}
            action={
              <button type="button" disabled={disabled} onClick={() => requestService(day, slot, null)} className={remove}>
                {t("trip.removeFromTrip")}
              </button>
            }
          />
          {others.length > 0 && (
            <details className="rounded-card border border-stone">
              <summary className="flex min-h-11 cursor-pointer items-center px-4 text-body font-semibold text-ink">{t("trip.otherOptions", { count: others.length })}</summary>
              <div className="p-3">{list(others)}</div>
            </details>
          )}
        </>
      ) : data.options.length > 0 ? (
        list(data.options)
      ) : (
        <p className="rounded-card border border-dashed border-stone p-3 text-caption text-ink-muted">{t("trip.noneHere")}</p>
      )}
    </section>
  );
}

export function TripServices({ trip }: { trip: Trip }) {
  const t = useT("services");
  const pending = useAppState((s) => s.pendingProposal !== null);
  const days = suggestForTrip(trip, { t });
  const multi = days.length > 1;
  const anything = days.some((d) => d.lunch || d.overnight || d.car || d.activities.length || d.nearby.length);
  if (!anything) return null;

  return (
    <section aria-labelledby="servicios-viaje" className="flex flex-col gap-5 rounded-card border border-stone bg-surface-muted/40 p-4 md:p-5">
      <header className="flex flex-col gap-1">
        <h2 id="servicios-viaje" className="font-display text-title text-ink">
          {t("trip.title")}
        </h2>
        <p className="text-caption text-ink-muted">
          {t("trip.intro")}{" "}
          <Link href="/servicios#como-ordenamos" className="font-semibold text-ink underline underline-offset-4">
            {t("trip.howWeOrder")}
          </Link>
          .
        </p>
      </header>

      {days.map((d) => {
        const chosenActivities = (trip.services ?? []).filter((s) => s.day === d.day && s.slot === "activity").map((s) => s.serviceId);
        if (!d.lunch && !d.overnight && !d.car && !d.activities.length && !d.nearby.length) return null;
        return (
          <section key={d.day} aria-label={multi ? t("trip.day", { day: d.day + 1 }) : t("trip.yourDay")} className="flex flex-col gap-4">
            {multi && (
              <h3 className="border-b border-stone pb-1 font-display text-title text-ink">
                {t("trip.day", { day: d.day + 1 })}
                {d.date && <span className="ml-2 text-caption font-normal text-ink-muted">{formatShortDate(d.date)}</span>}
              </h3>
            )}
            {d.car && <Slot trip={trip} day={d.day} data={d.car} disabled={pending} />}
            {d.lunch && <Slot trip={trip} day={d.day} data={d.lunch} disabled={pending} />}
            {d.activities.length > 0 && (
              <section className="flex flex-col gap-2" aria-label={t("trip.activitiesLabel", { day: d.day + 1 })}>
                <h4 className="text-body font-semibold text-ink">{t("trip.activitiesTitle")}</h4>
                <ul className="grid gap-3 md:grid-cols-2">
                  {d.activities.map((o) => {
                    const added = chosenActivities.includes(o.service.id);
                    return (
                      <li key={o.service.id}>
                        <ServiceCard
                          service={o.service}
                          reasons={o.reasons}
                          headingLevel={4}
                          action={
                            <button
                              type="button"
                              disabled={pending}
                              aria-pressed={added}
                              onClick={() => requestService(d.day, "activity", o.service.id)}
                              className={added ? remove : choose}
                            >
                              {added ? t("trip.removeFromDay") : t("choose.activity")}
                            </button>
                          }
                        />
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
            {d.overnight && <Slot trip={trip} day={d.day} data={d.overnight} disabled={pending} />}
            {d.nearby.length > 0 && (
              <details className="rounded-card border border-stone bg-surface">
                <summary className="flex min-h-11 cursor-pointer items-center px-4 text-body font-semibold text-ink">
                  {t("trip.nearby", { count: d.nearby.length })}
                </summary>
                <ul className="grid gap-3 p-3 md:grid-cols-2">
                  {d.nearby.map((o) => (
                    <li key={o.service.id}>
                      <ServiceCard service={o.service} reasons={o.reasons} headingLevel={4} />
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        );
      })}
    </section>
  );
}
