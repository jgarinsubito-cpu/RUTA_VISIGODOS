"use client";
/**
 * «Plano de las paradas» of a place, folded by default: the plan (StopsMap) and a button to see
 * one's own position on it. The position is asked only when the visitor presses the button, is
 * drawn on this device and is never stored or sent (lib/useGeolocation).
 */
import { useState } from "react";
import { useT } from "@/components/shell/I18nProvider";
import type { GeoFix } from "@/domain/geo";
import type { Site, Stop } from "@/domain/types";
import { useGeolocation } from "@/lib/useGeolocation";
import { StopsMap } from "./StopsMapLazy";
import type { StopsMapStop } from "./StopsMap";

/** In the country a street map shows nothing of the place: the aerial photograph is the base. */
export const aerialFirst = (site: Pick<Site, "kind">) => site.kind === "archaeological" || site.kind === "landscape";

/**
 * The stops as the plan draws them. A stop without a point of its own takes the place's point only
 * when no stop has its own (a museum: one marker for all); otherwise it is listed without a marker.
 */
export function planStops(site: Pick<Site, "coordinates">, stops: readonly Pick<Stop, "id" | "name" | "coordinates">[]): StopsMapStop[] {
  const someOwn = stops.some((s) => s.coordinates);
  return stops.map((s) => {
    const c = s.coordinates ?? (someOwn ? undefined : site.coordinates);
    return { id: s.id, name: s.name, point: c ? { lat: c.lat, lng: c.lng } : undefined };
  });
}

export function StopsPlanView({ stops, currentIndex, fix, aerial }: { stops: StopsMapStop[]; currentIndex: number; fix: GeoFix | null; aerial: boolean }) {
  const t = useT("tour");
  return <StopsMap stops={stops} currentIndex={currentIndex} fix={fix} aerial={aerial} labels={{ you: t("stopsMap.you"), aerial: t("stopsMap.aerial"), map: t("stopsMap.map") }} />;
}

export function StopsPlan({ site, stops }: { site: Site; stops: readonly Stop[] }) {
  const t = useT("tour");
  const [locating, setLocating] = useState(false);
  const { fix, status } = useGeolocation(locating);
  const plan = planStops(site, stops);
  if (!plan.some((s) => s.point)) return null;
  return (
    <details className="border-t border-stone pt-2">
      <summary className="min-h-11 cursor-pointer content-center text-body font-semibold text-ink underline-offset-4 hover:underline">{t("stopsMap")}</summary>
      <div className="mt-2 flex flex-col gap-2">
        <StopsPlanView stops={plan} currentIndex={-1} fix={fix} aerial={aerialFirst(site)} />
        {fix ? (
          <p className="text-caption text-ink-muted">{t("stopsMap.withPosition")}</p>
        ) : (
          <button type="button" onClick={() => setLocating(true)} disabled={locating && status === "locating"} className="btn btn-secondary w-full md:w-auto md:self-start">
            {status === "denied" || status === "unavailable" ? t("stopsMap.unavailable") : locating ? t("stopsMap.locating") : t("stopsMap.locate")}
          </button>
        )}
      </div>
    </details>
  );
}
