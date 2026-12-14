import type { Metadata } from "next";
import { Introduction } from "@/components/explore/Introduction";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "pages");
  return { title: t("introduccion.title"), description: t("introduccion.description") };
}

/** «Antes de empezar»: the introduction to the route (components/explore/Introduction.tsx). */
export default function IntroductionPage() {
  return <Introduction />;
}
