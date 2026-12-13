import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ClaimBody } from "@/components/shared/Claim";
import { I18nProvider } from "@/components/shell/I18nProvider";
import es from "@/i18n/messages/es";
import { demoCatalog, getPublishedClaim, setCatalog } from "@/data/content";
import { ClaimSchema } from "@/domain/editorial/schema";
import type { AssistantRequest, Catalog, TripContext } from "@/domain/types";
import { answerLocally, answerQuestion, phraseClaim, validateAnswer } from "./index";
import { pendingValidationOn } from "@/lib/pending-validation";
import { PENDING_NOTE, statesValidation } from "./validate";

/** NEXT_PUBLIC_SHOW_PENDING_VALIDATION is inlined at build time: the tests switch the module's value. */
const seal = vi.hoisted(() => ({ shown: false }));
vi.mock("@/lib/pending-validation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/pending-validation")>()),
  get SHOW_PENDING_VALIDATION() {
    return seal.shown;
  },
}));

/**
 * Product rule 2: a published claim the scientific adviser has not validated yet carries
 * `validation: "pending"` and is never told as validated by the assistant, local or model-made.
 * While NEXT_PUBLIC_SHOW_PENDING_VALIDATION is on it shows «Pendiente de validación» wherever it
 * appears; off (the default since 11/12/2026, at the PO's request) no seal shows and the
 * assistant does not talk about one.
 */
const PENDING_ID = "claim-guarrazar-hallazgo";
const QUESTION = "¿Cuándo se descubrió el tesoro de Guarrazar?";

const CONTEXT: TripContext = {
  area: "Toledo y Guadamur",
  date: null,
  startTime: "10:00",
  endTime: "18:00",
  profile: "general",
  transport: "walk",
  stepFreeRequired: false,
};

function req(message: string): AssistantRequest {
  return { message, history: [], context: CONTEXT, selectedSiteId: null, tripSiteIds: [] };
}

function withPending(): Catalog {
  const demo = demoCatalog();
  return { ...demo, claims: demo.claims.map((c) => (c.id === PENDING_ID ? { ...c, validation: "pending" as const } : c)) };
}

/** Stub fetch with one DeepSeek reply. */
function reply(output: object) {
  const fetchMock = vi.fn(async () => Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify(output) } }] }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => setCatalog(withPending(), null));
