/**
 * «Servicios cercanos» of a place's page (docs/SERVICIOS-CERCANOS.md), on the server: decides whether
 * the section exists (the browser key and usable coordinates) and prepares what it needs, so the
 * catalog-wide radius rule never travels to the browser. Rendered only by
 * app/lugares/[slug]/page.tsx and passed to PlacePanel: never in the panel beside the app's own map,
 * so Google results never sit on it.
 */
import type { Site } from "@/domain/types";
import { sites } from "@/data/content";
import { hasUsableCoordinates, nearbyChoices, nearbyPlace } from "@/domain/nearby-services";
import type { Locale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import { googleMapsEnabled } from "@/lib/google-maps-key";
import { NearbyServicesSection } from "./NearbyServicesSection";

export function NearbyServices({ site, locale = "es" }: { site: Site; locale?: Locale }) {
  if (!googleMapsEnabled || !hasUsableCoordinates(site)) return null;
  const t = getT(locale, "services");
  return (
    <NearbyServicesSection
      variant="place"
      towns={[{ town: site.locality, places: [nearbyPlace(site, sites(), t)] }]}
      categories={nearbyChoices(t)}
    />
  );
}
