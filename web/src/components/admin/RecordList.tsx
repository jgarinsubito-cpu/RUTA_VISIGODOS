"use client";
/**
 * List of one kind of record: search, status filter (visible choices with counts), place filter,
 * order (places and routes) and "new"; empty states say what the kind is and what to do.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import type { AnyRecord, RecordStatus } from "@/domain/editorial/records";
import type { RecordDataByKind, RecordKind } from "@/domain/editorial/schema";
import { KIND_LABEL, SERVICE_CATEGORY_LABEL, TRANSPORT_LABEL } from "@/lib/labels";
import { EVIDENCE_LABEL } from "@/components/shared/EvidenceBadge";
import { IconChevronDown, IconPlus } from "@/components/shell/icons";
import { adminActions, useAdmin, type ActionResult } from "@/state/admin";
import { liveData } from "@/domain/editorial/records";
import { KIND_INFO, STATUS_LABEL, editPath, formatDate, recordTitle } from "./model";
import { StatusBadge, btnPrimary, btnSecondary, inputClass } from "./ui";

type ListKind = Exclude<RecordKind, "showcase">;

function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function detail(record: AnyRecord, siteName: (id: string) => string): string {
  switch (record.kind) {
    case "site": {
      const d = record.data as RecordDataByKind["site"];
      return [d.locality, KIND_LABEL[d.kind], d.visigothic ? "Visigodo" : "Patrimonio no visigodo"].filter(Boolean).join(" · ");
    }
    case "stop": {
      const d = record.data as RecordDataByKind["stop"];
      return [`${siteName(d.siteId)} · parada ${d.order}`, d.audio ? "con audio" : "sin audio", `${d.gallery.length} ${d.gallery.length === 1 ? "imagen" : "imágenes"}`].join(" · ");
    }
    case "piece": {
      const d = record.data as RecordDataByKind["piece"];
      const pending = d.images.filter((im) => im.permission !== "granted").length;
      return [d.museum.name, d.provenance, d.date, pending ? `${pending} foto(s) sin permiso` : `${d.images.length} foto(s)`].filter(Boolean).join(" · ");
    }
    case "service": {
      const d = record.data as RecordDataByKind["service"];
      return [SERVICE_CATEGORY_LABEL[d.category], d.locality, d.demo ? "Ejemplo" : d.partner ? "Adherida" : "Sin adhesión", d.checkedOn ? `comprobado ${d.checkedOn}` : "sin comprobar"].join(" · ");
    }
    case "claim": {
      const d = record.data as RecordDataByKind["claim"];
      return `${EVIDENCE_LABEL[d.evidence]} · ${siteName(d.siteId)}`;
    }
    case "story": {
      const d = record.data as RecordDataByKind["story"];
      return `${siteName(d.siteId)} · ${d.claimIds.length} ${d.claimIds.length === 1 ? "ficha" : "fichas"}`;
    }
    case "route": {
      const d = record.data as RecordDataByKind["route"];
      return `${TRANSPORT_LABEL[d.transport]} · ${d.stopIds.length} paradas`;
    }
    default:
      return "";
  }
}

/** What each kind is, for an empty list. */
const KIND_HELP: Record<ListKind, string> = {
  site: "Los lugares son lo que el visitante encuentra en el mapa, en las rutas y en el asistente.",
  stop: "Las paradas son los puntos donde se detiene la visita guiada dentro de un lugar: un área, una sala, un mirador.",
  claim: "Las fichas son las afirmaciones, cada una con su nivel de evidencia y su fuente. El asistente solo cuenta lo que dicen.",
  story: "Los relatos cuentan un lugar a partir de sus fichas.",
  route: "Las rutas encadenan lugares en un recorrido, a pie o en coche.",
  piece: "Las piezas de museo enlazan un objeto con el lugar de donde viene. Sus fotos se muestran solo con permiso del museo.",
  service: "Los servicios son las empresas adheridas a la red: dónde comer, dormir o alquilar un coche.",
};

const STATUS_ORDER: RecordStatus[] = ["draft", "review", "published", "retired"];

