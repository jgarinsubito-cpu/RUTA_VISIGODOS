"use client";
/**
 * Frame of the legal and credits pages: title, date, draft notice while a lawyer has not reviewed
 * the texts, and links between the pages. Values still unknown ("[…]" in data/legal.ts) are
 * highlighted so nobody publishes them by mistake.
 *
 * The legal texts are binding in Spanish and need legal review before translation: in other
 * languages the page chrome is translated, and the body is marked lang="es" under a note saying
 * so (docs/LEGAL.md). A client component so the chrome follows the page's language (I18nProvider);
 * without a provider (plain tests) the pending-value marks read in Spanish.
 */
import type { ReactNode } from "react";
import { LEGAL, legalDate } from "@/data/legal";
import { Link } from "@/i18n/navigation";
import type { T } from "@/i18n/types";
import { useLocale, useOptionalT, useT } from "@/components/shell/I18nProvider";

/** The legal pages, in footer order; label: legal "link.<key>". */
export const LEGAL_PAGES = [
  { href: "/aviso-legal", key: "link.avisoLegal" },
  { href: "/privacidad", key: "link.privacidad" },
  { href: "/cookies", key: "link.cookies" },
  { href: "/accesibilidad", key: "link.accesibilidad" },
  { href: "/creditos", key: "link.creditos" },
] as const;

/**
 * What a visitor reads for a "[…]" placeholder: never the brackets nor the editor's note inside them.
 * "[confirmar …]" reads «Pendiente de confirmar»; a note that already says it is pending is shown
 * without brackets; anything else reads «Dato pendiente».
 */
export function pendingLabel(placeholder: string, t?: T<"legal"> | null): string {
  const inner = placeholder.replace(/^\[|\]$/g, "").trim();
  if (/^confirmar\b/i.test(inner)) return t ? t("pendingConfirm") : "Pendiente de confirmar";
  if (/\bpendiente\b/i.test(inner)) return inner.charAt(0).toUpperCase() + inner.slice(1);
  return t ? t("pendingValue") : "Dato pendiente";
}

/** Text with its "[…]" parts shown as pending values, marked, without the brackets. */
export function Val({ children }: { children: string }) {
  const t = useOptionalT("legal");
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <mark key={i} className="rounded-sm bg-warn-soft px-1 text-caption font-semibold text-ink">
            {pendingLabel(p, t)}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-6 flex-col gap-2.5" aria-labelledby={id ? `${id}-h` : undefined}>
      <h2 id={id ? `${id}-h` : undefined} className="font-display text-title text-ink">
        {title}
      </h2>
      <div className="flex flex-col gap-2.5 text-body leading-relaxed text-ink-muted [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:text-ink [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

/** Definition list of facts (owner data, a provider). */
export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="grid gap-x-4 gap-y-1.5 rounded-card border border-stone bg-surface p-4 text-caption md:grid-cols-[minmax(9rem,auto)_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="font-semibold text-ink">{k}</dt>
          <dd className="mb-1.5 text-ink-muted md:mb-0">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LegalLinks({ current, className = "" }: { current?: string; className?: string }) {
  const t = useT("legal");
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1 text-caption ${className}`}>
      {LEGAL_PAGES.map((p) => (
        <li key={p.href}>
          <Link
            href={p.href}
            aria-current={current === p.href ? "page" : undefined}
            className={`inline-flex min-h-11 items-center underline-offset-4 hover:underline ${current === p.href ? "font-semibold text-ink" : "text-ink-muted"}`}
          >
            {t(p.key)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** "Borrador … Los datos marcados como Dato pendiente o Pendiente de confirmar …", with the marks where the language puts them. */
function DraftNotice() {
  const t = useT("legal");
  const parts = t("draft").split(/(\{pending\}|\{confirm\})/);
  return (
    <p className="rounded-card border border-warn/40 bg-warn-soft p-3 text-caption">
      {parts.map((part, i) =>
        part === "{pending}" || part === "{confirm}" ? (
          <mark key={i} className="rounded-sm bg-surface px-1 font-semibold text-ink">
            {t(part === "{pending}" ? "pendingValue" : "pendingConfirm")}
          </mark>
        ) : (
          part
        ),
      )}
    </p>
  );
}

export function LegalPage({
  eyebrow,
  title,
  intro,
  children,
  draft = !LEGAL.reviewedByLawyer,
  spanishBody = true,
}: {
  /** The page's own path (kept for callers; the footer links every legal page). */
  href: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  /** Show the "pending legal review" notice. */
  draft?: boolean;
  /** The intro and body are the binding Spanish text (false for pages translated in full, like the credits). */
  spanishBody?: boolean;
}) {
  const t = useT("legal");
  const locale = useLocale();
  const header = (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="font-display text-heading leading-tight md:text-heading-lg">{title}</h1>
      <p className="text-caption text-ink-muted">{t("updated", { date: legalDate(LEGAL.updated, locale) })}</p>
      {draft && <DraftNotice />}
    </>
  );
  const introBlock = intro && <div className="text-lead leading-relaxed text-ink-muted">{intro}</div>;

  if (locale === "es" || !spanishBody) {
    return (
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-7 px-4 py-5 text-ink md:px-8 md:py-8">
        <header className="flex flex-col gap-2">
          {header}
          {introBlock}
        </header>
        {children}
      </article>
    );
  }

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-7 px-4 py-5 text-ink md:px-8 md:py-8">
      <header className="flex flex-col gap-2">
        {header}
        <p className="rounded-card border border-stone bg-surface-muted p-3 text-caption">{t("spanishOnly")}</p>
      </header>
      <div lang="es" className="flex flex-col gap-7">
        {introBlock}
        {children}
      </div>
    </article>
  );
}
