"use client";
/**
 * Form pieces for the admin: every control has a visible label, 48px targets, and its error tied to
 * it (aria-invalid + aria-describedby). Errors come from parseRecordData paths ("image.alt").
 * Sizes, colours and radii are the app's tokens and shared classes (globals.css: btn, field, notice).
 */
import Link from "next/link";
import { createContext, useContext, useId, useState, type ReactNode } from "react";
import type { RecordStatus } from "@/domain/editorial/records";
import type { CatalogIssue } from "@/domain/editorial/validate";
import { IconChevronDown, IconInfo } from "@/components/shell/icons";
import { IconUpload } from "./icons";
import { STATUS_LABEL } from "./model";

export const inputClass = "field focus:border-ink aria-[invalid=true]:border-danger";
export const btnPrimary = "btn btn-primary";
export const btnSecondary = "btn btn-secondary";
export const btnDanger = "btn btn-danger";

/* ---------- Errors ---------- */

const ErrorsContext = createContext<ReadonlyMap<string, string>>(new Map());

export function ErrorsProvider({ errors, children }: { errors: ReadonlyMap<string, string>; children: ReactNode }) {
  return <ErrorsContext.Provider value={errors}>{children}</ErrorsContext.Provider>;
}

/** The error for a field, or for anything inside it ("hours" catches "hours.weekly.2.0.open"). */
function useFieldError(path: string | undefined): string | undefined {
  const errors = useContext(ErrorsContext);
  if (!path) return undefined;
  const exact = errors.get(path);
  if (exact) return exact;
  for (const [p, message] of errors) if (p.startsWith(`${path}.`)) return message;
  return undefined;
}

interface ControlProps {
  id: string;
  "aria-invalid": boolean | undefined;
  "aria-describedby": string | undefined;
}

