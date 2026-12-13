"use client";
/**
 * Locale-aware navigation for visitor screens: drop-in replacements for next/link and
 * next/navigation that keep the visitor in their language. Write hrefs without a language
 * prefix ("/rutas"); Spanish keeps them as they are, other languages get "/en/rutas".
 */
import NextLink from "next/link";
import { usePathname as useNextPathname, useRouter as useNextRouter } from "next/navigation";
import { forwardRef, useMemo, type ComponentProps } from "react";
import { useLocale } from "@/components/shell/I18nProvider";
import { localizeHref, stripLocale } from "./locales";

type LinkProps = ComponentProps<typeof NextLink>;

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ href, ...props }, ref) {
  const locale = useLocale();
  const localized =
    typeof href === "string"
      ? localizeHref(href, locale)
      : { ...href, pathname: href.pathname ? localizeHref(href.pathname, locale) : href.pathname };
  return <NextLink ref={ref} href={localized} {...props} />;
});

/** The current path without its language prefix ("/en/mapa" → "/mapa"), for active-link checks. */
export function usePathname(): string {
  return stripLocale(useNextPathname() ?? "/");
}

/** next/navigation's router, with push/replace/prefetch localized. */
export function useRouter(): ReturnType<typeof useNextRouter> {
  const router = useNextRouter();
  const locale = useLocale();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) => router.push(localizeHref(href, locale), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) => router.replace(localizeHref(href, locale), options),
      prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) => router.prefetch(localizeHref(href, locale), options),
    }),
    [router, locale],
  );
}

/** Localize an href by hand (window.location, share links). */
export function useLocalizeHref(): (href: string) => string {
  const locale = useLocale();
  return (href: string) => localizeHref(href, locale);
}
