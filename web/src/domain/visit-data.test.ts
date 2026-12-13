import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { weeklyRows } from "@/lib/hours";
import {
  changedOutsideVisit,
  sameJson,
  formatSpanishPhone,
  normalizeVisit,
  parseDays,
  parseWindows,
  VisitDataError,
  withVisit,
  type VisitEntry,
} from "./visit-data";

/** The curated file the loading script reads (contenidos/datos-de-visita.json). */
const DATA = JSON.parse(readFileSync(join(__dirname, "../../../contenidos/datos-de-visita.json"), "utf8")) as Record<string, VisitEntry | string>;
const entry = (slug: string) => DATA[slug] as VisitEntry;

describe("normalización de los datos de visita", () => {
  it("El Salvador: lunes a sábado igual y el domingo distinto", () => {
    const { hours } = normalizeVisit(entry("el-salvador"));
    expect(hours.status).toBe("verified");
    expect(hours.verifiedAt).toBe("2026-12-11");
    for (const d of [1, 2, 3, 4, 5, 6] as const) expect(hours.weekly?.[d]).toEqual([{ open: "10:00", close: "17:45" }]);
    expect(hours.weekly?.[7]).toEqual([{ open: "11:30", close: "17:45" }]);
    expect(weeklyRows(hours)).toEqual([
      { days: "Lun–Sáb", text: "10:00–17:45" },
      { days: "Dom", text: "11:30–17:45" },
    ]);
    // Seasons and holidays go in the note, not in the weekly schedule.
    expect(hours.note).toMatch(/^Horario de invierno/);
    expect(hours.note).toContain("desde el 1 de marzo cierra a las 18:45");
  });

  it("Concilios: lunes cerrado, dos franjas de martes a sábado y el domingo por la mañana", () => {
    const { hours, phone, address } = normalizeVisit(entry("museo-de-los-concilios-y-de-la-cultura-visigoda"));
    expect(hours.weekly?.[1]).toBeUndefined();
    for (const d of [2, 3, 4, 5, 6] as const) {
      expect(hours.weekly?.[d]).toEqual([
        { open: "10:00", close: "14:00" },
        { open: "16:00", close: "18:00" },
      ]);
    }
    expect(hours.weekly?.[7]).toEqual([{ open: "09:00", close: "15:00" }]);
    expect(weeklyRows(hours)[0]).toEqual({ days: "Lun", text: "Cerrado" });
    expect(phone).toBe("925 22 78 72");
    expect(address).toBe("Calle de San Román, s/n, 45002 Toledo");
    expect(hours.note).not.toMatch(/lunes/);
  });

  it("Cuevas de Hércules: martes a sábado por la mañana, domingo y lunes cerrados", () => {
    const { hours, phone } = normalizeVisit(entry("cuevas-de-hercules"));
    expect(Object.keys(hours.weekly ?? {}).map(Number)).toEqual([2, 3, 4, 5, 6]);
    expect(hours.weekly?.[2]).toEqual([{ open: "10:00", close: "14:00" }]);
    expect(weeklyRows(hours).map((r) => `${r.days} ${r.text}`)).toEqual(["Lun Cerrado", "Mar–Sáb 10:00–14:00", "Dom Cerrado"]);
    expect(phone).toBe("925 28 42 89");
  });

  it("Guarrazar: sin horario, «Sin verificar», con teléfono y correo de reserva en la nota", () => {
    const { hours, phone } = normalizeVisit(entry("yacimiento-de-guarrazar"));
    expect(hours).toEqual({ status: "unknown", note: entry("yacimiento-de-guarrazar").nota });
    expect(hours.weekly).toBeUndefined();
    expect(hours.note).toContain("635 90 01 23");
    expect(hours.note).toContain("reservas@guarrazar.com");
    expect(phone).toBe("635 90 01 23");
  });

  it("los exteriores quedan como acceso libre verificado", () => {
    for (const slug of ["calle-santa-justa", "portada-de-san-clemente", "el-coto-minero-de-guadamur"]) {
      const { hours } = normalizeVisit(entry(slug));
      expect(hours).toMatchObject({ status: "verified", alwaysOpen: true, verifiedAt: "2026-12-11" });
      expect(hours.weekly).toBeUndefined();
    }
  });

  it("no carga los datos no oficiales del documento", () => {
    expect(normalizeVisit(entry("centro-de-interpretacion-de-guarrazar")).hours.status).toBe("unknown");
    const munecas = normalizeVisit(entry("casa-de-munecas-salyperla")).hours;
    expect(munecas.status).toBe("unknown");
    expect(munecas.note).not.toMatch(/blog|jueves/);
    expect(DATA["san-bartolome"]).toBeUndefined();
    expect(DATA["castillo-de-polan"]).toBeUndefined();
  });

  it("todas las entradas del archivo se normalizan sin errores y con teléfonos legibles", () => {
    const slugs = Object.keys(DATA).filter((k) => !k.startsWith("_"));
    expect(slugs).toHaveLength(13);
    for (const slug of slugs) {
      const fields = normalizeVisit(entry(slug));
      if (fields.phone) expect(fields.phone).toMatch(/^\d{3} \d{2} \d{2} \d{2}$/);
    }
  });
});

