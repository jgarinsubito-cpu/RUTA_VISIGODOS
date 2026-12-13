"use client";
/** Mobile map/list switch (segmented control). State is conveyed by aria-pressed and text weight. */
import { useT } from "@/components/shell/I18nProvider";
import { IconMap, IconRoute } from "@/components/shell/icons";

export type ViewMode = "list" | "map";

export function ViewToggle({
  value,
  onChange,
  label,
  className = "",
}: {
  value: ViewMode;
  onChange: (v: ViewMode) => void;
  label?: string;
  className?: string;
}) {
  const t = useT("trip");
  const options = [
    { id: "list" as const, text: t("view.list"), Icon: IconRoute },
    { id: "map" as const, text: t("view.map"), Icon: IconMap },
  ];
  return (
    <div role="group" aria-label={label ?? t("view.label")} className={`inline-flex shrink-0 rounded-control border-[1.5px] border-field-border bg-surface p-0.5 ${className}`}>
      {options.map(({ id, text, Icon }) => {
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-control px-3.5 text-caption ${
              active ? "bg-primary font-semibold text-on-primary" : "font-medium text-ink-muted hover:bg-surface-muted"
            }`}
          >
            <Icon width={18} height={18} />
            {text}
          </button>
        );
      })}
    </div>
  );
}
