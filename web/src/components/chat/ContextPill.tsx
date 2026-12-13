"use client";
/**
 * Segmented trip-context pill (Mindtrip "Dónde | Cuándo | Quién | Presupuesto", adapted to
 * Dónde | Cuándo | Quién | Transporte). Each segment opens a non-modal popover that edits the
 * stored context through actions.setContext. The parent decides what happens on close.
 * Below `sm` the four segments collapse into a one-line summary that expands on demand, so the
 * conversation keeps the screen.
 */
import { useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { areaLabel, showcase, tripAreas } from "@/data/content";
import type { AssistantMode, TransportMode, TripContext, VisitorProfile } from "@/domain/types";
import type { T } from "@/i18n/types";
import { parseClock } from "@/domain/time";
import { actions, useAppState } from "@/state/store";
import { IconChevronDown, IconInfo } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";
import { DayPicker, TimeSelect } from "@/components/shared/DateTimeFields";
import { contextLine, PROFILES, whenLabel, whoLabel } from "./format";
import { usePopover } from "./usePopover";

export type Segment = "where" | "when" | "who" | "transport";

const SEGMENTS: readonly Segment[] = ["where", "when", "who", "transport"];
const TRANSPORTS: readonly TransportMode[] = ["walk", "car"];

const TIME_RE = /^\d{2}:\d{2}$/;
const fieldLabel = "text-caption font-semibold text-ink-muted";
const optionRow =
  "flex min-h-11 cursor-pointer items-start gap-3 rounded-field border border-field-border px-3 py-2.5 text-body text-ink has-[:checked]:border-primary has-[:checked]:bg-surface-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent";

function Options<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: { value: T; label: string; hint?: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className={`${fieldLabel} mb-1`}>{legend}</legend>
      {options.map((o) => (
        <label key={o.value} className={optionRow}>
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
          />
          <span className="flex flex-col">
            <span className="font-semibold">{o.label}</span>
            {o.hint && <span className="text-caption text-ink-muted">{o.hint}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

const MODES: readonly AssistantMode[] = ["strict", "open"];

function AssistantModeOptions({ name }: { name: string }) {
  const t = useT("chat");
  const mode = useAppState((s) => s.assistantMode);
  const options = MODES.map((m) => ({ value: m, label: t(`mode.${m}`), hint: t(`mode.${m}.hint`) }));
  return (
    <Options<AssistantMode> legend={t("mode.legend")} name={name} value={mode} options={options} onChange={(m) => actions.setAssistantMode(m)} />
  );
}

function WhenFields({ context }: { context: TripContext }) {
  const t = useT("chat");
  const id = useId();
  const [start, setStart] = useState(context.startTime);
  const [end, setEnd] = useState(context.endTime);
  const invalid = !TIME_RE.test(start) || !TIME_RE.test(end);
  const error = invalid
    ? t("when.missingTimes")
    : parseClock(end) <= parseClock(start)
      ? t("when.endBeforeStart")
      : null;

  function commit(nextStart: string, nextEnd: string) {
    if (TIME_RE.test(nextStart) && TIME_RE.test(nextEnd) && parseClock(nextEnd) > parseClock(nextStart)) {
      actions.setContext({ startTime: nextStart, endTime: nextEnd });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <DayPicker value={context.date} onChange={(date) => actions.setContext({ date })} legend={t("when.dateLegend")} />
      <p className="-mt-2 text-caption text-ink-muted">{t("when.noDateNote")}</p>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-start`} className={fieldLabel}>
            {t("when.from")}
          </label>
          <TimeSelect
            id={`${id}-start`}
            value={start}
            onChange={(v) => {
              setStart(v);
              commit(v, end);
            }}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-end`} className={fieldLabel}>
            {t("when.to")}
          </label>
          <TimeSelect
            id={`${id}-end`}
            value={end}
            onChange={(v) => {
              setEnd(v);
              commit(start, v);
            }}
            invalid={Boolean(error)}
            describedBy={error ? `${id}-error` : undefined}
          />
        </div>
      </div>
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-caption font-semibold text-ink">
          <IconInfo width={18} height={18} className="shrink-0 text-danger" />
          {error} {t("when.keeps", { start: context.startTime, end: context.endTime })}
        </p>
      )}
    </div>
  );
}

function SegmentBody({ segment, context }: { segment: Segment; context: TripContext }) {
  const t = useT("chat");
  const name = useId();
  switch (segment) {
    case "where":
      return (
        <Options
          legend={t("where.legend")}
          name={name}
          value={context.area}
          options={tripAreas().map((a) => ({ value: a, label: areaLabel(a), hint: showcase().areaHints[a] }))}
          onChange={(area) => actions.setContext({ area })}
        />
      );
    case "when":
      return <WhenFields context={context} />;
    case "who":
      return (
        <div className="flex flex-col gap-3">
          <Options<VisitorProfile>
            legend={t("who.legend")}
            name={name}
            value={context.profile}
            options={PROFILES.map((p) => ({
              value: p,
              label: t(`profile.${p}`),
              hint: t(`profile.${p}.hint`),
            }))}
            onChange={(profile) => actions.setContext({ profile })}
          />
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-body text-ink">
            <input
              type="checkbox"
              checked={context.stepFreeRequired}
              onChange={(e) => actions.setContext({ stepFreeRequired: e.target.checked })}
              className="h-5 w-5 shrink-0 accent-primary"
            />
            {t("who.stepFree")}
          </label>
          <p className="text-caption text-ink-muted">
            {t("who.accessNote")}
          </p>
          <AssistantModeOptions name={`${name}-mode`} />
        </div>
      );
    default:
      return (
        <Options<TransportMode>
          legend={t("transport.legend")}
          name={name}
          value={context.transport}
          options={TRANSPORTS.map((mode) => ({
            value: mode,
            label: t(`transport.${mode}`),
            hint: showcase().transportHints[mode],
          }))}
          onChange={(transport) => actions.setContext({ transport })}
        />
      );
  }
}

function segmentValue(segment: Segment, ctx: TripContext, t: T<"chat">): string {
  switch (segment) {
    case "where":
      return areaLabel(ctx.area);
    case "when":
      return whenLabel(ctx, t);
    case "who":
      return whoLabel(ctx, t);
    default:
      return t(`transport.${ctx.transport}`);
  }
}

function Popover({
  segment,
  context,
  triggerRef,
  onClose,
  id,
}: {
  segment: Segment;
  context: TripContext;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  id: string;
}): ReactNode {
  const t = useT("chat");
  const ref = useRef<HTMLDivElement>(null);
  usePopover(true, ref, triggerRef, onClose);
  return (
    <div
      ref={ref}
      id={id}
      role="dialog"
      aria-label={t(`segment.${segment}`)}
      tabIndex={-1}
      className="absolute inset-x-0 top-full z-30 mt-2 flex max-h-[min(70dvh,34rem)] flex-col gap-4 overflow-y-auto rounded-card border border-stone bg-surface p-4 shadow-overlay md:left-1/2 md:right-auto md:w-[22rem] md:-translate-x-1/2"
    >
      <h2 className="font-display text-title text-ink">{t(`segment.${segment}`)}</h2>
      <SegmentBody segment={segment} context={context} />
      <div className="flex items-center justify-between gap-3 border-t border-stone pt-3">
        <p className="text-caption text-ink-muted">{t("popover.saved")}</p>
        <button
          type="button"
          onClick={() => {
            onClose();
            triggerRef.current?.focus();
          }}
          className="btn btn-primary"
        >
          {t("popover.done")}
        </button>
      </div>
    </div>
  );
}

export function ContextPill({
  context,
  open,
  onOpenChange,
  className = "",
}: {
  context: TripContext;
  open: Segment | null;
  onOpenChange: (segment: Segment | null) => void;
  className?: string;
}) {
  const t = useT("chat");
  const baseId = useId();
  const where = useRef<HTMLButtonElement>(null);
  const when = useRef<HTMLButtonElement>(null);
  const who = useRef<HTMLButtonElement>(null);
  const transport = useRef<HTMLButtonElement>(null);
  const refs: Record<Segment, RefObject<HTMLButtonElement | null>> = { where, when, who, transport };
  const segments = SEGMENTS;
  const [expanded, setExpanded] = useState(false);
  // An open segment always needs its trigger on screen (the popover is anchored below it).
  const showSegments = expanded || open !== null;
  const gridId = `${baseId}-segments`;

  return (
    <div className={`relative min-w-0 ${className}`}>
      <button
        type="button"
        aria-expanded={showSegments}
        aria-controls={gridId}
        onClick={() => {
          if (showSegments) onOpenChange(null);
          setExpanded(!showSegments);
        }}
        className={`flex min-h-11 w-full items-center gap-2 rounded-control border-[1.5px] border-field-border bg-surface px-4 text-left md:hidden ${
          showSegments ? "mb-2" : ""
        }`}
      >
        <span className="min-w-0 flex-1 truncate text-body text-ink">
          <span className="sr-only">{t("pill.sr")}</span>
          {contextLine(context, t)}
        </span>
        <span className="shrink-0 text-caption font-semibold text-ink-muted">{t(showSegments ? "pill.hide" : "pill.change")}</span>
        <IconChevronDown
          width={16}
          height={16}
          aria-hidden="true"
          className={`shrink-0 text-ink-muted motion-safe:transition-transform ${showSegments ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={gridId}
        role="group"
        aria-label={t("pill.label")}
        className={`${showSegments ? "grid" : "hidden"} grid-cols-2 gap-px overflow-hidden rounded-card border-[1.5px] border-field-border bg-stone md:flex md:gap-0 md:overflow-x-auto md:rounded-control md:bg-surface [scrollbar-width:none]`}
      >
        {segments.map((segment, i) => {
          const value = segmentValue(segment, context, t);
          const expanded = open === segment;
          return (
            <button
              key={segment}
              ref={refs[segment]}
              type="button"
              aria-expanded={expanded}
              aria-controls={expanded ? `${baseId}-${segment}` : undefined}
              aria-label={t("segment.aria", { segment: t(`segment.${segment}`), value })}
              onClick={() => onOpenChange(expanded ? null : segment)}
              className={`flex min-h-11 min-w-0 flex-col justify-center px-4 py-1 text-left leading-tight focus-visible:outline-offset-[-2px] md:shrink-0 ${
                i > 0 ? "md:border-l md:border-stone" : ""
              } ${i === 0 ? "md:rounded-l-control" : ""} ${i === segments.length - 1 ? "md:rounded-r-control" : ""} ${
                expanded ? "bg-surface-muted" : "bg-surface hover:bg-surface-muted"
              }`}
            >
              <span className="text-caption font-semibold text-ink-muted">{t(`segment.${segment}`)}</span>
              <span className="truncate text-body font-medium text-ink md:overflow-visible md:whitespace-nowrap">{value}</span>
            </button>
          );
        })}
      </div>
      {open && (
        <Popover
          key={open}
          id={`${baseId}-${open}`}
          segment={open}
          context={context}
          triggerRef={refs[open]}
          onClose={() => onOpenChange(null)}
        />
      )}
    </div>
  );
}