export function Field({
  label,
  hint,
  path,
  children,
}: {
  label: string;
  hint?: ReactNode;
  path?: string;
  children: (control: ControlProps) => ReactNode;
}) {
  const id = useId();
  const error = useFieldError(path);
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-caption font-semibold text-ink">
        {label}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-caption font-medium text-danger">
          <IconInfo width={16} height={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
      {hint && (
        <p id={`${id}-hint`} className="text-caption text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
  path,
  hint,
  optional = false,
  multiline = false,
  rows = 4,
  type = "text",
  placeholder,
  readOnly = false,
}: {
  label: string;
  value: string | undefined;
  /** Optional fields report an emptied value as undefined. */
  onChange: (value: string | undefined) => void;
  path?: string;
  hint?: ReactNode;
  optional?: boolean;
  multiline?: boolean;
  rows?: number;
  type?: "text" | "url" | "tel" | "date";
  placeholder?: string;
  readOnly?: boolean;
}) {
  const set = (v: string) => onChange(optional && v.trim() === "" ? undefined : v);
  return (
    <Field label={optional ? `${label} (opcional)` : label} hint={hint} path={path}>
      {(control) =>
        multiline ? (
          <textarea
            {...control}
            rows={rows}
            value={value ?? ""}
            onChange={(e) => set(e.target.value)}
            placeholder={placeholder}
            readOnly={readOnly}
            className={`${inputClass} py-3 leading-relaxed`}
          />
        ) : (
          <input
            {...control}
            type={type}
            value={value ?? ""}
            onChange={(e) => set(e.target.value)}
            placeholder={placeholder}
            readOnly={readOnly}
            className={`${inputClass} ${readOnly ? "bg-surface-muted text-ink-muted" : ""}`}
          />
        )
      }
    </Field>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  path,
  hint,
  step = "1",
}: {
  label: string;
  value: number | undefined;
  onChange: (value: number) => void;
  path?: string;
  hint?: ReactNode;
  step?: string;
}) {
  // Keep what is typed ("39.", "-4.0") until it is a number.
  const [text, setText] = useState(value === undefined || Number.isNaN(value) ? "" : String(value));
  return (
    <Field label={label} hint={hint} path={path}>
      {(control) => (
        <input
          {...control}
          type="number"
          inputMode="decimal"
          step={step}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            onChange(e.target.value.trim() === "" ? Number.NaN : Number(e.target.value));
          }}
          className={inputClass}
        />
      )}
    </Field>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  path,
  hint,
}: {
  label: string;
  value: T | "";
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  path?: string;
  hint?: ReactNode;
}) {
  return (
    <Field label={label} hint={hint} path={path}>
      {(control) => (
        <select {...control} value={value} onChange={(e) => onChange(e.target.value as T)} className={inputClass}>
          {value === "" && <option value="">Elige una opción</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function CheckField({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (v: boolean) => void; hint?: ReactNode }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-0.5">
      <label className="flex min-h-target cursor-pointer items-center gap-3 text-body text-ink">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="size-5 shrink-0 accent-primary"
        />
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="pl-8 text-caption text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

/** A list of short texts, one per line (prompts, aliases, keywords). */
export function LinesField({
  label,
  value,
  onChange,
  path,
  hint,
  optional = false,
  rows = 4,
}: {
  label: string;
  value: string[] | undefined;
  onChange: (value: string[] | undefined) => void;
  path?: string;
  hint?: ReactNode;
  optional?: boolean;
  rows?: number;
}) {
  // Keep the raw text so empty lines can be typed; the value is the non-empty lines.
  const [text, setText] = useState((value ?? []).join("\n"));
  return (
    <Field label={optional ? `${label} (opcional)` : label} hint={hint ?? "Uno por línea."} path={path}>
      {(control) => (
        <textarea
          {...control}
          rows={rows}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const lines = e.target.value
              .split("\n")
              .map((l) => l.trim())
              .filter(Boolean);
            onChange(optional && lines.length === 0 ? undefined : lines);
          }}
          className={`${inputClass} py-3 leading-relaxed`}
        />
      )}
    </Field>
  );
}

/**
 * Choose a file with a button in Spanish (the browser's own control reads "Choose File" or
 * "Seleccionar archivo" depending on the system). The input stays a real file input, keyboard
 * operable, with the button as its label.
 */
export function FileButton({
  label,
  accept,
  disabled = false,
  hint,
  onFile,
}: {
  label: string;
  accept: string;
  disabled?: boolean;
  hint?: ReactNode;
  onFile: (file: File) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className={`${btnSecondary} relative cursor-pointer self-start has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
          disabled ? "pointer-events-none opacity-50" : ""
        }`}
      >
        <IconUpload width={20} />
        {label}
        <input
          type="file"
          accept={accept}
          disabled={disabled}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onFile(file);
            e.target.value = "";
          }}
          className="sr-only"
        />
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-caption text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

/** How many of these field paths (and anything inside them) have an error. */
function useErrorCount(paths: readonly string[] | undefined): number {
  const errors = useContext(ErrorsContext);
  if (!paths) return 0;
  return [...errors.keys()].filter((p) => paths.some((q) => p === q || p.startsWith(`${q}.`))).length;
}

/**
 * A block of the form. It folds, so a long form shows its parts at a glance: the title, a short
 * state (`summary`: "3 imágenes", "Sin locución") and how many of its fields need fixing. A part
 * with errors (`paths` says which fields it holds) opens by itself and cannot be folded until they
 * are fixed. `foldable={false}` for blocks that are not part of a form.
 */
export function Section({
  title,
  description,
  children,
  summary,
  paths,
  defaultOpen = true,
  foldable = true,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  summary?: ReactNode;
  paths?: readonly string[];
  defaultOpen?: boolean;
  foldable?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  const errorCount = useErrorCount(paths);
  const heading = (
    <h2 id={id} className="font-display text-title text-ink">
      {title}
    </h2>
  );
  const state =
    errorCount > 0 ? (
      <span className="flex items-center gap-1.5 text-caption font-semibold text-danger">
        <IconInfo width={16} height={16} className="shrink-0" />
        {errorCount === 1 ? "1 campo por revisar" : `${errorCount} campos por revisar`}
      </span>
    ) : summary ? (
      <span className="text-caption text-ink-muted">{summary}</span>
    ) : null;

  if (!foldable) {
    return (
      <section aria-labelledby={id} className="flex flex-col gap-4 rounded-card border border-stone bg-surface p-4 md:p-6">
        <div className="flex flex-col gap-1">
          {heading}
          {description && <p className="text-caption text-ink-muted">{description}</p>}
        </div>
        {children}
      </section>
    );
  }

  return (
    <details
      open={open || errorCount > 0}
      onToggle={(e) => {
        const el = e.currentTarget;
        // A part with errors stays open until they are fixed.
        if (!el.open && errorCount > 0) {
          el.open = true;
          return;
        }
        setOpen(el.open);
      }}
      className="group rounded-card border border-stone bg-surface"
    >
      <summary className="flex min-h-target cursor-pointer list-none items-center gap-3 rounded-card px-4 py-3 hover:bg-surface-muted md:px-6 [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          {heading}
          {state}
        </span>
        <IconChevronDown width={22} className="shrink-0 text-ink-muted transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="flex flex-col gap-4 border-t border-stone px-4 pb-5 pt-4 md:px-6 md:pb-6">
        {description && <p className="max-w-measure text-caption text-ink-muted">{description}</p>}
        {children}
      </div>
    </details>
  );
}

/* ---------- Status ---------- */

const STATUS_GLYPH: Record<RecordStatus, string> = { draft: "○", review: "◐", published: "●", retired: "×" };

/** Workflow status as text with a distinct glyph, never colour alone. */
export function StatusBadge({ status, retire = false, live = false }: { status: RecordStatus; retire?: boolean; live?: boolean }) {
  const tone =
    status === "review"
      ? "border-warn/40 bg-warn-soft text-warn"
      : status === "published"
        ? "border-ok/40 bg-ok-soft text-ok"
        : "border-field-border bg-surface text-ink-muted";
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
      <span className={`inline-flex items-center gap-1 rounded-control border px-2.5 py-0.5 text-2xs font-semibold ${tone}`}>
        <span aria-hidden="true">{STATUS_GLYPH[status]}</span>
        {retire && status === "review" ? "Retirada en revisión" : STATUS_LABEL[status]}
      </span>
      {live && status !== "published" && <span className="text-2xs text-ink-muted">· la web muestra otra versión</span>}
    </span>
  );
}

const STEPS: { status: Exclude<RecordStatus, "retired">; label: string }[] = [
  { status: "draft", label: STATUS_LABEL.draft },
  { status: "review", label: STATUS_LABEL.review },
  { status: "published", label: STATUS_LABEL.published },
];

/** What the current step means and what comes next, in plain words. */
function stepHelp(status: RecordStatus | null, retire: boolean, onWeb: boolean): string {
  switch (status) {
    case null:
      return "Aún no está guardado. Guárdalo como borrador o envíalo directamente a revisión.";
    case "draft":
      return onWeb
        ? "Estás preparando un cambio: la web sigue mostrando la versión publicada. Envíalo a revisión cuando esté listo."
        : "Solo lo ve el equipo. Envíalo a revisión cuando esté listo.";
    case "review":
      return retire
        ? "Se ha pedido retirarlo de la web. Quien valida lo decide al publicar."
        : "Quien valida lo verá en «Publicar». Si lo cambias, vuelve a borrador.";
    case "published":
      return "La web muestra exactamente esta versión. Si lo cambias, pasa a borrador y la web no cambia hasta que se publique.";
    default:
      return "Retirado: no está en la web.";
  }
}

/**
 * The review circuit with this record's place in it: Borrador → En revisión → Publicado, the current
 * step marked by weight, a filled mark and aria-current (not by colour), and what happens next.
 */
export function StatusSteps({ status, retire = false, onWeb = false }: { status: RecordStatus | null; retire?: boolean; onWeb?: boolean }) {
  const current = status === "retired" ? -1 : STEPS.findIndex((s) => s.status === status);
  return (
    <div className="flex flex-col gap-2">
      {status === "retired" ? (
        <StatusBadge status="retired" />
      ) : (
        <ol aria-label="Estado en el circuito de publicación" className="grid grid-cols-3 gap-1.5 text-caption">
          {STEPS.map((step, i) => {
            const here = i === current;
            const done = current > i;
            return (
              <li key={step.status} aria-current={here ? "step" : undefined} className="flex min-w-0 flex-col gap-1.5">
                <span aria-hidden="true" className={`h-1.5 rounded-full ${here || done ? "bg-primary" : "bg-stone"}`} />
                <span className={`flex items-start gap-1 ${here ? "font-semibold text-ink" : done ? "text-ink" : "text-ink-muted"}`}>
                  <span aria-hidden="true">{here ? STATUS_GLYPH[step.status] : done ? "✓" : "○"}</span>
                  <span className="min-w-0">
                    {here && retire && step.status === "review" ? "Retirada en revisión" : step.label}
                    {here && <span className="sr-only"> (estado actual)</span>}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      )}
      <p className="text-caption text-ink-muted">{stepHelp(status, retire, onWeb)}</p>
    </div>
  );
}

/* ---------- Feedback ---------- */

export function ResultMessage({ result }: { result: { ok: boolean; message?: string } | null }) {
  return (
    <p aria-live="polite" className={`min-h-5 text-caption ${result && !result.ok ? "font-medium text-danger" : "text-ink-muted"}`}>
      {result?.message ?? ""}
    </p>
  );
}

function IssueItem({ issue, link }: { issue: CatalogIssue; link: { href: string; label: string } | null }) {
  const error = issue.severity === "error";
  return (
    <li className={`flex flex-col gap-0.5 rounded-card px-3 py-2 text-caption text-ink ${error ? "border border-danger/50" : "bg-warn-soft"}`}>
      <span className={`font-semibold ${error ? "text-danger" : "text-warn"}`}>
        <span aria-hidden="true">{error ? "✕ " : "! "}</span>
        {error ? "Impide publicar" : "Aviso"}
        {link ? (
          <>
            {" · "}
            <Link href={link.href} className="underline underline-offset-2">
              {link.label}
            </Link>
          </>
        ) : null}
      </span>
      <span>{issue.message}</span>
    </li>
  );
}

/**
 * Errors (they block publishing) first and always visible; warnings after, folded behind their
 * count when there are more than three. Each with a link to the record to fix when there is one.
 */
export function IssueList({ issues, linkFor }: { issues: readonly CatalogIssue[]; linkFor?: (issue: CatalogIssue) => { href: string; label: string } | null }) {
  if (issues.length === 0) return null;
  const errors = issues.filter((i) => i.severity === "error");
  const warnings = issues.filter((i) => i.severity !== "error");
  const list = (items: readonly CatalogIssue[]) => (
    <ul className="flex flex-col gap-2">
      {items.map((issue, i) => (
        <IssueItem key={`${issue.kind}:${issue.id}:${i}`} issue={issue} link={linkFor?.(issue) ?? null} />
      ))}
    </ul>
  );
  return (
    <div className="flex flex-col gap-3">
      {errors.length > 0 && list(errors)}
      {warnings.length > 0 &&
        (warnings.length > 3 ? (
          <details className="group flex flex-col gap-2">
            <summary className="flex min-h-target cursor-pointer list-none items-center gap-2 rounded-card px-1 text-caption font-semibold text-ink hover:bg-surface-muted [&::-webkit-details-marker]:hidden">
              <IconChevronDown width={18} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
              {warnings.length} avisos (no impiden publicar)
            </summary>
            {list(warnings)}
          </details>
        ) : (
          list(warnings)
        ))}
    </div>
  );
}
