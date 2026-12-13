"use client";
/**
 * Admin home: what the web shows, the work waiting (in review, returned with a note, drafts not yet
 * sent), what there is of each kind, and the first import into an empty store.
 */
import Link from "next/link";
import { useState } from "react";
import type { AnyRecord } from "@/domain/editorial/records";
import type { RecordKind } from "@/domain/editorial/schema";
import { adminActions, useAdmin, type ActionResult } from "@/state/admin";
import { KIND_INFO, editPath, formatDate, recordTitle } from "./model";
import { ResultMessage, Section, StatusBadge, btnPrimary, btnSecondary } from "./ui";

const LIST_KINDS: Exclude<RecordKind, "showcase">[] = ["site", "stop", "claim", "story", "route", "piece", "service"];
const KIND_ORDER: RecordKind[] = ["showcase", ...LIST_KINDS];

function ImportDemo() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);
  return (
    <Section
      foldable={false}
      title="Empezar con el catálogo de demostración"
      description="El gestor está vacío. Importa los lugares, fichas, relatos y rutas de demostración que trae la app: quedarán en revisión hasta que los publiques."
    >
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setResult(await adminActions.importDemo());
          setBusy(false);
        }}
        className={`${btnPrimary} self-start`}
      >
        {busy ? "Importando…" : "Importar el catálogo de demostración"}
      </button>
      <ResultMessage result={result} />
    </Section>
  );
}

function Counts({ records }: { records: AnyRecord[] }) {
  return (
    <section aria-labelledby="home-counts" className="flex flex-col gap-3">
      <h2 id="home-counts" className="font-display text-title text-ink">
        Contenido
      </h2>
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {LIST_KINDS.map((kind) => {
          const own = records.filter((r) => r.kind === kind);
          const by = (status: AnyRecord["status"]) => own.filter((r) => r.status === status).length;
          return (
            <li key={kind}>
              <Link
                href={KIND_INFO[kind].path}
                className="flex h-full min-h-target flex-col gap-1 rounded-card border border-stone bg-surface p-4 transition-colors hover:border-ink"
              >
                <span className="font-display text-title text-ink">
                  {KIND_INFO[kind].many} <span className="font-sans text-caption text-ink-muted">· {own.length}</span>
                </span>
                <span className="text-caption text-ink-muted">
                  {by("published")} {by("published") === 1 ? "publicado" : "publicados"} · {by("review")} en revisión · {by("draft")}{" "}
                  {by("draft") === 1 ? "borrador" : "borradores"}
                  {by("retired") > 0 ? ` · ${by("retired")} retirados` : ""}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** A short list of records with their status, each a link to edit it. */
function RecordLinks({ records, extra }: { records: AnyRecord[]; extra?: (r: AnyRecord) => string | null }) {
  return (
    <ul className="flex flex-col divide-y divide-stone">
      {records.map((r) => (
        <li key={`${r.kind}:${r.id}`}>
          <Link href={editPath(r)} className="flex min-h-target flex-col justify-center gap-0.5 rounded-card px-1 py-2 hover:bg-surface-muted">
            <span className="text-body font-semibold text-ink">{recordTitle(r)}</span>
            <span className="flex flex-wrap items-center gap-x-2 text-2xs text-ink-muted">
              <span>{KIND_INFO[r.kind].one}</span>
              <StatusBadge status={r.status} retire={r.retire} />
              <span>{formatDate(r.updatedAt)}</span>
            </span>
            {extra?.(r) && <span className="text-caption text-ink">«{extra(r)}»</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AdminHome() {
  const records = useAdmin((s) => s.records);
  const live = useAdmin((s) => s.live);
  const role = useAdmin((s) => s.role);
  const error = useAdmin((s) => s.error);
  const byKind = (a: AnyRecord, b: AnyRecord) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.position - b.position;
  const inReview = records.filter((r) => r.status === "review").sort(byKind);
  const returned = records.filter((r) => r.status === "draft" && r.reviewNote);
  const drafts = records
    .filter((r) => r.status === "draft" && !r.reviewNote)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-heading text-ink md:text-heading-lg">Resumen</h1>
        <p className="max-w-measure text-body text-ink-muted">
          Aquí se preparan los lugares, fichas, relatos y rutas que ven los visitantes y que usa el asistente. Nada llega a la web
          hasta que alguien con permiso de validación lo publica.
        </p>
      </header>

      {error && <p className="rounded-card border border-danger/50 p-3 text-caption text-danger">{error}</p>}

      <section aria-labelledby="home-live" className="flex flex-col gap-1 rounded-card border border-stone bg-surface p-4 md:p-5">
        <h2 id="home-live" className="text-caption font-semibold text-ink-muted">
          En la web ahora
        </h2>
        {live ? (
          <p className="text-body text-ink">
            Versión {live.version}, publicada el {formatDate(live.publishedAt)}
            {live.note ? ` · «${live.note}»` : ""}
          </p>
        ) : (
          <p className="text-body text-ink">El catálogo de demostración incluido en la app: aún no se ha publicado nada desde el gestor.</p>
        )}
      </section>

      {records.length === 0 &&
        (role === "validator" ? (
          <ImportDemo />
        ) : (
          <p className="rounded-card border border-stone bg-surface p-4 text-body text-ink-muted">
            El gestor está vacío. Quien valida puede importar el catálogo de demostración; también puedes crear el primer lugar.
          </p>
        ))}

      {records.length > 0 && (
        <section aria-labelledby="home-work" className="flex flex-col gap-3">
          <h2 id="home-work" className="font-display text-title text-ink">
            Tu trabajo
          </h2>
          <div className="grid items-start gap-4 xl:grid-cols-3">
            <Section foldable={false} title={`Pendiente de revisión · ${inReview.length}`} description={inReview.length === 0 ? "No hay nada esperando revisión." : undefined}>
              {inReview.length > 0 && <RecordLinks records={inReview.slice(0, 8)} />}
              <Link href="/admin/publicar" className={`${role === "validator" && inReview.length > 0 ? btnPrimary : btnSecondary} self-start`}>
                {role === "validator" ? "Revisar y publicar" : "Ver lo pendiente"}
              </Link>
            </Section>
            <Section
              foldable={false}
              title={`Devueltos con nota · ${returned.length}`}
              description={returned.length === 0 ? "Nada devuelto: cuando quien valida devuelva algo con un comentario, aparecerá aquí." : "Quien valida los ha devuelto a borrador con un comentario."}
            >
              {returned.length > 0 && <RecordLinks records={returned} extra={(r) => r.reviewNote} />}
            </Section>
            <Section
              foldable={false}
              title={`Borradores sin enviar · ${drafts.length}`}
              description={drafts.length === 0 ? "No hay borradores pendientes." : "No se publicarán hasta que se envíen a revisión."}
            >
              {drafts.length > 0 && <RecordLinks records={drafts.slice(0, 8)} />}
            </Section>
          </div>
        </section>
      )}

      <Counts records={records} />
    </div>
  );
}
