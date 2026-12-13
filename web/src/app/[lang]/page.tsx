import type { Metadata } from "next";
import { ExploreHome } from "@/components/explore/ExploreHome";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "pages");
  return { title: { absolute: t("home.title") } };
}

export default function Home() {
  return <ExploreHome />;
}
