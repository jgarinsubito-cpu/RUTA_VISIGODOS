import { describe, expect, it } from "vitest";
import { speechPieces } from "./useSpeech";

describe("speechPieces", () => {
  it("keeps a short text whole", () => {
    expect(speechPieces("Mira la puerta. Es visigoda.")).toEqual(["Mira la puerta. Es visigoda."]);
  });

  it("cuts long texts at sentence ends, never over the limit, losing no words", () => {
    const text = Array.from({ length: 12 }, (_, i) => `Frase número ${i} sobre la corona votiva de Recesvinto.`).join(" ");
    const pieces = speechPieces(text, 120);
    expect(pieces.length).toBeGreaterThan(1);
    for (const piece of pieces) expect(piece.length).toBeLessThanOrEqual(120);
    expect(pieces.join(" ")).toBe(text);
  });

  it("cuts a sentence longer than the limit at spaces", () => {
    const sentence = `${"palabra ".repeat(60).trim()}.`;
    const pieces = speechPieces(sentence, 50);
    for (const piece of pieces) expect(piece.length).toBeLessThanOrEqual(50);
    expect(pieces.join(" ")).toBe(sentence);
  });

  it("gives nothing for empty text", () => {
    expect(speechPieces("   ")).toEqual([]);
  });
});
