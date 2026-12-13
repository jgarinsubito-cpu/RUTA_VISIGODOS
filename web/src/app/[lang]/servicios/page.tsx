import type { Metadata } from "next";
import { loadPublishedCatalog } from "@/data/published";
import { ServiceDirectory } from "@/components/services/ServiceDirectory";
import { nearbyServicesFinder } from "@/components/services/NearbyServicesFinder";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "services");
  return { title: t("meta.title"), description: t("meta.description") };
}

export default async function ServiciosPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  // The places of «Servicios cercanos» are read on the server, from the published catalog.
  await loadPublishedCatalog();
  return <ServiceDirectory nearby={nearbyServicesFinder(isLocale(lang) ? lang : "es")} />;
}
