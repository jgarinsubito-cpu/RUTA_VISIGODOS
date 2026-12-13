import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSite } from "@/data/content";
import type { AssistantAnswer, AssistantRequest, TripContext } from "@/domain/types";
import { createTranslator } from "@/i18n/translate";
import es from "@/i18n/messages/es";
import { POST } from "@/app/api/assistant/route";
import { classifyIntent, isPlanRequest, prepare } from "./index";
import { systemPrompt } from "./model-io";
import { operationalWordingOk } from "./validate";

/**
 * No English catalog is registered yet: the server's getT gets an English fixture for "en", so the
 * test shows the request's locale reaching the local composer.
 */
const EN: Partial<Record<keyof typeof es.assistant, string>> = {
  "site.visit": "{place}: a visit of about {duration}.",
  "site.add": "If you like, you can add it to your trip: you will see the new schedule before confirming.",
  "hours.example": "Example opening hours (not verified)",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.closed": "closed",
  "hours.windowSeparator": " and ",
  "day.1": "Mon",
  "day.2": "Tue",
  "day.3": "Wed",
  "day.4": "Thu",
  "day.5": "Fri",
  "day.6": "Sat",
  "day.7": "Sun",
};

vi.mock("@/i18n/messages", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/i18n/messages")>();
  return {
    ...actual,
    getT: ((locale, namespace) =>
      locale === "en" && namespace === "assistant"
        ? createTranslator("en", { ...es.assistant, ...EN }, es.assistant)
        : actual.getT(locale, namespace)) as typeof actual.getT,
  };
});

const CONTEXT: TripContext = {
  area: "Toledo y Guadamur",
  date: null,
  startTime: "10:00",
  endTime: "18:00",
  profile: "general",
  transport: "walk",
  stepFreeRequired: false,
};

function req(message: string, extra: Partial<AssistantRequest> = {}): AssistantRequest {
  return { message, history: [], context: CONTEXT, selectedSiteId: null, tripSiteIds: [], ...extra };
}

async function ask(body: unknown): Promise<AssistantAnswer> {
  const res = await POST(new Request("http://localhost/api/assistant", { method: "POST", body: JSON.stringify(body) }));
  expect(res.status).toBe(200);
  return (await res.json()) as AssistantAnswer;
}

beforeEach(() => {
  vi.stubEnv("ANTHROPIC_API_KEY", "");
  vi.stubEnv("DEEPSEEK_API_KEY", "");
});
afterEach(() => {
  vi.unstubAllEnvs();
});

describe("multilingual routing", () => {
  it("routes English questions", () => {
    expect(classifyIntent("What are the opening hours of the museum?")).toBe("travel");
    expect(classifyIntent("Is it wheelchair accessible?")).toBe("travel");
    expect(classifyIntent("Plan a day with kids")).toBe("travel");
    expect(classifyIntent("Tell me the history of the Visigoths")).toBe("heritage");
    expect(classifyIntent("Why is the crown important and when does it open?")).toBe("mixed");
    expect(isPlanRequest("I have 3 hours, what to see?")).toBe(true);
  });

  it("routes Basque questions", () => {
    expect(classifyIntent("Zein da museoaren ordutegia?")).toBe("travel");
    expect(classifyIntent("Nola iritsi oinez?")).toBe("travel");
    expect(classifyIntent("Zer da Guarrazarko altxorra?")).toBe("heritage");
    expect(isPlanRequest("Egun erdi bat Toledon, zer ikusi?")).toBe(true);
  });

  it("routes French questions, accents or not", () => {
    expect(classifyIntent("Quels sont les horaires du musée ?")).toBe("travel");
    expect(classifyIntent("C'est loin à pied ?")).toBe("travel");
    expect(classifyIntent("Quelle est l'histoire de la couronne ?")).toBe("heritage");
    expect(classifyIntent("Pourquoi les Wisigoths ont-ils caché le trésor ?")).toBe("heritage");
    expect(isPlanRequest("J'ai deux heures, que visiter ?")).toBe(true);
  });

  it("routes the other languages", () => {
    expect(classifyIntent("A que horas abre o museu?")).toBe("travel");
    expect(classifyIntent("Quali sono gli orari di apertura?")).toBe("travel");
    expect(classifyIntent("Wann ist das Museum geöffnet?")).toBe("travel");
    expect(classifyIntent("Quin és l'horari del museu?")).toBe("travel");
    expect(classifyIntent("Cal é o horario do museo?")).toBe("travel");
    expect(classifyIntent("Erzähl mir die Geschichte der Krone")).toBe("heritage");
  });

  it("matches the union of languages and keeps Spanish routing as it was", () => {
    expect(classifyIntent("¿Opening hours de San Román?")).toBe("travel");
    // Spanish words that look like another language's travel words stay historical.
    expect(classifyIntent("¿Qué fecha tiene el concilio?")).toBe("heritage");
    expect(classifyIntent("¿Qué costumbres tenían los visigodos?")).toBe("heritage");
    expect(isPlanRequest("¿Qué hay en la planta baja del museo?")).toBe(false);
  });

  it("finds the place a foreign-language question names", () => {
    const input = prepare(req("Tell me about Guarrazar"));
    expect(input.intent).toBe("heritage");
    expect(input.retrieval.claims.length).toBeGreaterThan(0);
  });
});

describe("assistant language", () => {
  it("answers a request with locale en with English local text", async () => {
    const answer = await ask({ ...req("What are the opening hours of San Román?"), locale: "en" });
    expect(answer.provider).toBe("local");
    expect(answer.text).toContain("a visit of about");
    expect(answer.text).toContain("Example opening hours (not verified)");
    expect(answer.text).not.toContain("Horario de ejemplo");
  });

  it("answers in Spanish without a locale or with an unknown one", async () => {
    for (const locale of [undefined, "xx", 42]) {
      const answer = await ask({ ...req("¿Qué horario tiene el museo de San Román?"), locale });
      expect(answer.text).toContain("Horario de ejemplo (no verificado)");
    }
  });

  it("tells the model the visitor's language, keeping the evidence and hours rules", () => {
    expect(systemPrompt("strict")).not.toContain("Answer in");
    const basque = systemPrompt("strict", "eu");
    expect(basque).toContain("Answer in Basque (Euskara)");
    expect(basque).toContain("No traduzcas los títulos de las fuentes");
    expect(basque).toContain("<fichas_aprobadas>");
    expect(systemPrompt("open", "fr")).toContain("Modo abierto");
    expect(systemPrompt("open", "fr")).toContain("Answer in French");
  });

  it("holds model text in other languages to the unverified hours/access rule", () => {
    const sanRoman = getSite("site-san-roman")!;
    expect(operationalWordingOk("San Román opens Tuesday to Saturday from 10:00 to 14:30.", [sanRoman])).toBe(false);
    expect(operationalWordingOk("Le musée est accessible en fauteuil roulant.", [sanRoman])).toBe(false);
    expect(operationalWordingOk("Example opening hours (not verified): Tue–Fri 10:00–14:30.", [sanRoman])).toBe(true);
  });
});
