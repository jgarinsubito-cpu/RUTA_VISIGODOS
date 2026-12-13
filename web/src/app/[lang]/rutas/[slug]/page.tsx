import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { INTL_TAG, isLocale, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import type { ReactNode } from "react";
import { getRouteBySlug, getSite, routes, tourStopsForRoute } from "@/data/content";
import { loadPublishedCatalog } from "@/data/published";
import { inPageLocale } from "@/lib/page-locale";
import type { Site } from "@/domain/types";
import { estimateRoute } from "@/domain/planner";
import { formatDuration, TRANSPORT_LABEL, travelLegText } from "@/lib/labels";
import { IconChevronLeft, IconClock, IconInfo, IconPin, IconRoute } from "@/components/shell/icons";
import { ContentLanguageNote } from "@/components/shared/ContentLanguageNote";
import { contentLang } from "@/domain/content-i18n";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { HoursLabel } from "@/components/shared/HoursLabel";
import { SiteCard } from "@/components/shared/SiteCard";
import { DownloadedNote } from "@/components/shared/DownloadedNote";
import { PLACE_ITEM, PLACE_LIST } from "@/components/shared/placeList";
import { RouteActions } from "@/components/explore/RouteActions";
import { IllustratedRouteMap } from "@/components/tour/IllustratedRouteMap";

type Props = { params: Promise<{ lang: string; slug: string }> };

const localeOf = (lang: string): Locale => (isLocale(lang) ? lang : "es");

export async function generateStaticParams() {
  await loadPublishedCatalog();
  return routes().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  await loadPublishedCatalog();
  const route = inPageLocale(localeOf(lang), () => getRouteBySlug(slug));
  if (!route) return { title: getT(localeOf(lang), "pages")("ruta.notFoundTitle") };
  return { title: route.name, description: route.summary };
}

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 text-ink-muted">{icon}</span>
      <div className="flex flex-col">
        <dt className="text-caption text-ink-muted">{label}</dt>
        <dd className="text-body font-semibold text-ink">{children}</dd>
      </div>
    </div>
  );
}

export default async function RouteDetailPage({ params }: Props) {
  const { lang, slug } = await params;
  const locale = localeOf(lang);
  const t = getT(locale, "pages");
  await loadPublishedCatalog();
  return inPageLocale(locale, () => {
  const route = getRouteBySlug(slug);
  if (!route) notFound();

  const stops = route.stopIds.map((id) => getSite(id)).filter((s): s is Site => s !== undefined);
  const localities = Array.from(new Set(stops.map((s) => s.locality)));
  const approximate = stops.some((s) => s.coordinates.approximate);
  const estimate = estimateRoute(route);
  const tourStops = tourStopsForRoute(route);

  return (
    <div className="mx-auto flex w-full max-w-wide flex-col gap-10 px-4 pb-12 pt-4 md:px-8 md:pt-8">
      <Link href="/rutas" className="back-link">
        <IconChevronLeft width={18} height={18} />
        {t("route.allRoutes")}
      </Link>

      <header className="flex flex-col gap-4">
        <p className="eyebrow">
          {t("route.eyebrow", { places: new Intl.ListFormat(INTL_TAG[locale], { type: "conjunction" }).format(localities) })}
        </p>
        <h1 className="font-display text-heading leading-tight text-ink md:text-heading-lg">{route.name}</h1>
        <p className="max-w-measure text-lead text-ink">{route.theme}</p>
        {route.demo && <DemoBadge className="self-start" />}
        <DownloadedNote tourId={route.id} variant="notice" />
        <p className="max-w-measure text-body text-ink-muted" lang={contentLang(route)}>
          {route.summary}
        </p>
        <ContentLanguageNote records={[route]} />
        <RouteActions routeId={route.id} />
      </header>

      {/* Duration, transport and stops in one line, no boxes. */}
      <dl className="-mt-4 flex flex-wrap gap-x-8 gap-y-3 border-y border-stone py-4">
        <Fact icon={<IconClock width={18} height={18} />} label={t("route.duration")}>
          {t("route.durationValue", { duration: formatDuration(estimate.minutes) })}
        </Fact>
        <Fact icon={<IconRoute width={18} height={18} />} label={t("route.transport")}>
          {TRANSPORT_LABEL[route.transport]}
        </Fact>
        <Fact icon={<IconPin width={18} height={18} />} label={t("route.stops")}>
          {t.plural("route.stopCount", stops.length)}
        </Fact>
      </dl>

      {route.illustratedMap && (
        <section aria-labelledby="route-map" className="flex max-w-3xl flex-col gap-3">
          <h2 id="route-map" className="font-display text-title text-ink">
            {t("route.mapHeading")}
          </h2>
          <IllustratedRouteMap
            map={route.illustratedMap}
            stopNumbers={new Map(tourStops.map((t, i) => [t.id, i + 1]))}
            stopNames={new Map(tourStops.map((t) => [t.id, t.name]))}
          />
        </section>
      )}

      <section aria-labelledby="route-stops" className="flex flex-col gap-4">
        <h2 id="route-stops" className="font-display text-title text-ink">
          {t("route.stopsHeading")}
        </h2>
        <p className="text-caption text-ink-muted">
          {t("route.estimates")}
          {approximate && ` ${t("route.approximate")}`}
        </p>
        <div className="@container/list">
        <ol className={PLACE_LIST}>
          {stops.map((s, i) => {
            const leg = estimate.stops.find((st) => st.siteId === s.id)?.travelMinutesFromPrevious ?? 0;
            return (
            <li key={s.id} className={`flex flex-col gap-2 ${PLACE_ITEM}`}>
              <p className="flex items-center gap-2 text-caption text-ink-muted">
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-2xs font-semibold text-on-primary"
                >
                  {i + 1}
                </span>
                <span>
                  <span className="font-semibold text-ink">{t("route.stopNumber", { n: i + 1 })}</span>
                  {" · "}
                  {i === 0 ? t("route.start") : t("route.leg", { leg: travelLegText(leg, route.transport) })}
                </span>
              </p>
              <SiteCard site={s} />
              <HoursLabel hours={s.hours} />
            </li>
            );
          })}
        </ol>
        </div>
        {stops.some((s) => s.image) && <p className="text-caption text-ink-muted">{t("route.photoCredits")}</p>}
      </section>

      {route.limitations.length > 0 && (
        <section aria-labelledby="route-limits" className="notice notice-warn max-w-measure flex-col gap-1 text-body">
          <h2 id="route-limits" className="flex items-center gap-2 text-body font-semibold text-ink">
            <IconInfo className="shrink-0 text-warn" />
            {t("route.limitations")}
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-body text-ink">
            {route.limitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
  });
}
