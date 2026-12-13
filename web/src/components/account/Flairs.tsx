"use client";
/**
 * Preference "flairs": interest tiles with a photo of a place for each theme, and chip groups for
 * pace, company and access needs. Real checkboxes/radios under the styling, fieldsets with legends,
 * 44px targets, and a check mark on selected items (not colour alone).
 */
import Image from "next/image";
import { useId } from "react";
import { ACCESS_NEEDS, type AccessNeed, type Site, type TravelGroup, type TravelPace, type VisitorPreferences } from "@/domain/types";
import { perCatalog, showcase, sites } from "@/data/content";
import { ACCESS_NEED_LABEL, GROUP_LABEL, PACE_LABEL, themeLabel } from "@/lib/labels";
import { availableThemes } from "@/components/explore/filter";
import { IconCheck } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";

/** Themes a visitor can pick: the catalog's themes that some place has. */
export function interestOptions(): string[] {
  return availableThemes(sites(), showcase().themes);
}

/**
 * A photographed place for each theme, Visigothic places first, never the same photo twice
 * (unless a theme has no other photographed place).
 */
const covers = perCatalog((catalog) => {
  const used = new Set<string>();
  const out = new Map<string, Site | undefined>();
  for (const theme of availableThemes(catalog.sites, catalog.showcase.themes)) {
    const withTheme = catalog.sites.filter((s) => s.themes.includes(theme) && s.image).sort((a, b) => Number(b.visigothic) - Number(a.visigothic));
    const pick = withTheme.find((s) => !used.has(s.id)) ?? withTheme[0];
    if (pick) used.add(pick.id);
    out.set(theme, pick);
  }
  return out;
});

function toggle<T>(list: readonly T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Legend({ title, description }: { title: string; description?: string }) {
  return (
    <legend className="mb-3 flex flex-col gap-1">
      <span className="text-body font-semibold text-ink">{title}</span>
      {description && <span className="text-caption text-ink-muted">{description}</span>}
    </legend>
  );
}

// max-w-full: with the larger text, a long option wraps inside the line instead of leaving the screen at 320px.
const chip =
  "chip relative max-w-full cursor-pointer select-none text-body has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink";

const card =
  "flex min-h-11 cursor-pointer items-start gap-3 rounded-field border border-field-border bg-surface p-3 text-body text-ink transition-colors hover:border-ink/40 has-[:checked]:border-primary has-[:checked]:bg-surface-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink";

interface Option<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

/** Chips (short labels) or cards (label + visible hint) for one question. */
export function ChipGroup<T extends string>({
  legend,
  description,
  options,
  selected,
  onToggle,
  multiple,
  layout = "chips",
}: {
  legend: string;
  description?: string;
  options: Option<T>[];
  selected: readonly T[];
  onToggle: (value: T) => void;
  multiple: boolean;
  layout?: "chips" | "cards";
}) {
  const name = useId();
  return (
    <fieldset>
      <Legend title={legend} description={description} />
      <div className={layout === "cards" ? "grid gap-2 md:grid-cols-2" : "flex flex-wrap gap-2"}>
        {options.map((o) => {
          const on = selected.includes(o.value);
          const input = (
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              checked={on}
              onChange={() => onToggle(o.value)}
              onClick={() => {
                // A chosen radio can be cleared by choosing it again.
                if (!multiple && on) onToggle(o.value);
              }}
              className="sr-only"
            />
          );
          return layout === "cards" ? (
            <label key={o.value} className={card}>
              {input}
              <span
                aria-hidden="true"
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center border ${multiple ? "rounded-md" : "rounded-full"} ${
                  on ? "border-primary bg-primary text-on-primary" : "border-stone"
                }`}
              >
                {on && <IconCheck width={14} height={14} />}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-semibold">{o.label}</span>
                {o.hint && <span className="text-caption text-ink-muted">{o.hint}</span>}
              </span>
            </label>
          ) : (
            <label key={o.value} className={chip}>
              {input}
              {on && <IconCheck width={16} height={16} />}
              {o.label}
              {o.hint && <span className="sr-only">: {o.hint}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Interests as photo tiles: the visitor picks what catches their eye. */
export function InterestTiles({
  selected,
  onChange,
  visibleLegend = true,
}: {
  selected: readonly string[];
  onChange: (next: string[]) => void;
  /** False when a heading above already asks the question (onboarding step). */
  visibleLegend?: boolean;
}) {
  const t = useT("account");
  return (
    <fieldset>
      {visibleLegend ? (
        <Legend title={t("interests.legend")} description={t("interests.description")} />
      ) : (
        <legend className="sr-only">{t("interests.srLegend")}</legend>
      )}
      <div className="@container">
      <div className="grid grid-cols-2 gap-2 @md:grid-cols-3 @2xl:grid-cols-4">
        {interestOptions().map((theme) => {
          const on = selected.includes(theme);
          const cover = covers().get(theme);
          return (
            <label
              key={theme}
              className={`group relative flex aspect-[4/3] cursor-pointer overflow-hidden rounded-card border-2 bg-surface-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                on ? "border-primary" : "border-transparent"
              }`}
            >
              <input type="checkbox" checked={on} onChange={() => onChange(toggle(selected, theme))} className="sr-only" />
              {cover?.image && (
                <Image
                  src={cover.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 220px, 45vw"
                  className={`object-cover transition-transform duration-300 group-hover:scale-105 ${on ? "" : "opacity-90"}`}
                  style={{ objectPosition: cover.image.focus ?? "50% 50%" }}
                />
              )}
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-scrim via-transparent to-transparent" />
              <span className="relative mt-auto flex w-full items-end justify-between gap-2 p-2.5">
                <span className="text-caption font-semibold text-on-photo drop-shadow">{themeLabel(theme)}</span>
                <span
                  aria-hidden="true"
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                    on ? "border-surface bg-primary text-on-primary" : "border-on-photo/80 bg-transparent"
                  }`}
                >
                  {on && <IconCheck width={14} height={14} />}
                </span>
              </span>
            </label>
          );
        })}
      </div>
      </div>
    </fieldset>
  );
}

