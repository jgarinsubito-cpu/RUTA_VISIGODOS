import Image from "next/image";
import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { FundingMark } from "@/components/legal/SiteFooter";
import { LegalPage, Section, Val } from "@/components/legal/LegalPage";
import { currentCatalog } from "@/data/content";
import { FUNDING, PARTNER_LOGOS, confirmedProjectCredits } from "@/data/legal";
import { loadPublishedCatalog } from "@/data/published";
import { collectCredits } from "@/domain/credits";
import { isLocale, type Locale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

type Props = { params: Promise<{ lang: string }> };

const localeOf = (lang: string): Locale => (isLocale(lang) ? lang : "es");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getT(localeOf(lang), "pages");
  return { title: t("creditos.title"), description: t("creditos.description") };
}

/** Free software the app is built with; `name: null` is "Next.js y React", named in the page's language. */
const SOFTWARE: { name: string | null; license: string; url: string }[] = [
  { name: null, license: "MIT", url: "https://nextjs.org" },
  { name: "Leaflet", license: "BSD-2-Clause", url: "https://leafletjs.com" },
  { name: "model-viewer (Google)", license: "Apache 2.0", url: "https://modelviewer.dev" },
  { name: "three.js", license: "MIT", url: "https://threejs.org" },
  { name: "meshoptimizer", license: "MIT", url: "https://meshoptimizer.org" },
  { name: "Supabase", license: "Apache 2.0", url: "https://supabase.com" },
];

function Count({ children }: { children: string }) {
  return <span className="text-ink-muted">{children}</span>;
}

/** A sentence with named link slots ("… elaborada por la {aemet}. …") rendered with `links[slot]` in place. */
function WithLinks({ text, links }: { text: string; links: Record<string, ReactNode> }) {
  const parts = text.split(/\{(\w+)\}/g);
  return <>{parts.map((p, i) => (i % 2 === 1 ? <Fragment key={i}>{links[p] ?? `{${p}}`}</Fragment> : p))}</>;
}

