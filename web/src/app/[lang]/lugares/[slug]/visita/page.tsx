import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteBySlug, sites, visitStopsForSite } from "@/data/content";
import { loadPublishedCatalog } from "@/data/published";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import { GuidedTour } from "@/components/tour/GuidedTour";

type Props = { params: Promise<{ lang: string; slug: string }> };

/** Guided visit of the stops inside one place (a dig, a museum). */
export async function generateStaticParams() {
  await loadPublishedCatalog();
  return sites()
    .filter((s) => visitStopsForSite(s.id).length > 1)
    .map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "tour");
  await loadPublishedCatalog();
  const site = getSiteBySlug(slug);
  if (!site) return { title: t("page.placeNotFound") };
  return { title: t("page.visitTitle", { name: site.name }), description: site.tagline };
}

export default async function GuidedVisitPage({ params }: Props) {
  const { slug } = await params;
  await loadPublishedCatalog();
  const site = getSiteBySlug(slug);
  if (!site || visitStopsForSite(site.id).length < 2) notFound();
  return <GuidedTour source={{ kind: "site", id: site.id }} />;
}