afterEach(() => {
  seal.shown = false;
  setCatalog(demoCatalog(), null);
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function renderClaim(claim: Parameters<typeof ClaimBody>[0]["claim"]): string {
  return renderToStaticMarkup(createElement(I18nProvider, { locale: "es", messages: es }, createElement(ClaimBody, { claim })));
}

describe("NEXT_PUBLIC_SHOW_PENDING_VALIDATION", () => {
  it("apagada salvo que diga 1, true, on, yes o sí", () => {
    for (const raw of [undefined, "", "0", "false", "off", "no", "quizá"]) expect(pendingValidationOn(raw)).toBe(false);
    for (const raw of ["1", "true", "ON", " yes ", "sí", "si"]) expect(pendingValidationOn(raw)).toBe(true);
  });
});

describe("afirmaciones pendientes de validación, con el sello oculto (por defecto)", () => {
  it("el esquema del gestor conserva la marca", () => {
    const claim = getPublishedClaim(PENDING_ID)!;
    expect(ClaimSchema.parse(claim).validation).toBe("pending");
  });

  it("la ficha, la visita guiada y las fuentes del asistente no muestran el sello, pero sí el nivel", () => {
    const pending = renderClaim(getPublishedClaim(PENDING_ID)!);
    expect(pending).not.toContain("Pendiente de validación");
    expect(pending).toContain("Documentado");
  });

  it("el asistente local no habla de validación", () => {
    expect(phraseClaim(getPublishedClaim(PENDING_ID)!)).toBe("Está documentado que el Tesoro de Guarrazar se descubrió en 1858 en Guadamur.");
    const a = answerLocally(req(QUESTION));
    expect(a.citations.map((c) => c.claimId)).toContain(PENDING_ID);
    expect(a.text).not.toMatch(/validaci/i);
  });

  it("no se añade la nota que remite a un sello que no se ve", () => {
    const a = validateAnswer({
      intent: "heritage",
      provider: "deepseek",
      text: "El tesoro apareció en 1858. [[site-guarrazar]]",
      citations: [{ claimId: PENDING_ID, evidence: "D", sourceTitle: "x" }],
      placeIds: [],
      suggestedPrompts: [],
      abstained: false,
    });
    expect(a.text).toBe("El tesoro apareció en 1858. [[site-guarrazar]]");
  });

  describe("con un modelo", () => {
    beforeEach(() => {
      vi.stubEnv("ANTHROPIC_API_KEY", "");
      vi.stubEnv("DEEPSEEK_API_KEY", "test-key");
      vi.spyOn(console, "warn").mockImplementation(() => {});
    });

    it("el modelo no recibe la marca y se le pide no dar nada por validado", async () => {
      const fetchMock = reply({
        text: "Está documentado que el Tesoro de Guarrazar se descubrió en 1858 en Guadamur. [[site-guarrazar]]",
        citedClaimIds: [PENDING_ID],
        suggestedPrompts: ["uno", "dos"],
        abstained: false,
      });
      const a = await answerQuestion(req(QUESTION));
      expect(a.provider).toBe("deepseek");
      expect(a.text).not.toContain(PENDING_NOTE);
      const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
      expect(String(init.body)).not.toContain("pendienteDeValidacion");
      expect(String(init.body)).toContain("No digas que una ficha está validada");
    });

    it("sigue descartando el texto del modelo que la presenta como validada", async () => {
      reply({
        text: "Está validado por los especialistas que el Tesoro de Guarrazar se descubrió en 1858. [[site-guarrazar]]",
        citedClaimIds: [PENDING_ID],
        suggestedPrompts: ["uno", "dos"],
        abstained: false,
      });
      const a = await answerQuestion(req(QUESTION));
      expect(a.provider).toBe("local");
      expect(a.text).not.toMatch(/validad/i);
    });
  });
});

describe("afirmaciones pendientes de validación, con el sello visible", () => {
  beforeEach(() => {
    seal.shown = true;
  });

  it("la ficha, la visita guiada y las fuentes del asistente muestran la etiqueta", () => {
    const pending = renderClaim(getPublishedClaim(PENDING_ID)!);
    expect(pending).toContain("Pendiente de validación");
    const validated = renderClaim(getPublishedClaim("claim-vega-baja-palatino")!);
    expect(validated).not.toContain("Pendiente de validación");
  });

  it("el asistente local lo dice en la misma frase", () => {
    expect(phraseClaim(getPublishedClaim(PENDING_ID)!)).toBe(
      "Está documentado que el Tesoro de Guarrazar se descubrió en 1858 en Guadamur (pendiente de validación).",
    );
    const a = answerLocally(req(QUESTION));
    expect(a.citations.map((c) => c.claimId)).toContain(PENDING_ID);
    expect(a.text).toContain("(pendiente de validación)");
    expect(a.text).not.toContain(PENDING_NOTE);
  });

  it("una respuesta que cita una pendiente sin decirlo recibe la nota", () => {
    const a = validateAnswer({
      intent: "heritage",
      provider: "deepseek",
      text: "El tesoro apareció en 1858. [[site-guarrazar]]",
      citations: [{ claimId: PENDING_ID, evidence: "D", sourceTitle: "x" }],
      placeIds: [],
      suggestedPrompts: [],
      abstained: false,
    });
    expect(a.text.endsWith(PENDING_NOTE)).toBe(true);
  });

  it("detecta el texto que la da por validada", () => {
    expect(statesValidation("Está validado que el tesoro apareció en 1858.")).toBe(true);
    expect(statesValidation("Los expertos lo validaron.")).toBe(true);
    expect(statesValidation("El dato está pendiente de validación.")).toBe(false);
    expect(statesValidation("Aún no está validado.")).toBe(false);
  });

  describe("con un modelo", () => {
    beforeEach(() => {
      vi.stubEnv("ANTHROPIC_API_KEY", "");
      vi.stubEnv("DEEPSEEK_API_KEY", "test-key");
      vi.spyOn(console, "warn").mockImplementation(() => {});
    });

    it("el modelo sabe qué fichas están pendientes y su texto sin la marca recibe la nota", async () => {
      const fetchMock = reply({
        text: "Está documentado que el Tesoro de Guarrazar se descubrió en 1858 en Guadamur. [[site-guarrazar]]",
        citedClaimIds: [PENDING_ID],
        suggestedPrompts: ["uno", "dos"],
        abstained: false,
      });
      const a = await answerQuestion(req(QUESTION));
      expect(a.provider).toBe("deepseek");
      expect(a.text.endsWith(PENDING_NOTE)).toBe(true);
      const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
      expect(String(init.body)).toContain("pendienteDeValidacion");
    });

    it("descarta el texto del modelo que la presenta como validada", async () => {
      reply({
        text: "Está validado por los especialistas que el Tesoro de Guarrazar se descubrió en 1858. [[site-guarrazar]]",
        citedClaimIds: [PENDING_ID],
        suggestedPrompts: ["uno", "dos"],
        abstained: false,
      });
      const a = await answerQuestion(req(QUESTION));
      expect(a.provider).toBe("local");
      expect(a.text).toContain("(pendiente de validación)");
    });
  });
});