export function PaceAndGroup({ value, onChange }: { value: VisitorPreferences; onChange: (next: VisitorPreferences) => void }) {
  const t = useT("account");
  return (
    <div className="flex flex-col gap-6">
      <ChipGroup<TravelPace>
        legend={t("pace.legend")}
        layout="cards"
        multiple={false}
        options={(Object.keys(PACE_LABEL) as TravelPace[]).map((p) => ({ value: p, label: PACE_LABEL[p].label, hint: PACE_LABEL[p].hint }))}
        selected={value.pace ? [value.pace] : []}
        onToggle={(p) => onChange({ ...value, pace: value.pace === p ? null : p })}
      />
      <ChipGroup<TravelGroup>
        legend={t("group.legend")}
        multiple={false}
        options={(Object.keys(GROUP_LABEL) as TravelGroup[]).map((g) => ({ value: g, label: GROUP_LABEL[g] }))}
        selected={value.group ? [value.group] : []}
        onToggle={(g) => onChange({ ...value, group: value.group === g ? null : g })}
      />
    </div>
  );
}

export function AccessNeedsPicker({ value, onChange }: { value: AccessNeed[]; onChange: (next: AccessNeed[]) => void }) {
  const t = useT("account");
  return (
    <ChipGroup<AccessNeed>
      legend={t("access.legend")}
      description={t("access.description")}
      layout="cards"
      multiple
      options={ACCESS_NEEDS.map((n) => ({ value: n, label: ACCESS_NEED_LABEL[n].label, hint: ACCESS_NEED_LABEL[n].effect }))}
      selected={value}
      onToggle={(n) => onChange(toggle(value, n))}
    />
  );
}
