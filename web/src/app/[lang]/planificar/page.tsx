import type { Metadata } from "next";
import { ThematicPlanner } from "@/components/planner/ThematicPlanner";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "planner");
  return { title: t("meta.title"), description: t("meta.description") };
}

export default function PlanificarPage() {
  return <ThematicPlanner />;
}
