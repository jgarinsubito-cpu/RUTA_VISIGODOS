"use client";
/** One saved idea: the SiteCard plus "Añadir a mi viaje" (proposal flow) and "Quitar" (unsave). */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import type { Site } from "@/domain/types";
import { formatClock } from "@/domain/planner";
import { actions, useAppState } from "@/state/store";
import { IconClose, IconPlus, IconTrip } from "@/components/shell/icons";
import { SiteCard } from "@/components/shared/SiteCard";
import { PLACE_ITEM } from "@/components/shared/placeList";
import { requestAdd } from "./proposals";

export function SavedSiteItem({ site, onRemoved }: { site: Site; onRemoved?: () => void }) {
  const stop = useAppState((s) => s.trip.stops.find((st) => st.siteId === site.id));
  const pending = useAppState((s) => s.pendingProposal !== null);
  const t = useT("trip");

  return (
    <li className={`flex flex-col gap-2 ${PLACE_ITEM}`}>
      {/* The trip status is said once, in the row below (the card's own line would repeat it). */}
      <SiteCard site={site} indicators={false} />
      <div className="flex flex-wrap items-center gap-2">
        {stop ? (
          <>
            <p className="flex min-h-11 flex-1 basis-48 items-center gap-1.5 text-body font-semibold text-ink">
              <IconTrip width={18} height={18} className="shrink-0 text-ok" />
              <span>
                {t("saved.inTrip", { time: formatClock(stop.visitStart ?? stop.arrival) })}
                {stop.status === "provisional" && <span className="font-medium"> {t("saved.provisional")}</span>}
              </span>
            </p>
            <Link href="/mi-viaje" className="btn btn-tertiary">
              {t("saved.seeInTrip")}
            </Link>
          </>
        ) : (
          <button
            type="button"
            onClick={() => requestAdd(site.id)}
            disabled={pending}
            aria-label={t("saved.addLabel", { name: site.name })}
            className="btn btn-primary flex-1"
          >
            <IconPlus width={18} height={18} />
            {t("saved.add")}
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            actions.toggleSaved(site.id);
            onRemoved?.();
          }}
          aria-label={t("saved.removeLabel", { name: site.name })}
          className="btn btn-secondary gap-1.5"
        >
          <IconClose width={16} height={16} />
          {t("saved.remove")}
        </button>
      </div>
    </li>
  );
}
