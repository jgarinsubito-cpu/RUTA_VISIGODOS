import type { Metadata } from "next";
import { OfflineHome } from "@/components/tour/OfflineHome";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "pages");
  return { title: t("offline.title") };
}

/** Shown by the service worker when a page is not available offline. */
export default function OfflinePage() {
  return <OfflineHome />;
}
