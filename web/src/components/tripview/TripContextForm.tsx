"use client";
/**
 * Editable trip constraints for /mi-viaje (date, start/end time, transport, step-free access).
 * Edits stay in a local draft; "Aplicar" records them (setContext) and asks the planner to
 * reschedule, which the visitor reviews before anything in the trip changes.
 */
import { useId, useState } from "react";
import { areaLabel } from "@/data/content";
import type { TripContext } from "@/domain/types";
import { parseClock } from "@/domain/time";
import { formatShortDate } from "@/lib/hours";
import type { T } from "@/i18n/types";
import { useT } from "@/components/shell/I18nProvider";
import { TRANSPORT_MODES } from "@/components/trip/tripText";
import { actions } from "@/state/store";
import { IconInfo } from "@/components/shell/icons";
import { DayPicker, TimeSelect } from "@/components/shared/DateTimeFields";
import { requestContextChange, sameContext } from "./proposals";

export function contextSummary(ctx: TripContext, t: T<"trip">): string {
  return [
    areaLabel(ctx.area),
    ctx.date ? formatShortDate(ctx.date) : t("form.noDate"),
    (ctx.days ?? 1) > 1 ? t.plural("days", ctx.days ?? 1) : null,
    `${ctx.startTime}–${ctx.endTime}`,
    t(`transport.${ctx.transport}`),
    ctx.stepFreeRequired ? t("form.stepFree") : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

const TIME_RE = /^\d{2}:\d{2}$/;

/** One form per page: stable ids so other controls (e.g. "Elegir fecha") can open it. */
const FORM_ID = "tu-dia";
const DATE_ID = "tu-dia-fecha";

/** Open the "Tu día" form and move focus to its date choice. */
export function focusTripDate() {
  const details = document.getElementById(FORM_ID);
  if (details instanceof HTMLDetailsElement) details.open = true;
  requestAnimationFrame(() => {
    const input = document.getElementById(DATE_ID);
    input?.closest("fieldset")?.scrollIntoView({ block: "center" });
    input?.focus({ preventScroll: true });
  });
}

function validate(d: TripContext, t: T<"trip">): string | null {
  if (!TIME_RE.test(d.startTime) || !TIME_RE.test(d.endTime)) return t("form.errorTimes");
  if (parseClock(d.endTime) <= parseClock(d.startTime)) return t("form.errorOrder");
  return null;
}

const label = "text-caption font-semibold text-ink-muted";

export interface TripContextFormProps {
  /** Constraints the current trip was scheduled with. */
  tripContext: TripContext;
  /** Constraints recorded in the store (may differ if a reschedule was not accepted). */
  storedContext: TripContext;
  hasStops: boolean;
  pending: boolean;
}

/** Remount with `key` when storedContext changes so the draft resets. */
export function TripContextForm({ tripContext, storedContext, hasStops, pending }: TripContextFormProps) {
  const [draft, setDraft] = useState<TripContext>(storedContext);
  const id = useId();
  const t = useT("trip");
  const diverged = !sameContext(storedContext, tripContext);
  const changed = !sameContext(draft, tripContext);
  const error = validate(draft, t);

  function patch(p: Partial<TripContext>) {
    setDraft((d) => ({ ...d, ...p }));
  }

  return (
    <details
      id={FORM_ID}
      open={diverged || undefined}
      className="group rounded-card border border-stone bg-surface [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-card px-4 py-2.5">
        <span className="min-w-0">
          <span className="block text-caption font-semibold text-ink-muted">{(tripContext.days ?? 1) > 1 ? t("form.trip") : t("form.day")}</span>
          <span className="block text-body font-medium text-ink">{contextSummary(tripContext, t)}</span>
        </span>
        <span className="shrink-0 rounded-control border-[1.5px] border-field-border px-3 py-1 text-caption font-semibold text-ink">
          <span className="group-open:hidden">{t("form.adjust")}</span>
          <span className="hidden group-open:inline">{t("form.hide")}</span>
        </span>
      </summary>

      <form
        className="flex flex-col gap-4 border-t border-stone px-4 pb-4 pt-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!error && changed && !pending) requestContextChange(draft);
        }}
      >
        {diverged && (
          <div role="status" className="flex gap-2 rounded-card border border-warn/40 bg-warn-soft p-3 text-body text-ink">
            <IconInfo width={18} height={18} className="mt-0.5 shrink-0 text-warn" />
            <div className="flex flex-col gap-2">
              <p>{t("form.diverged")}</p>
              <button
                type="button"
                onClick={() => actions.setContext(tripContext)}
                className="btn btn-secondary self-start"
              >
                {t("form.restore")}
              </button>
            </div>
          </div>
        )}

        <DayPicker value={draft.date} onChange={(date) => patch({ date })} focusId={DATE_ID} />
        <p className="-mt-2 text-caption text-ink-muted">{t("form.dateHint")}</p>

        <fieldset className="flex flex-col gap-1">
          <legend className={`${label} mb-1`}>{t("form.days")}</legend>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((n) => (
              <label
                key={n}
                className="chip relative min-w-12 cursor-pointer text-body has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
              >
                <input type="radio" name={`${id}-days`} value={n} checked={(draft.days ?? 1) === n} onChange={() => patch({ days: n })} className="sr-only" />
                {t.plural("days", n)}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-body text-ink">
          <input type="checkbox" checked={Boolean(draft.lunchBreak)} onChange={(e) => patch({ lunchBreak: e.target.checked || undefined })} className="h-5 w-5 accent-primary" />
          {t("form.lunch")}
        </label>

        <div className="grid grid-cols-2 gap-3 md:max-w-md">
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-start`} className={label}>
              {t("form.from")}
            </label>
            <TimeSelect id={`${id}-start`} value={draft.startTime} onChange={(startTime) => patch({ startTime })} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-end`} className={label}>
              {t("form.to")}
            </label>
            <TimeSelect
              id={`${id}-end`}
              value={draft.endTime}
              onChange={(endTime) => patch({ endTime })}
              invalid={Boolean(error)}
              describedBy={error ? `${id}-error` : undefined}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <fieldset className="flex flex-col gap-1">
            <legend className={`${label} mb-1`}>{t("form.transport")}</legend>
            <div className="flex flex-wrap gap-2">
              {TRANSPORT_MODES.map((mode) => (
                <label
                  key={mode}
                  className="chip relative cursor-pointer text-body has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
                >
                  <input
                    type="radio"
                    name={`${id}-transport`}
                    value={mode}
                    checked={draft.transport === mode}
                    onChange={() => patch({ transport: mode })}
                    className="sr-only"
                  />
                  {t(`transport.${mode}`)}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-body text-ink">
            <input
              type="checkbox"
              checked={draft.stepFreeRequired}
              onChange={(e) => patch({ stepFreeRequired: e.target.checked })}
              className="h-5 w-5 accent-primary"
            />
            {t("stepFree")}
          </label>
        </div>

        {error && (
          <p id={`${id}-error`} className="flex items-center gap-1.5 text-caption text-danger">
            <IconInfo width={16} height={16} className="shrink-0" />
            {error}
          </p>
        )}

        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-caption text-ink-muted">
            {hasStops ? t("form.applyHintStops") : t("form.applyHintEmpty")}
          </p>
          <div className="flex flex-wrap gap-2">
            {changed && (
              <button
                type="button"
                onClick={() => setDraft(tripContext)}
                className="btn btn-secondary"
              >
                {t("form.discard")}
              </button>
            )}
            <button
              type="submit"
              disabled={!changed || !!error || pending}
              className="btn btn-primary"
            >
              {hasStops ? t("form.applyReview") : t("form.apply")}
            </button>
          </div>
        </div>
      </form>
    </details>
  );
}
