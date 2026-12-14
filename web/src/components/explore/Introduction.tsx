"use client";
/**
 * «Antes de empezar»: the introduction to the route, on its own page (/introduccion) linked from the
 * home hero. Who the Visigoths were and why Toledo, what the route holds and how to read it. Every
 * word is content of the showcase (types.ts, `intro*`), written in the admin and translated like the
 * rest; the page only lays it out.
 */
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { showcase } from "@/data/content";
import { contentLang } from "@/domain/content-i18n";
import type { Showcase } from "@/domain/types";

/** Whether the showcase has an introduction to show (a title and a context text). */
export const hasIntroduction = (copy: Showcase) => Boolean(copy.introTitle?.trim() && copy.introContext?.trim());

/** "Tres visitas a pie: el yacimiento…" → the label before the first colon, and the rest. */
function labelled(entry: string): { label: string; rest: string } | null {
  const at = entry.indexOf(":");
  return at > 0 && at <= 40 && at < entry.length - 1 ? { label: entry.slice(0, at + 1), rest: entry.slice(at + 1) } : null;
}

export function Introduction() {
  const t = useT("explore");
  const copy = showcase();
  if (!hasIntroduction(copy)) {
    return (
      <div className="mx-auto flex w-full max-w-content flex-col gap-4 px-gutter py-section">
        <Link href="/" className="btn btn-primary self-start">
          {t("hero.explore")}
        </Link>
      </div>
    );
  }
  const paragraphs = (copy.introContext ?? "").split("\n").filter((p) => p.trim());
  const contents = copy.introContents ?? [];
  return (
    <article lang={contentLang(copy)} className="mx-auto flex w-full max-w-content flex-col gap-section px-gutter py-section">
      <h1 className="font-display text-display text-ink">{copy.introTitle}</h1>

      <section aria-labelledby="intro-context" className="flex max-w-measure flex-col gap-4">
        {copy.introContextTitle && (
          <h2 id="intro-context" className="font-display text-heading text-ink">
            {copy.introContextTitle}
          </h2>
        )}
        {paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? "text-lead text-ink" : "text-body text-ink"}>
            {p}
          </p>
        ))}
      </section>

      {(contents.length > 0 || copy.introReading) && (
        <section aria-labelledby="intro-contents" className="flex max-w-measure flex-col gap-4">
          {copy.introContentsTitle && (
            <h2 id="intro-contents" className="font-display text-heading text-ink">
              {copy.introContentsTitle}
            </h2>
          )}
          {contents.length > 0 && (
            <ul className="flex list-none flex-col gap-3 pl-0">
              {contents.map((entry, i) => {
                const parts = labelled(entry);
                return (
                  <li key={i} className="border-l-2 border-stone pl-4 text-body text-ink">
                    {parts ? (
                      <>
                        <strong className="font-semibold">{parts.label}</strong>
                        {parts.rest}
                      </>
                    ) : (
                      entry
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {copy.introReading && <p className="notice">{copy.introReading}</p>}
        </section>
      )}

      <div className="flex flex-col gap-2 md:flex-row">
        <Link href="/" className="btn btn-primary">
          {t("hero.explore")}
        </Link>
        <Link href="/rutas" className="btn btn-secondary">
          {t("hero.createTrip")}
        </Link>
      </div>
    </article>
  );
}
