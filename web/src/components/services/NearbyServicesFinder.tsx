/**
 * «Servicios cercanos, según Google Maps» on /servicios (docs/SERVICIOS-CERCANOS.md), on the server:
 * every place of the catalog with usable coordinates, grouped by town, each with the radius it gets
 * on its own page and its fallback links. The browser part is the place page's own section
 * (NearbyServicesSection, variant `directory`), which asks Google nothing until a category is chosen.
 * Missing browser key or no place to search near: nothing (null), so /servicios says nothing of it.
 * With no business of the network published, its words name neither the network nor its ranking
 * criteria (ServiceDirectory then hides them too).
 */
import { localities, services, sites } from "@/data/content";
import { nearbyChoices, nearbyPlace, placesByTown } from "@/domain/nearby-services";
import { getT } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { googleMapsEnabled } from "@/lib/google-maps-key";
import { NearbyServicesSection } from "@/components/place/NearbyServicesSection";

export function nearbyServicesFinder(locale: Locale = "es") {
  if (!googleMapsEnabled) return null;
  const t = getT(locale, "services");
  const all = sites();
  const towns = placesByTown(all, localities()).map((g) => ({
    town: g.town,
    places: g.places.map((site) => nearbyPlace(site, all, t)),
  }));
  if (towns.length === 0) return null;
  const network = services().length > 0;
  return (
    <section
      id="servicios-cercanos"
      aria-labelledby="servicios-cercanos-titulo"
      className="flex scroll-mt-6 flex-col gap-5 border-t border-stone pt-8 md:pt-10"
    >
      <header className="flex flex-col gap-2">
        <h2 id="servicios-cercanos-titulo" className="font-display text-title text-ink">
          {t("nearbyFinder.title")}
        </h2>
        <p className="max-w-measure text-body text-ink-muted">
          {network ? t("nearbyFinder.introNetwork") : t("nearbyFinder.intro")}
        </p>
      </header>
      <NearbyServicesSection variant="directory" towns={towns} categories={nearbyChoices(t)} />
    </section>
  );
}
