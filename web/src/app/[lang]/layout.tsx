import type { Metadata, Viewport } from "next";
import { Lato, Noto_Serif_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { CatalogProvider } from "@/components/shell/CatalogProvider";
import { I18nProvider } from "@/components/shell/I18nProvider";
import { ServiceWorker } from "@/components/shell/ServiceWorker";
import { currentCatalog } from "@/data/content";
import { loadPublishedCatalog } from "@/data/published";
import { catalogForLocale } from "@/domain/content-translations";
import { isLocale, LOCALES } from "@/i18n/locales";
import { getMessages, getT } from "@/i18n/messages";
import { DEV_SW_RESET_SCRIPT } from "@/lib/sw-reset";
import { APPEARANCE_SCRIPT, THEME_COLOR } from "@/state/appearance";
import "../globals.css";

// docs/identidad-visual.md: Lato for interface and reading (400, and 700 for semibold and bold), Noto
// Serif Display only for titles of 22px or more (one weight). Downloaded at build and served from
// this site (next/font), Latin subset only.
const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["400", "700"] });
const notoSerif = Noto_Serif_Display({ variable: "--font-noto-serif", subsets: ["latin"], weight: "400" });

/** Every language is rendered ahead of time; Spanish is served without a prefix (src/proxy.ts). */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(isLocale(lang) ? lang : "es", "pages");
  return {
    title: { default: t("site.title"), template: t("site.titleTemplate") },
    description: t("site.description"),
    appleWebApp: { capable: true, title: "Ruta Visigoda", statusBarStyle: "default" },
    // favicon.ico (src/app) covers every browser; the SVG stays sharp where it is supported.
    icons: { icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }], apple: "/icons/apple-touch-icon.png" },
  };
}

export const viewport: Viewport = {
  // Browser chrome colour per system mode; a mode chosen in the menu overrides both (state/appearance).
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  // The published catalog (or the bundled demo) for this render, handed to the browser as data.
  const { version } = await loadPublishedCatalog();
  return (
    // The inline script sets the saved colour mode, contrast and display answers on <html> before the
    // first paint; React keeps those attributes (suppressHydrationWarning) instead of flashing.
    <html lang={lang} className={`${lato.variable} ${notoSerif.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_SCRIPT }} />
        {process.env.NODE_ENV !== "production" && <script dangerouslySetInnerHTML={{ __html: DEV_SW_RESET_SCRIPT }} />}
      </head>
      <body className="min-h-full">
        <I18nProvider locale={lang} messages={getMessages(lang)}>
          <CatalogProvider catalog={version === null ? null : catalogForLocale(currentCatalog(), lang)} version={version} locale={lang}>
            <AppShell>{children}</AppShell>
          </CatalogProvider>
        </I18nProvider>
        <ServiceWorker />
      </body>
    </html>
  );
}
