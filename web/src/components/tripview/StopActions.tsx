"use client";
/** Per-stop controls on /mi-viaje: reorder, open the place page, remove. Each goes through a proposal. */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { TripStop } from "@/domain/types";
import { getSite } from "@/data/content";
import { IconChevronLeft, IconClose, IconInfo } from "@/components/shell/icons";
import { requestMove, requestMoveToDay, requestRemove } from "./proposals";

/** Every control says what it does: "Subir" and "Bajar" are words, not only arrows (4.4). */
const textBtn =
  "inline-flex min-h-11 items-center gap-1 rounded-control px-2.5 text-caption font-semibold text-ink hover:bg-surface-muted disabled:opacity-40 disabled:hover:bg-transparent";

export function StopActions({
  stop,
  index,
  count,
  disabled,
  days = 1,
}: {
  stop: TripStop;
  index: number;
  count: number;
  disabled: boolean;
  /** Days of the trip: with more than one, the stop can move to another day. */
  days?: number;
}) {
  const t = useT("trip");
  const site = getSite(stop.siteId);
  const name = site?.name ?? stop.siteId;
  return (
    <div className="-ml-2.5 flex flex-wrap items-center gap-x-1" role="group" aria-label={t("stop.actions", { name })}>
      <button
        type="button"
        className={textBtn}
        disabled={disabled || index === 0}
        onClick={() => requestMove(stop.siteId, index - 1)}
        aria-label={t("stop.upLabel", { name })}
      >
        <IconChevronLeft width={18} height={18} className="rotate-90" />
        {t("stop.up")}
      </button>
      <button
        type="button"
        className={textBtn}
        disabled={disabled || index === count - 1}
        onClick={() => requestMove(stop.siteId, index + 1)}
        aria-label={t("stop.downLabel", { name })}
      >
        <IconChevronLeft width={18} height={18} className="-rotate-90" />
        {t("stop.down")}
      </button>
      {site && (
        <Link href={`/lugares/${site.slug}`} className={textBtn}>
          <IconInfo width={16} height={16} />
          {t("stop.details")}<span className="sr-only">{t("stop.detailsSr", { name })}</span>
        </Link>
      )}
      {days > 1 && (
        <label className="relative ml-1 inline-flex min-h-11 items-center">
          <span className="sr-only">{t("stop.moveDay", { name })}</span>
          <select
            value={stop.day ?? 0}
            disabled={disabled}
            onChange={(e) => requestMoveToDay(stop.siteId, Number(e.target.value))}
            className="field w-auto disabled:opacity-40"
          >
            {Array.from({ length: days }, (_, d) => (
              <option key={d} value={d}>
                {t("day", { day: d + 1 })}
              </option>
            ))}
          </select>
        </label>
      )}
      <button type="button" className={`${textBtn} text-danger`} disabled={disabled} onClick={() => requestRemove(stop.siteId)}>
        <IconClose width={16} height={16} />
        {t("stop.remove")}<span className="sr-only">{t("stop.removeSr", { name })}</span>
      </button>
    </div>
  );
}
