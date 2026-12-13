import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRouteBySlug, routes } from "@/data/content";
import { loadPublishedCatalog } from "@/data/published";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";
import { DriveMode } from "@/components/drive/DriveMode";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  await loadPublishedCatalog();
  return routes().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "tour");
  await loadPublishedCatalog();
  const route = getRouteBySlug(slug);
  if (!route) return { title: t("page.routeNotFound") };
  return { title: t("page.driveTitle", { name: route.name }), description: t("page.driveDescription", { name: route.name }) };
}

export default async function DriveModePage({ params }: Props) {
  const { slug } = await params;
  await loadPublishedCatalog();
  const route = getRouteBySlug(slug);
  if (!route) notFound();
  return <DriveMode routeId={route.id} />;
}
