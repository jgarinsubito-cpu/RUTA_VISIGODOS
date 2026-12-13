import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import { getSiteBySlug, sites } from "@/data/content";
import { loadPublishedCatalog } from "@/data/published";
import { inPageLocale } from "@/lib/page-locale";
import { IconChevronLeft } from "@/components/shell/icons";
import { PlacePanel } from "@/components/place/PlacePanel";
import { NearbyServices } from "@/components/place/NearbyServices";

type Props = { params: Promise<{ lang: string; slug: string }> };

const localeOf = (lang: string): Locale => (isLocale(lang) ? lang : "es");

export async function generateStaticParams() {
  await loadPublishedCatalog();
  return sites().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  await loadPublishedCatalog();
  const site = inPageLocale(localeOf(lang), () => getSiteBySlug(slug));
  if (!site) return { title: getT(localeOf(lang), "pages")("lugar.notFoundTitle") };
  return { title: site.name, description: site.tagline };
}

export default async function PlacePage({ params }: Props) {
  const { lang, slug } = await params;
  const t = getT(localeOf(lang), "pages");
  await loadPublishedCatalog();
  const site = getSiteBySlug(slug);
  if (!site) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl">
      <nav aria-label={t("place.back")} className="px-4 pt-3 md:px-8 md:pt-6">
        <Link
          href="/#lugares"
          className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-control px-2 text-body font-semibold text-ink-muted hover:text-ink"
        >
          <IconChevronLeft width={18} height={18} />
          {t("place.backToExplore")}
        </Link>
      </nav>
      <PlacePanel variant="page" siteId={site.id} nearby={<NearbyServices site={site} locale={localeOf(lang)} />} />
    </div>
  );
}
