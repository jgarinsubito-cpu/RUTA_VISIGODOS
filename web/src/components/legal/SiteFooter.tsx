"use client";
/**
 * Site footer: who validates the content (Urbs Regia), the Ministry of Culture grant mark (text
 * and logo required by the grant) and the legal pages. Shown under the content pages; the
 * full-screen ones (assistant, map, guided tours) leave it out — see AppShell.
 *
 * The grant sentence is a required exact text and the association's description is its own
 * approved text: both stay in Spanish, marked lang="es", in every language. The language
 * switcher lives in the utility sheet ("Menú"). FundingMark needs no provider (plain tests).
 */
import Image from "next/image";
import { FUNDING, LEGAL, VALIDATOR } from "@/data/legal";
import { useT } from "@/components/shell/I18nProvider";
import { LegalLinks } from "./LegalPage";

/**
 * Widest the logo is drawn, in CSS pixels (w-80): wide enough to read «Ministerio de Cultura»
 * in the lock-up, and no more than the 513-pixel file holds sharply on a 2× screen.
 */
const LOGO_WIDTH = 320;

/**
 * The required grant mark: the Ministry's logo, then the exact required sentence. Nothing without
 * the official logo file (FUNDING.logo): the mark goes whole, never with a placeholder.
 */
export function FundingMark() {
  const logo = FUNDING.logo;
  if (!logo) return null;
  return (
    <figure className="flex flex-col items-start gap-2">
      {/* The lock-up is drawn for a white ground (black lettering, light green): on a light plate in
          dark mode too (logo-plate), whose padding is the clear space the file itself lacks. */}
      <span className="inline-block max-w-full rounded-control bg-logo-plate p-3">
        <Image
          src={logo.src}
          width={LOGO_WIDTH}
          height={Math.round((LOGO_WIDTH * logo.height) / logo.width)}
          alt={FUNDING.logoAlt}
          lang="es"
          className="block h-auto w-80 max-w-full"
        />
      </span>
      <figcaption lang="es" className="text-caption font-semibold text-ink">{FUNDING.text}</figcaption>
    </figure>
  );
}

export function SiteFooter() {
  const t = useT("legal");
  return (
    <footer className="rosette-band mt-8 bg-surface">
      <div className="mx-auto grid w-full max-w-wide gap-6 px-gutter py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:px-gutter-lg">
        <section aria-labelledby="footer-validator" className="flex flex-col gap-1.5">
          <p className="text-caption font-semibold text-accent">{t("footer.validation")}</p>
          <h2 id="footer-validator" className="font-display text-title text-ink">
            {VALIDATOR.name}
          </h2>
          <p className="text-caption text-ink-muted">{t("footer.validatorSummary")}</p>
          <p className="text-caption text-ink-muted">{t("footer.validatorRole")}</p>
          <a
            href={VALIDATOR.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-target-min items-center self-start text-caption font-semibold text-ink underline underline-offset-4"
          >
            urbsregia.eu
            <span className="sr-only">{t("footer.newTab")}</span>
          </a>
        </section>

        <section aria-label={t("footer.funding")} className="flex flex-col gap-2">
          <FundingMark />
          <p lang="es" className="text-caption text-ink-muted">
            {FUNDING.project}
          </p>
        </section>
      </div>
      <div className="border-t border-stone">
        <div className="mx-auto flex w-full max-w-wide flex-col gap-1 px-gutter py-2 md:flex-row md:items-center md:justify-between md:px-gutter-lg">
          <nav aria-label={t("footer.legalNav")}>
            <LegalLinks />
          </nav>
          <p className="pb-2 text-caption text-ink-muted md:pb-0">{LEGAL.product} · Destino Plus</p>
        </div>
      </div>
    </footer>
  );
}
