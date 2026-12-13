"use client";
/**
 * Turn the assistant's proximity alerts on or off and choose what they cover. A button that opens
 * a non-modal popover; a labelled pill in the assistant's header and on the map (the icon variant stays
 * for narrow places).
 * Turning them on is what asks the browser for location (never before).
 */
import { useId, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { T } from "@/i18n/types";
import { IconLocate } from "@/components/shell/icons";
import { usePopover } from "@/components/chat/usePopover";
import type { GeoStatus } from "@/lib/useGeolocation";
import { actions, useAppState } from "@/state/store";

function statusText(enabled: boolean, live: boolean, status: GeoStatus, t: T<"nearby">): string {
  if (!enabled) return t("status.off");
  if (!live) return t("status.paused");
  switch (status) {
    case "denied":
      return t("status.denied");
    case "unavailable":
      return t("status.unavailable");
    case "locating":
      return t("status.locating");
    case "on":
      return t("status.on");
    default:
      return t("status.tour");
  }
}

function Check({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-body text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-primary" />
      <span>
        {label}
        {hint && <span className="block text-caption text-ink-muted">{hint}</span>}
      </span>
    </label>
  );
}

export function NearbyControl({ variant, className = "" }: { variant: "icon" | "pill"; className?: string }) {
  const t = useT("nearby");
  const nearby = useAppState((s) => s.nearby);
  const live = useAppState((s) => s.nearbyLive);
  const status = useAppState((s) => s.nearbyStatus);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();
  usePopover(open, panelRef, triggerRef, () => setOpen(false));

  const on = nearby.enabled && live;
  const label = t(nearby.enabled ? (live ? "control.label.on" : "control.label.paused") : "control.label.off");

  return (
    <div className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-label={variant === "icon" ? label : undefined}
        onClick={() => setOpen((o) => !o)}
        className={
          variant === "icon"
            ? "relative grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-field-border bg-surface text-ink hover:bg-surface-muted"
            : "btn btn-secondary px-4"
        }
      >
        <IconLocate width={18} height={18} />
        {variant === "pill" && (on ? t("control.pill.on") : t("control.pill.off"))}
        {variant === "icon" && on && <span aria-hidden="true" className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />}
      </button>

      {open && (
        <div
          ref={panelRef}
          id={`${id}-panel`}
          role="group"
          aria-labelledby={`${id}-title`}
          tabIndex={-1}
          className="absolute right-0 top-full z-40 mt-2 flex w-80 max-w-[calc(100vw-1.5rem)] flex-col gap-3 rounded-card border border-stone bg-surface p-4 text-left shadow-overlay"
        >
          <h2 id={`${id}-title`} className="font-display text-title text-ink">
            {t("control.title")}
          </h2>
          <p className="text-caption text-ink-muted">{t("control.intro")}</p>

          <button
            type="button"
            role="switch"
            aria-checked={nearby.enabled}
            data-autofocus
            onClick={() => actions.setNearby({ enabled: !nearby.enabled })}
            className="inline-flex min-h-11 items-center gap-3 rounded-control text-body font-semibold text-ink"
          >
            <span
              aria-hidden="true"
              className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors motion-reduce:transition-none ${nearby.enabled ? "border-primary bg-primary" : "border-stone bg-surface"}`}
            >
              <span
                className={`absolute top-0.5 h-3.5 w-3.5 rounded-full transition-[left] motion-reduce:transition-none ${nearby.enabled ? "left-[1.125rem] bg-on-primary" : "left-0.5 bg-ink-muted"}`}
              />
            </span>
            {t("control.switch")}
          </button>

          <p role="status" className="text-body text-ink">
            {statusText(nearby.enabled, live, status, t)}
          </p>
          {nearby.enabled && !live && (
            <button
              type="button"
              onClick={() => actions.setNearby({ enabled: true })}
              className="btn btn-primary self-start"
            >
              {t("control.resume")}
            </button>
          )}

          <fieldset className="flex flex-col border-t border-stone pt-2">
            <legend className="sr-only">{t("control.legend")}</legend>
            <Check label={t("control.visigothic")} checked={nearby.visigothic} onChange={(v) => actions.setNearby({ visigothic: v })} />
            <Check
              label={t("control.other")}
              hint={t("control.otherHint")}
              checked={nearby.other}
              onChange={(v) => actions.setNearby({ other: v })}
            />
          </fieldset>

          {nearby.muted.length > 0 && (
            <p className="text-caption text-ink-muted">
              {t.plural("control.muted", nearby.muted.length)}{" "}
              <button type="button" onClick={() => actions.unmuteAllNearby()} className="min-h-11 font-semibold text-ink underline underline-offset-4">
                {t("control.unmute")}
              </button>
            </p>
          )}

          <p className="text-caption leading-relaxed text-ink-muted">
            {t("control.privacy")}{" "}
            <Link href="/privacidad" className="underline underline-offset-4">
              {t("control.privacyLink")}
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
