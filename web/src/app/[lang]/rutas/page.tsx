import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import { routes } from "@/data/content";
import { loadPublishedCatalog } from "@/data/published";
import { RouteCard } from "@/components/shared/RouteCard";
import { DemoContentBadge } from "@/components/shared/DemoBadge";

type Props = { params: Promise<{ lang: string }> };

const localeOf = (lang: string): Locale => (isLocale(lang) ? lang : "es");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(localeOf(lang), "pages");
  return { title: t("rutas.title"), description: t("rutas.description") };
}

export default async function RoutesPage({ params }: Props) {
  const { lang } = await params;
  const t = getT(localeOf(lang), "pages");
  const [onePerOneBefore = "", onePerOneAfter = ""] = t("routes.onePerOne").split("{link}");
  await loadPublishedCatalog();
  return (
    <div className="mx-auto flex w-full max-w-wide flex-col gap-8 px-4 pb-12 pt-6 md:px-8 md:pt-10">
      <header className="flex flex-col gap-3">
        <p className="eyebrow">{t("routes.eyebrow")}</p>
        <h1 className="font-display text-heading leading-tight text-ink md:text-heading-lg">{t("routes.heading")}</h1>
        <p className="max-w-measure text-body text-ink-muted">
          {t("routes.intro")}
        </p>
        <DemoContentBadge className="self-start" />
        <Link
          href="/planificar"
          className="mt-1 flex flex-col gap-1 self-start rounded-card bg-surface-muted p-4 hover:bg-stone/40 md:max-w-xl"
        >
          <span className="font-semibold text-ink underline underline-offset-4">{t("routes.customTitle")}</span>
          <span className="text-caption text-ink-muted">{t("routes.customText")}</span>
        </Link>
      </header>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {routes().map((r) => (
          <li key={r.id} className="flex">
            <RouteCard route={r} className="w-full" />
          </li>
        ))}
      </ul>
      <p className="text-caption text-ink-muted">
        {onePerOneBefore}
        <Link href="/#lugares" className="font-semibold text-ink underline underline-offset-4">
          {t("routes.exploreLink")}
        </Link>
        {onePerOneAfter}
      </p>
    </div>
  );
}
