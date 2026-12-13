import { describe, expect, it } from "vitest";
import { demoNoticeOn } from "./demo-notice";

/** «Versión demo» is off since 13/12/2026 (PO's request); one variable turns it back on. */
describe("demoNoticeOn", () => {
  it("is off by default", () => {
    expect(demoNoticeOn(undefined)).toBe(false);
    expect(demoNoticeOn("")).toBe(false);
    for (const value of ["0", "false", "off", "no"]) expect(demoNoticeOn(value)).toBe(false);
  });

  it("is on with 1, true, on, yes or sí", () => {
    for (const value of ["1", "true", "TRUE", "on", "yes", "sí", " 1 "]) expect(demoNoticeOn(value)).toBe(true);
  });
});