describe("piezas del normalizador", () => {
  it("lee días en castellano, con y sin tilde", () => {
    expect(parseDays("martes a sábado")).toEqual([2, 3, 4, 5, 6]);
    expect(parseDays("Lunes, martes y miércoles")).toEqual([1, 2, 3]);
    expect(parseDays("todos los días")).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(parseDays("domingos")).toEqual([7]);
    expect(() => parseDays("festivos")).toThrow(VisitDataError);
    expect(() => parseDays("sábado a lunes")).toThrow(VisitDataError);
  });

  it("lee franjas y rechaza las que se solapan", () => {
    expect(parseWindows("9:00-15:00")).toEqual([{ open: "09:00", close: "15:00" }]);
    expect(parseWindows("10:00 – 14:00 y 16:00-18:00")).toHaveLength(2);
    expect(parseWindows("cerrado")).toEqual([]);
    expect(() => parseWindows("10:00-14:00 y 13:00-18:00")).toThrow(VisitDataError);
    expect(() => parseWindows("18:00-10:00")).toThrow(VisitDataError);
    expect(() => parseWindows("por la mañana")).toThrow(VisitDataError);
  });

  it("escribe los teléfonos como 925 22 78 72", () => {
    expect(formatSpanishPhone("+34 925 22 78 72")).toBe("925 22 78 72");
    expect(formatSpanishPhone("925227872")).toBe("925 22 78 72");
    expect(formatSpanishPhone("635 900 123")).toBe("635 90 01 23");
    expect(() => formatSpanishPhone("12345")).toThrow(VisitDataError);
  });

  it("nunca da un horario por verificado sin fecha ni inventa uno", () => {
    const base = { nota: "Nota.", fuente: "x" };
    expect(() => normalizeVisit({ ...base, horario: { lunes: "10:00-14:00" } })).toThrow(/comprobó/);
    expect(() => normalizeVisit({ ...base, accesoLibre: true })).toThrow(/comprobó/);
    expect(() => normalizeVisit({ ...base, comprobado: "2026-12-11" })).toThrow(/Sin verificar/);
    expect(() => normalizeVisit({ ...base, comprobado: "2026-12-11", horario: { lunes: "cerrado" } })).toThrow(VisitDataError);
    expect(() => normalizeVisit({ ...base, comprobado: "2026-12-11", horario: { "lunes a viernes": "10:00-14:00", viernes: "16:00-18:00" } })).toThrow(/dos veces/);
    expect(() => normalizeVisit({ nota: "x".repeat(401), fuente: "x" })).toThrow(/400/);
  });
});

describe("solo cambian horario, teléfono y dirección", () => {
  const site = { id: "site-x", name: "X", phone: "+34 900 00 00 00", officialUrl: "https://x.es", hours: { status: "unknown" }, access: { status: "unknown" } };

  it("sustituye los campos de visita y conserva lo que la entrada no trae", () => {
    const after = withVisit(site, normalizeVisit({ nota: "Con cita previa.", fuente: "x" }));
    expect(after.hours).toEqual({ status: "unknown", note: "Con cita previa." });
    expect(after.phone).toBe("+34 900 00 00 00");
    expect(after.officialUrl).toBe("https://x.es");
    expect(changedOutsideVisit(site, after)).toEqual([]);
  });

  it("el orden de las claves no cuenta como cambio (el almacén lo reordena)", () => {
    expect(sameJson({ status: "verified", note: "x", weekly: { 2: [] } }, { note: "x", weekly: { 2: [] }, status: "verified" })).toBe(true);
    expect(sameJson({ a: [1, 2] }, { a: [2, 1] })).toBe(false);
    expect(changedOutsideVisit({ ...site, access: { note: "n", status: "unknown" } }, { ...site, access: { status: "unknown", note: "n" } })).toEqual([]);
  });

  it("detecta cualquier otro campo cambiado", () => {
    expect(changedOutsideVisit(site, { ...site, name: "Y", address: "Calle" })).toEqual(["name"]);
    expect(changedOutsideVisit(site, { ...site, officialUrl: undefined })).toEqual(["officialUrl"]);
  });
});
