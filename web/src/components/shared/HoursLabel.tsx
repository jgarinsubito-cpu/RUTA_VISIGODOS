/**
 * Renders OpeningInfo honestly: example hours are labelled, unknown hours read "Sin verificar".
 * The status words are ink (AAA, read outdoors); the state colour goes to the icon.
 */
"use client";
import type { OpeningInfo } from "@/domain/types";
import { describeHours } from "@/lib/hours";
import { IconClock, IconInfo } from "@/components/shell/icons";
import { useT } from "@/components/shell/I18nProvider";

const TONE = {
  verified: "text-ok",
  example: "text-warn",
  unknown: "text-ink-muted",
} as const;

export function HoursLabel({
  hours,
  date,
  variant = "inline",
  className = "",
}: {
  hours: OpeningInfo;
  /** YYYY-MM-DD; when set, the hours for that day are shown. */
  date?: string | null;
  variant?: "inline" | "full";
  className?: string;
}) {
  const shared = useT("shared");
  const common = useT("common");
  const d = describeHours(hours, date, { shared, common });
  const Icon = d.tone === "verified" ? IconClock : IconInfo;

  if (variant === "inline") {
    return (
      <span className={`inline-flex flex-wrap items-center gap-x-1.5 text-caption ${className}`}>
        <Icon width={16} height={16} className={`shrink-0 ${TONE[d.tone]}`} />
        <span className="font-medium text-ink">{d.statusLabel}</span>
        {d.day && d.tone !== "unknown" && <span className="text-ink-muted">· {d.day.text}</span>}
      </span>
    );
  }

  return (
    <div className={`text-caption ${className}`}>
      <p className="flex items-center gap-1.5">
        <Icon width={16} height={16} className={`shrink-0 ${TONE[d.tone]}`} />
        <span className="font-medium text-ink">{d.statusLabel}</span>
      </p>
      {d.day && (
        <p className="mt-1">
          <span className="capitalize">{d.day.label}</span>: <span className="font-medium">{d.day.text}</span>
        </p>
      )}
      {d.rows.length > 0 && (
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {d.rows.map((r) => (
            <div key={r.days} className="contents">
              <dt className="text-ink-muted">{r.days}</dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      )}
      {d.note && <p className="mt-2 text-caption text-ink-muted">{d.note}</p>}
    </div>
  );
}
