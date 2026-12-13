/**
 * Visit data of a place (hours, phone, address and the visit note), from the curated file
 * contenidos/datos-de-visita.json to the shape the app keeps (OpeningInfo, Site.phone,
 * Site.address). Used by scripts/cargar-datos-visita.ts; pure, no network.
 *
 * Rules (docs/DATOS-VISITA.md):
 * - Hours go in the weekly schedule: days written in Spanish («martes a sábado», «domingo»,
 *   «todos los días», «lunes, martes y miércoles»), windows «10:00-14:00 y 16:00-18:00». A day
 *   not written is closed. Seasons, holidays, appointments and prices go in the note.
 * - A schedule (or free access, for exteriors) is «verified» only with the date it was checked
 *   (`comprobado`). Without a schedule the hours stay «Sin verificar» and only the note says
 *   what is known: nothing is invented.
 * - Phones in readable Spanish form, «925 22 78 72».
 */
import { OpeningInfoSchema } from "@/domain/editorial/schema";
import type { OpeningInfo, TimeWindow } from "@/domain/types";
import { WEEKDAYS, type Weekday } from "@/domain/time";

export interface VisitEntry {
  /** Days → windows, in Spanish: { "martes a sábado": "10:00-14:00 y 16:00-18:00", "lunes": "cerrado" }. */
  horario?: Record<string, string>;
  /** Exterior seen from the street or the path at any hour. */
  accesoLibre?: boolean;
  /** YYYY-MM-DD: the day the schedule was checked against its source. */
  comprobado?: string;
  /** What does not fit a weekly schedule: seasons, holidays, appointments, prices. */
  nota: string;
  telefono?: string;
  direccion?: string;
  /** Where the data come from; for the report only. */
  fuente: string;
}

export interface VisitFields {
  hours: OpeningInfo;
  phone?: string;
  address?: string;
}

/** The only fields of a site this data may change. */
export const VISIT_FIELDS = ["hours", "phone", "address"] as const;

export class VisitDataError extends Error {}

const DAY_NAMES: Record<string, Weekday> = {
  lunes: 1,
  martes: 2,
  miercoles: 3,
  jueves: 4,
  viernes: 5,
  sabado: 6,
  sabados: 6,
  domingo: 7,
  domingos: 7,
};

function plain(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function dayOf(word: string, spec: string): Weekday {
  const day = DAY_NAMES[word.trim()];
  if (!day) throw new VisitDataError(`Día desconocido «${word.trim()}» en «${spec}».`);
  return day;
}

/** «martes a sábado» → [2…6]; «lunes, martes y miércoles» → [1, 2, 3]; «todos los días» → [1…7]. */
export function parseDays(spec: string): Weekday[] {
  const s = plain(spec);
  if (s === "todos los dias") return [...WEEKDAYS];
  const range = /^(\S+) a (\S+)$/.exec(s);
  if (range) {
    const [from, to] = [dayOf(range[1], spec), dayOf(range[2], spec)];
    if (from >= to) throw new VisitDataError(`El intervalo «${spec}» tiene que ir de un día a otro posterior.`);
    return WEEKDAYS.filter((d) => d >= from && d <= to);
  }
  const days = s.split(/, | y /).map((w) => dayOf(w, spec));
  if (new Set(days).size !== days.length) throw new VisitDataError(`Día repetido en «${spec}».`);
  return days;
}

function clock(value: string, spec: string): string {
  const m = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) throw new VisitDataError(`Hora no válida «${value.trim()}» en «${spec}».`);
  return `${m[1].padStart(2, "0")}:${m[2]}`;
}

/** «10:00-14:00 y 16:00-18:00» → two windows; «cerrado» → none. Windows in order, never overlapping. */
export function parseWindows(spec: string): TimeWindow[] {
  const s = plain(spec);
  if (s === "cerrado") return [];
  const windows = s.split(/ y |, /).map((part) => {
    const [open, close, extra] = part.split(/\s*[-–]\s*/);
    if (!open || !close || extra !== undefined) throw new VisitDataError(`Franja no válida «${part}» en «${spec}»: se escribe 10:00-14:00.`);
    const w = { open: clock(open, spec), close: clock(close, spec) };
    if (w.open >= w.close) throw new VisitDataError(`En «${spec}» el cierre tiene que ser posterior a la apertura.`);
    return w;
  });
  for (let i = 1; i < windows.length; i++) {
    if (windows[i].open <= windows[i - 1].close) throw new VisitDataError(`Las franjas de «${spec}» se solapan o no van en orden.`);
  }
  return windows;
}

