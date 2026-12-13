"use client";
/**
 * Installs in the browser the catalog version the server rendered with, read in the page's
 * language, before anything below reads content (a parent renders before its children, and the
 * store hydrates on first read). null keeps the bundled demo catalog, which the browser already has.
 *
 * During server rendering this module state is shared by concurrent requests: a page in another
 * language may briefly install its own language. Hydration then corrects the text (see
 * docs/adr/0001-internacionalizacion.md, "Riesgos").
 */
import type { ReactNode } from "react";
import { demoCatalog, setCatalog } from "@/data/content";
import type { Catalog } from "@/domain/types";
import type { Locale } from "@/i18n/locales";

export function CatalogProvider({
  catalog,
  version,
  locale,
  children,
}: {
  catalog: Catalog | null;
  version: number | null;
  locale: Locale;
  children: ReactNode;
}) {
  if (catalog && version !== null) setCatalog(catalog, version, locale);
  else setCatalog(demoCatalog(), null, locale);
  return children;
}
