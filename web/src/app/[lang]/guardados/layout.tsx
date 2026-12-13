import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "pages");
  return { title: t("guardados.title"), description: t("guardados.description") };
}

export default function GuardadosLayout({ children }: { children: ReactNode }) {
  return children;
}
