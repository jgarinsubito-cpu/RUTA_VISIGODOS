"use client";
/**
 * Publicar, in three steps: the records waiting in review (validators choose which go), what the
 * resulting version would break, and the button that puts it on the web (validators). Then the
 * history of published versions, folded, with restore.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { buildCatalog, liveData, recordKey, type AnyRecord } from "@/domain/editorial/records";
import type { RecordKind } from "@/domain/editorial/schema";
import { parseCatalog } from "@/domain/editorial/schema";
import { hasErrors, validateCatalog, type CatalogIssue } from "@/domain/editorial/validate";
import { adminActions, useAdmin, type ActionResult } from "@/state/admin";
import { KIND_INFO, changedFields, editPath, fieldLabel, formatDate, recordTitle } from "./model";
import { IssueList, ResultMessage, Section, btnPrimary, btnSecondary, inputClass } from "./ui";

const KIND_ORDER: RecordKind[] = ["showcase", "site", "claim", "story", "route"];

function changeLabel(record: AnyRecord, live: Parameters<typeof liveData>[0]): string {
  if (record.retire) return "Retirada de la web";
  if (liveData(live, record.kind, record.id) === undefined) return "Nuevo";
  const fields = changedFields(record, live);
  return fields.length > 0 ? `Cambia: ${fields.join(", ")}` : "Sin cambios respecto a la web";
}

function History() {
  const history = useAdmin((s) => s.history);
  const live = useAdmin((s) => s.live);
  const role = useAdmin((s) => s.role);
  const team = useAdmin((s) => s.team);
  const [confirm, setConfirm] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);
  if (history.length === 0) return null;
  return (
    <Section
      title="Versiones publicadas"
      description="Restaurar publica de nuevo una versión anterior; el historial no se borra."
      summary={`${history.length} ${history.length === 1 ? "versión" : "versiones"}${live ? ` · en la web, la ${live.version}` : ""}`}
      defaultOpen={false}
    >
      <ResultMessage result={result} />
      <ul className="flex flex-col divide-y divide-stone">
        {history.map((v) => (
          <li key={v.version} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <span className="flex min-w-0 flex-col text-caption">
              <span className="font-semibold text-ink">
                Versión {v.version}
                {v.version === live?.version ? " · en la web" : ""}
              </span>
              <span className="text-2xs text-ink-muted">
                {formatDate(v.publishedAt)}
                {v.publishedBy && team[v.publishedBy] ? ` · ${team[v.publishedBy]}` : ""}
                {v.note ? ` · «${v.note}»` : ""}
                {v.restoredFrom ? ` · copia de la versión ${v.restoredFrom}` : ""}
              </span>
            </span>
            {role === "validator" &&
              v.version !== live?.version &&
              (confirm === v.version ? (
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-caption text-ink">¿Volver a esta versión?</span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      setResult(await adminActions.restore(v.version));
                      setBusy(false);
                      setConfirm(null);
                    }}
                    className={btnPrimary}
                  >
                    Sí, restaurar
                  </button>
                  <button type="button" onClick={() => setConfirm(null)} className={btnSecondary}>
                    Cancelar
                  </button>
                </span>
              ) : (
                <button type="button" onClick={() => setConfirm(v.version)} className={btnSecondary}>
                  Restaurar<span className="sr-only"> la versión {v.version}</span>
                </button>
              ))}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function PublishPanel() {
  const records = useAdmin((s) => s.records);
  const live = useAdmin((s) => s.live);
  const role = useAdmin((s) => s.role);
  const [excluded, setExcluded] = useState<ReadonlySet<string>>(new Set());
  const [note, setNote] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);
  const liveCatalog = live?.catalog ?? null;
  const validator = role === "validator";

  const pending = useMemo(
    () =>
      records
        .filter((r) => r.status === "review")
        .sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.position - b.position),
    [records],
  );
  const drafts = records.filter((r) => r.status === "draft").length;
  const selected = pending.filter((r) => !excluded.has(recordKey(r)));

  const check = useMemo(() => {
    const keys = new Set(selected.map(recordKey));
    const catalog = buildCatalog(records, liveCatalog, { mode: "publish", selected: keys });
    const shape = parseCatalog(JSON.parse(JSON.stringify(catalog)));
    const shapeIssues: CatalogIssue[] = shape.ok
      ? []
      : shape.errors.slice(0, 10).map((e) => ({ severity: "error", kind: "site", id: "", message: `Formato: ${fieldLabel(e.path)} (${e.path}): ${e.message}` }));
    return [...shapeIssues, ...validateCatalog(catalog, liveCatalog)];
  }, [records, liveCatalog, selected]);
  const blocked = hasErrors(check);
  const serverIssues = result && !result.ok ? (result.issues ?? []) : [];

  const titleOf = (issue: CatalogIssue) => {
    const record = records.find((r) => r.kind === issue.kind && r.id === issue.id);
    return record ? { href: editPath(record), label: `${KIND_INFO[issue.kind].one}: ${recordTitle(record)}` } : null;
  };

  const toggle = (record: AnyRecord) =>
    setExcluded((ex) => {
      const next = new Set(ex);
      const key = recordKey(record);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  async function publish() {
    setBusy(true);
    setResult(null);
    const res = await adminActions.publish(selected, note);
    setBusy(false);
    setConfirming(false);
    setResult(res);
    if (res.ok) {
      setNote("");
      setExcluded(new Set());
    }
  }

  const step = "flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-caption font-semibold text-on-primary";

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-heading text-ink md:text-heading-lg">Publicar</h1>
        <p className="max-w-measure text-body text-ink-muted">
          {live ? `La web muestra la versión ${live.version} (${formatDate(live.publishedAt)}).` : "La web muestra el catálogo de demostración incluido en la app."}{" "}
          Publicar crea una versión nueva con lo que elijas de la lista; el resto sigue como está en la web.
          {!validator && " Solo quien valida puede publicar."}
        </p>
      </header>

      <section aria-labelledby="paso-1" className="flex flex-col gap-4 rounded-card border border-stone bg-surface p-4 md:p-6">
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className={step}>1</span>
          <div className="flex flex-col gap-1">
            <h2 id="paso-1" className="font-display text-title text-ink">
              En revisión · {pending.length}
            </h2>
            <p className="text-caption text-ink-muted">
              {pending.length === 0
                ? "No hay nada esperando revisión."
                : validator
                  ? "Todo lo marcado se publicará. Desmarca lo que prefieras dejar para otra vez."
                  : "Esto es lo que quien valida verá para publicar."}
              {drafts > 0 && ` ${drafts} ${drafts === 1 ? "borrador sin enviar no se publicará" : "borradores sin enviar no se publicarán"}.`}
            </p>
          </div>
        </div>
        {pending.length > 0 && (
          <fieldset>
            <legend className="sr-only">Cambios que se publicarán</legend>
            <ul className="flex flex-col gap-2">
              {pending.map((record) => {
                const on = !excluded.has(recordKey(record));
                return (
                  <li key={recordKey(record)} className={`flex items-start gap-3 rounded-card border p-3 ${on ? "border-ink" : "border-stone"}`}>
                    {validator && (
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(record)}
                        aria-label={`Incluir ${recordTitle(record)}`}
                        className="mt-1 size-5 shrink-0 accent-primary"
                      />
                    )}
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <Link href={editPath(record)} className="text-body font-semibold text-ink underline-offset-2 hover:underline">
                        {KIND_INFO[record.kind].one}: {recordTitle(record)}
                      </Link>
                      <span className="text-caption text-ink-muted">
                        {changeLabel(record, liveCatalog)} · {formatDate(record.updatedAt)}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        )}
      </section>

      {pending.length > 0 && (
        <section aria-labelledby="paso-2" aria-live="polite" className="flex flex-col gap-4 rounded-card border border-stone bg-surface p-4 md:p-6">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className={step}>2</span>
            <div className="flex flex-col gap-1">
              <h2 id="paso-2" className="font-display text-title text-ink">
                Comprobación
              </h2>
              <p className="text-caption text-ink-muted">
                {selected.length === 0 ? "Elige al menos un cambio." : `Así quedaría la web con ${selected.length} ${selected.length === 1 ? "cambio" : "cambios"}.`}
              </p>
            </div>
          </div>
          {blocked ? (
            <p className="text-body font-semibold text-danger">
              <span aria-hidden="true">✕ </span>Hay errores que impiden publicar.
            </p>
          ) : (
            <p className="text-body font-semibold text-ok">
              <span aria-hidden="true">✓ </span>Sin errores: se puede publicar.{check.length > 0 ? " Revisa los avisos." : ""}
            </p>
          )}
          <IssueList issues={check} linkFor={titleOf} />
        </section>
      )}

      {pending.length > 0 && validator && (
        <section aria-labelledby="paso-3" className="flex flex-col gap-4 rounded-card border border-stone bg-surface p-4 md:p-6">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className={step}>3</span>
            <h2 id="paso-3" className="font-display text-title text-ink">
              Publicar
            </h2>
          </div>
          <label className="flex flex-col gap-1.5 text-caption font-semibold text-ink">
            Qué cambia (opcional)
            <input value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} className={inputClass} placeholder="p. ej. Nuevas fichas de Guarrazar" />
          </label>
          {confirming ? (
            <div className="flex flex-col gap-3 rounded-card border border-ink p-4">
              <p className="text-body text-ink">¿Publicar ahora? Los visitantes verán estos cambios en su próxima visita.</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={busy} onClick={() => void publish()} className={btnPrimary}>
                  {busy ? "Publicando…" : "Sí, publicar"}
                </button>
                <button type="button" onClick={() => setConfirming(false)} className={btnSecondary}>
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <button type="button" disabled={blocked || selected.length === 0} onClick={() => setConfirming(true)} className={`${btnPrimary} self-start`}>
              Publicar {selected.length} {selected.length === 1 ? "cambio" : "cambios"}
            </button>
          )}
          {blocked && <p className="text-caption text-danger">Corrige los errores (o quita de la selección lo que los causa) para publicar.</p>}
          <ResultMessage result={result} />
          <IssueList issues={serverIssues} linkFor={titleOf} />
        </section>
      )}

      {(pending.length === 0 || !validator) && <ResultMessage result={result} />}
      <History />
    </div>
  );
}
