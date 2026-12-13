import { describe, expect, it } from "vitest";
import { demoNoticeOn } from "./demo-notice";

/** «Versión demo» shows while the app is a prototype; one variable turns it off for the final version. */
describe("demoNoticeOn", () => {
  it("is on by default", () => {
    expect(demoNoticeOn(undefined)).toBe(true);
    expect(demoNoticeOn("")).toBe(true);
    expect(demoNoticeOn("1")).toBe(true);
    expect(demoNoticeOn("true")).toBe(true);
  });

  it("is off with 0, false, off or no", () => {
    for (const value of ["0", "false", "FALSE", "off", "no", " 0 "]) expect(demoNoticeOn(value)).toBe(false);
  });
});