/** A Spanish number, with or without +34, as «925 22 78 72». */
export function formatSpanishPhone(raw: string): string {
  const digits = raw.replace(/[\s.-]/g, "").replace(/^(\+34|0034)/, "");
  if (!/^[6-9]\d{8}$/.test(digits)) throw new VisitDataError(`Teléfono no válido «${raw}»: hace falta un número español de 9 cifras.`);
  return `${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
}

export function normalizeVisit(entry: VisitEntry): VisitFields {
  const note = entry.nota?.trim();
  if (!note) throw new VisitDataError("Falta la nota de visita.");
  if (note.length > 400) throw new VisitDataError(`La nota tiene ${note.length} caracteres; el máximo es 400.`);
  if (entry.horario && entry.accesoLibre) throw new VisitDataError("Un lugar tiene horario o acceso libre, no las dos cosas.");
  const scheduled = entry.horario !== undefined || entry.accesoLibre === true;
  if (scheduled && !/^\d{4}-\d{2}-\d{2}$/.test(entry.comprobado ?? "")) {
    throw new VisitDataError("Un horario o un acceso libre necesita la fecha en que se comprobó («comprobado», AAAA-MM-DD).");
  }
  if (!scheduled && entry.comprobado) throw new VisitDataError("«comprobado» sin horario: sin horario, el lugar queda «Sin verificar».");

  let hours: OpeningInfo;
  if (entry.accesoLibre) {
    hours = { status: "verified", verifiedAt: entry.comprobado, alwaysOpen: true, note };
  } else if (entry.horario) {
    const weekly: NonNullable<OpeningInfo["weekly"]> = {};
    const seen = new Set<Weekday>();
    for (const [days, windows] of Object.entries(entry.horario)) {
      const parsed = parseWindows(windows);
      for (const day of parseDays(days)) {
        if (seen.has(day)) throw new VisitDataError(`El día ${day} aparece dos veces en el horario.`);
        seen.add(day);
        if (parsed.length > 0) weekly[day] = parsed;
      }
    }
    if (Object.keys(weekly).length === 0) throw new VisitDataError("Un horario que cierra todos los días no es un horario: déjalo sin horario y explícalo en la nota.");
    hours = { status: "verified", verifiedAt: entry.comprobado, weekly, note };
  } else {
    hours = { status: "unknown", note };
  }
  const checked = OpeningInfoSchema.safeParse(hours);
  if (!checked.success) throw new VisitDataError(`El horario no cumple las reglas del gestor: ${checked.error.issues[0]?.message}`);

  const address = entry.direccion?.trim();
  if (address && address.length > 200) throw new VisitDataError("La dirección pasa de 200 caracteres.");
  return {
    hours,
    ...(entry.telefono ? { phone: formatSpanishPhone(entry.telefono) } : {}),
    ...(address ? { address } : {}),
  };
}

/**
 * The site's data with the visit fields replaced. A field the entry does not bring (a phone, an
 * address) keeps its current value: the data only ever adds or corrects, never deletes.
 */
export function withVisit<T extends Record<string, unknown>>(site: T, fields: VisitFields): T {
  return { ...site, ...fields };
}

/** JSON with object keys sorted: the store (jsonb) reorders keys, so order must not count as a change. */
function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, v: unknown) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
      : v,
  );
}

/** Same JSON value, whatever the order of object keys. */
export function sameJson(a: unknown, b: unknown): boolean {
  return canonical(a) === canonical(b);
}

/** Top-level keys whose value differs between two versions of a site, other than the visit fields. */
export function changedOutsideVisit(before: Record<string, unknown>, after: Record<string, unknown>): string[] {
  const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
  return [...keys]
    .filter((k) => !(VISIT_FIELDS as readonly string[]).includes(k))
    .filter((k) => !sameJson(before[k], after[k]))
    .sort();
}
