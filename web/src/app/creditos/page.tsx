import type { Metadata } from "next";
import { FundingMark } from "@/components/legal/SiteFooter";
import { LegalPage, Section, Val } from "@/components/legal/LegalPage";
import { currentCatalog } from "@/data/content";
import { FUNDING, PROJECT_CREDITS } from "@/data/legal";
import { loadPublishedCatalog } from "@/data/published";
import { collectCredits } from "@/domain/credits";

export const metadata: Metadata = {
  title: "Créditos",
  description: "Quién hace Ruta Visigoda de Toledo: equipo, validación científica, fuentes, fotografías, locuciones y reconstrucciones.",
};

const SOFTWARE: { name: string; license: string; url: string }[] = [
  { name: "Next.js y React", license: "MIT", url: "https://nextjs.org" },
  { name: "Leaflet", license: "BSD-2-Clause", url: "https://leafletjs.com" },
  { name: "model-viewer (Google)", license: "Apache 2.0", url: "https://modelviewer.dev" },
  { name: "three.js", license: "MIT", url: "https://threejs.org" },
  { name: "meshoptimizer", license: "MIT", url: "https://meshoptimizer.org" },
  { name: "Supabase", license: "Apache 2.0", url: "https://supabase.com" },
];

function Count({ n, one, many }: { n: number; one: string; many: string }) {
  return (
    <span className="text-ink-muted">
      {n} {n === 1 ? one : many}
    </span>
  );
}