export function RecordList({ kind }: { kind: ListKind }) {
  const all = useAdmin((s) => s.records);
  const live = useAdmin((s) => s.live);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RecordStatus | "all">("all");
  const [place, setPlace] = useState("all");
  const [result, setResult] = useState<ActionResult | null>(null);
  const info = KIND_INFO[kind];
  const ordered = kind === "site" || kind === "route";

  const sites = useMemo(() => all.filter((r) => r.kind === "site"), [all]);
  const siteName = (id: string) => {
    const site = sites.find((s) => s.id === id);
    return site ? recordTitle(site) : id;
  };
  const records = useMemo(
    () => all.filter((r) => r.kind === kind).sort((a, b) => a.position - b.position || a.id.localeCompare(b.id)),
    [all, kind],
  );
  const byPlace = records.filter((r) => place === "all" || (r.data as { siteId?: string }).siteId === place);
  const shown = byPlace.filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    const q = fold(query.trim());
    return !q || fold(`${recordTitle(r)} ${r.id}`).includes(q);
  });
  const filtered = shown.length !== records.length;
  const countOf = (s: RecordStatus) => byPlace.filter((r) => r.status === s).length;

  async function move(record: AnyRecord, direction: -1 | 1) {
    setResult(await adminActions.move(record, direction));
  }

  const clear = () => {
    setQuery("");
    setStatus("all");
    setPlace("all");
  };

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-heading text-ink md:text-heading-lg">
            {info.many} <span className="font-sans text-body text-ink-muted">· {records.length}</span>
          </h1>
          <p className="max-w-measure text-caption text-ink-muted">
            {KIND_HELP[kind]}
            {ordered && " El orden de la lista es el de la web; los cambios de orden se aplican al publicar."}
          </p>
        </div>
        <Link href={`${info.path}/nuevo`} className={btnPrimary}>
          <IconPlus width={20} />
          {info.newLabel}
        </Link>
      </header>

      {records.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_16rem]">
            <label className="flex flex-col gap-1.5 text-caption font-semibold text-ink">
              Buscar
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nombre o identificador" className={inputClass} />
            </label>
            {(kind === "claim" || kind === "story" || kind === "stop") && (
              <label className="flex flex-col gap-1.5 text-caption font-semibold text-ink">
                Lugar
                <select value={place} onChange={(e) => setPlace(e.target.value)} className={inputClass}>
                  <option value="all">Todos los lugares</option>
                  {sites.map((s) => (
                    <option key={s.id} value={s.id}>
                      {recordTitle(s)}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          {/* Status as visible choices with their counts: what is waiting is seen at a glance. */}
          <div role="group" aria-label="Estado" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={status === "all"} onClick={() => setStatus("all")} className="chip">
              Todos <span className="tabular-nums">{byPlace.length}</span>
            </button>
            {STATUS_ORDER.map((s) => {
              const n = countOf(s);
              if (n === 0 && s === "retired") return null;
              return (
                <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)} className="chip">
                  {STATUS_LABEL[s]} <span className="tabular-nums">{n}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* One live line: how many rows the filters leave and the result of reordering; no room taken while empty. */}
      <div aria-live="polite" className="-mt-5">
        <p className="sr-only">{filtered ? `${shown.length} de ${records.length}` : ""}</p>
        {result?.message && <p className={`pt-5 text-caption ${result.ok ? "text-ink-muted" : "font-medium text-danger"}`}>{result.message}</p>}
      </div>

      {records.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-card border border-dashed border-field-border bg-surface p-6">
          <p className="font-display text-title text-ink">Aún no hay {info.many.toLowerCase()}.</p>
          <p className="max-w-measure text-caption text-ink-muted">Crea el primero: se guarda como borrador y nada llega a la web hasta que se publica.</p>
          <Link href={`${info.path}/nuevo`} className={btnPrimary}>
            <IconPlus width={20} />
            {info.newLabel}
          </Link>
        </div>
      ) : shown.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-card border border-dashed border-field-border bg-surface p-6">
          <p className="text-body text-ink">Nada coincide con la búsqueda.</p>
          <button type="button" onClick={clear} className={btnSecondary}>
            Borrar filtros
          </button>
        </div>
      ) : (
        <ul className="relative flex flex-col divide-y divide-stone rounded-card border border-stone bg-surface">
          {shown.map((record, i) => {
            const onWeb = liveData(live?.catalog ?? null, record.kind, record.id) !== undefined;
            return (
              <li key={record.id} className="flex items-center gap-2 pr-2">
                <Link href={editPath(record)} className="flex min-h-target min-w-0 flex-1 flex-col justify-center gap-1 rounded-card px-4 py-3 hover:bg-surface-muted">
                  <span className="text-body font-semibold text-ink">{recordTitle(record)}</span>
                  <span className="text-caption text-ink-muted">{detail(record, siteName)}</span>
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-2xs text-ink-muted">
                    <StatusBadge status={record.status} retire={record.retire} live={onWeb} />
                    <span>{formatDate(record.updatedAt)}</span>
                  </span>
                </Link>
                {ordered && !filtered && (
                  <span className="flex shrink-0 flex-col">
                    <button
                      type="button"
                      disabled={i === 0}
                      onClick={() => void move(record, -1)}
                      aria-label={`Subir ${recordTitle(record)}`}
                      className="grid size-12 place-items-center rounded-full text-ink-muted hover:bg-surface-muted hover:text-ink disabled:opacity-30"
                    >
                      <IconChevronDown width={20} className="rotate-180" />
                    </button>
                    <button
                      type="button"
                      disabled={i === shown.length - 1}
                      onClick={() => void move(record, 1)}
                      aria-label={`Bajar ${recordTitle(record)}`}
                      className="grid size-12 place-items-center rounded-full text-ink-muted hover:bg-surface-muted hover:text-ink disabled:opacity-30"
                    >
                      <IconChevronDown width={20} />
                    </button>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