/** Generated from the published catalog: a new photo, recording or source is credited when it is published. */
export default async function CreditosPage({ params }: Props) {
  const locale = localeOf((await params).lang);
  const t = getT(locale, "legal");
  // Project credits and the grant text are fixed Spanish texts (data/legal.ts).
  const spanish = locale === "es" ? undefined : "es";
  await loadPublishedCatalog();
  const credits = collectCredits(currentCatalog());

  return (
    <LegalPage
      href="/creditos"
      eyebrow={t("credits.eyebrow")}
      title={t("credits.heading")}
      draft={false}
      spanishBody={false}
      intro={<p>{t("credits.intro")}</p>}
    >
      <div lang={spanish} className="contents">
      {confirmedProjectCredits().map((group) => (
        <Section key={group.heading} title={group.heading}>
          <ul className="list-none! pl-0!">
            {group.entries.map((e) => (
              <li key={e.name} className="pl-0!">
                <strong>
                  <Val>{e.name}</Val>
                </strong>
                <span className="block text-caption">
                  <Val>{e.role}</Val>
                </span>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      {PARTNER_LOGOS.length > 0 && (
        <ul className="list-none! flex flex-wrap items-center gap-3 pl-0!">
          {PARTNER_LOGOS.map((logo) => (
            <li key={logo.src} className="pl-0!">
              <span className={`inline-block max-w-full rounded-control p-3 ${logo.plate === "dark" ? "bg-logo-plate-dark" : "bg-logo-plate"}`}>
                <Image src={logo.src} width={Math.round((80 * logo.width) / logo.height)} height={80} alt={logo.alt} className="block h-20 w-auto max-w-full" />
              </span>
            </li>
          ))}
        </ul>
      )}
      </div>

      <Section id="financiacion" title={t("credits.funding")}>
        <FundingMark />
        <p lang={spanish} className="text-caption">
          {FUNDING.project}
        </p>
      </Section>

      <Section id="fuentes" title={t("credits.sources")}>
        <p>
          <WithLinks
            text={t("credits.sourcesIntro")}
            links={{ count: <Count>{t.plural("credits.sourceCount", credits.sources.length)}</Count> }}
          />
        </p>
        {credits.sources.length > 0 ? (
          <ul>
            {credits.sources.map((s) => (
              <li key={s.title}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.title}
                  </a>
                ) : (
                  s.title
                )}{" "}
                <span className="text-caption">· {t.plural("credits.claimCount", s.claims)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>{t("credits.noSources")}</p>
        )}
      </Section>

      <Section id="imagenes" title={t("credits.images")}>
        {credits.images.length > 0 ? (
          <ul className="list-none! pl-0!">
            {credits.images.map((g) => (
              <li key={`${g.author}|${g.license}`} className="pl-0!">
                <details className="group rounded-card border border-stone bg-surface">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2">
                    <span>
                      <strong>{g.author}</strong> · {g.license}
                    </span>
                    <Count>{t.plural("credits.imageCount", g.items.length)}</Count>
                  </summary>
                  <ul className="border-t border-stone px-4 py-3 text-caption">
                    {g.items.map((it) => (
                      <li key={`${it.sourceUrl ?? it.alt}${it.where}`}>
                        {it.where}:{" "}
                        {it.sourceUrl ? (
                          <a href={it.sourceUrl} target="_blank" rel="noopener noreferrer">
                            {it.alt}
                          </a>
                        ) : (
                          it.alt
                        )}
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
        ) : (
          <p>{t("credits.noImages")}</p>
        )}
        {credits.maps.map((m) => (
          <p key={m.where}>{t("credits.illustratedMap", { route: m.where, credit: m.credit })}</p>
        ))}
      </Section>

      {credits.audio.length > 0 && (
        <Section id="locuciones" title={t("credits.audio")}>
          {(() => {
            const lines = [...new Set(credits.audio.flatMap((a) => (a.credit ? [a.credit] : [])))];
            return (
              <>
                <p>{t.plural("credits.audioCount", credits.audio.length)}</p>
                {lines.length > 0 && (
                  <ul>
                    {lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
                {credits.missingAudioCredits > 0 && (
                  <p>
                    <Val>{t("credits.audioMissing", { count: credits.missingAudioCredits })}</Val>
                  </p>
                )}
              </>
            );
          })()}
        </Section>
      )}

      {credits.models.length > 0 && (
        <Section id="modelos" title={t("credits.models")}>
          <p>{t("credits.modelsIntro")}</p>
          <ul>
            {credits.models.map((m) => (
              <li key={m.where + m.name}>
                <strong>{m.name}</strong> ({m.where}){m.source ? t("credits.basedOn", { source: m.source }) : ""}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.podcasts.length > 0 && (
        <Section id="podcasts" title={t("credits.podcasts")}>
          <ul>
            {credits.podcasts.map((p) => (
              <li key={p.where + p.name}>
                <strong>{p.name}</strong> ({p.where})
                {p.credit ? `. ${p.credit}` : <Val>{t("credits.videoPending")}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.videos.length > 0 && (
        <Section id="videos" title={t("credits.videosPlain")}>
          <ul>
            {credits.videos.map((v) => (
              <li key={v.where + v.name}>
                <strong>{v.name}</strong> ({v.where})
                {v.credit ? `. ${v.credit}` : <Val>{t("credits.videoPending")}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.videos360.length > 0 && (
        <Section id="videos360" title={t("credits.videos360")}>
          <ul>
            {credits.videos360.map((v) => (
              <li key={v.where + v.name}>
                <strong>{v.name}</strong> ({v.where})
                {v.credit ? `. ${v.credit}` : <Val>{t("credits.videoPending")}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.panoramas.length > 0 && (
        <Section id="panoramicas" title={t("credits.panoramas")}>
          <ul>
            {credits.panoramas.map((p) => (
              <li key={p.where + p.name}>
                <strong>{p.name}</strong> ({p.where}){p.source ? t("credits.basedOn", { source: p.source }) : ""}
                {p.credit ? `. ${p.credit}` : <Val>{t("credits.panoramaPending")}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.pieceImages.length > 0 && (
        <Section id="piezas" title={t("credits.pieces")}>
          <p>{t("credits.piecesIntro")}</p>
          <ul>
            {credits.pieceImages.map((p) => (
              <li key={p.name + p.credit}>
                <strong>{p.name}</strong> ({p.where}). <Val>{p.credit}</Val>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="mapas" title={t("credits.maps")}>
        <p>
          <WithLinks
            text={t("credits.osm")}
            links={{
              link: (
                <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
                  {t("credits.osmLink")}
                </a>
              ),
            }}
          />
        </p>
      </Section>

      <Section id="datos-externos" title={t("credits.weather")}>
        <p>
          <WithLinks
            text={t("credits.weatherText")}
            links={{
              aemet: (
                <a href="https://www.aemet.es" target="_blank" rel="noopener noreferrer">
                  {t("credits.aemet")}
                </a>
              ),
              nap: (
                <a href="https://nap.dgt.es" target="_blank" rel="noopener noreferrer">
                  {t("credits.nap")}
                </a>
              ),
            }}
          />
        </p>
      </Section>

      <Section id="software" title={t("credits.software")}>
        <p>{t("credits.softwareIntro")}</p>
        <ul>
          {SOFTWARE.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.name ?? t("credits.softwareNextReact")}
              </a>{" "}
              · {s.license}
            </li>
          ))}
        </ul>
      </Section>
    </LegalPage>
  );
}
