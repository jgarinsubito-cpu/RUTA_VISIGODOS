import { describe, expect, it } from "vitest";
import { services } from "@/data/content";
import { shownContact } from "./services";
import type { Service } from "./types";

describe("shownContact", () => {
  it("hides every contact of a demo service, so no card links to a placeholder site", () => {
    const demos = services().filter((s) => s.demo);
    expect(demos.length).toBeGreaterThan(0);
    for (const s of demos) expect(shownContact(s)).toEqual({});
  });

  it("keeps the contact of a real service as published", () => {
    const real = { ...services()[0], demo: false, contact: { website: "https://empresa.es", phone: "925 000 000" } } as Service;
    expect(shownContact(real)).toEqual({ website: "https://empresa.es", phone: "925 000 000" });
  });
});