/** Generated from the published catalog: a new photo, recording or source is credited when it is published. */
export default async function CreditosPage() {
  await loadPublishedCatalog();
  const credits = collectCredits(currentCatalog());

  return (
    <LegalPage
      href="/creditos"
      eyebrow="Créditos"
      title="Quién hace esta ruta"
      draft={false}
      intro={<p>Investigación, validación, imagen, voz y código: las personas, instituciones y fuentes detrás de cada parada.</p>}
    >
      {PROJECT_CREDITS.map((group) => (
        <Section key={group.heading} title={group.heading}>
          <ul className="list-none! pl-0!">
            {group.entries.map((e) => (
              <li key={e.name} className="pl-0!">
                <strong>
                  <Val>{e.name}</Val>
                </strong>
                <span className="block text-sm">
                  <Val>{e.role}</Val>
                </span>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section id="financiacion" title="Financiación">
        <FundingMark />
        <p className="text-sm">{FUNDING.project}</p>
      </Section>

      <Section id="fuentes" title="Fuentes">
        <p>
          Cada dato histórico de la app cita su fuente y su nivel de evidencia. Estas son las fuentes de las afirmaciones publicadas (
          <Count n={credits.sources.length} one="fuente" many="fuentes" />
          ):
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
                <span className="text-sm">· {s.claims === 1 ? "1 afirmación" : `${s.claims} afirmaciones`}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>Todavía no hay afirmaciones publicadas.</p>
        )}
      </Section>

      <Section id="imagenes" title="Fotografías e ilustraciones">
        {credits.images.length > 0 ? (
          <ul className="list-none! pl-0!">
            {credits.images.map((g) => (
              <li key={`${g.author}|${g.license}`} className="pl-0!">
                <details className="group rounded-xl border border-stone bg-surface">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2">
                    <span>
                      <strong>{g.author}</strong> · {g.license}
                    </span>
                    <Count n={g.items.length} one="imagen" many="imágenes" />
                  </summary>
                  <ul className="border-t border-stone px-4 py-3 text-sm">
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
          <p>Sin imágenes publicadas.</p>
        )}
        {credits.maps.map((m) => (
          <p key={m.where}>
            Mapa ilustrado de «{m.where}»: {m.credit}
          </p>
        ))}
      </Section>

      {credits.audio.length > 0 && (
        <Section id="locuciones" title="Locuciones">
          {(() => {
            const lines = [...new Set(credits.audio.flatMap((a) => (a.credit ? [a.credit] : [])))];
            return (
              <>
                <p>
                  <Count n={credits.audio.length} one="locución" many="locuciones" /> en los recorridos guiados.
                </p>
                {lines.length > 0 && (
                  <ul>
                    {lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
                {credits.missingAudioCredits > 0 && (
                  <p>
                    <Val>{`[Crédito de voz, guion y producción pendiente en ${credits.missingAudioCredits} locuciones]`}</Val>
                  </p>
                )}
              </>
            );
          })()}
        </Section>
      )}

      {credits.models.length > 0 && (
        <Section id="modelos" title="Reconstrucciones 3D">
          <p>
            Las reconstrucciones distinguen lo excavado de lo propuesto con un sello en cada modelo. Están basadas en las fuentes
            indicadas y las revisa el director del yacimiento.
          </p>
          <ul>
            {credits.models.map((m) => (
              <li key={m.where + m.name}>
                <strong>{m.name}</strong> ({m.where}){m.source ? `. Basada en: ${m.source}` : ""}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.podcasts.length > 0 && (
        <Section id="podcasts" title="Pódcast">
          <ul>
            {credits.podcasts.map((p) => (
              <li key={p.where + p.name}>
                <strong>{p.name}</strong> ({p.where})
                {p.credit ? `. ${p.credit}` : <Val>{". [Autoría de la grabación pendiente]"}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.videos.length > 0 && (
        <Section id="videos" title="Vídeos">
          <ul>
            {credits.videos.map((v) => (
              <li key={v.where + v.name}>
                <strong>{v.name}</strong> ({v.where})
                {v.credit ? `. ${v.credit}` : <Val>{". [Autoría de la grabación pendiente]"}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.videos360.length > 0 && (
        <Section id="videos360" title="Vídeos 360°">
          <ul>
            {credits.videos360.map((v) => (
              <li key={v.where + v.name}>
                <strong>{v.name}</strong> ({v.where})
                {v.credit ? `. ${v.credit}` : <Val>{". [Autoría de la grabación pendiente]"}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.panoramas.length > 0 && (
        <Section id="panoramicas" title="Panorámicas 360°">
          <ul>
            {credits.panoramas.map((p) => (
              <li key={p.where + p.name}>
                <strong>{p.name}</strong> ({p.where}){p.source ? `. Basada en: ${p.source}` : ""}
                {p.credit ? `. ${p.credit}` : <Val>{". [Autoría pendiente]"}</Val>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {credits.pieceImages.length > 0 && (
        <Section id="piezas" title="Fotografías de piezas de museo">
          <p>Se publican con permiso de cada museo y, en su caso, del titular de la pieza.</p>
          <ul>
            {credits.pieceImages.map((p) => (
              <li key={p.name + p.credit}>
                <strong>{p.name}</strong> ({p.where}). <Val>{p.credit}</Val>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="mapas" title="Cartografía">
        <p>
          Mapa base ©{" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
            colaboradores de OpenStreetMap
          </a>
          , con licencia ODbL.
        </p>
      </Section>

      <Section id="datos-externos" title="Tiempo y tráfico">
        <p>
          Previsiones meteorológicas: información elaborada por la{" "}
          <a href="https://www.aemet.es" target="_blank" rel="noopener noreferrer">
            Agencia Estatal de Meteorología (AEMET)
          </a>
          . Incidencias de tráfico: Dirección General de Tráfico, a través del{" "}
          <a href="https://nap.dgt.es" target="_blank" rel="noopener noreferrer">
            Punto de Acceso Nacional de Tráfico y Movilidad
          </a>
          , con licencia CC BY.
        </p>
      </Section>

      <Section id="software" title="Software">
        <p>La app está hecha con software libre:</p>
        <ul>
          {SOFTWARE.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.name}
              </a>{" "}
              · {s.license}
            </li>
          ))}
        </ul>
      </Section>
    </LegalPage>
  );
}
