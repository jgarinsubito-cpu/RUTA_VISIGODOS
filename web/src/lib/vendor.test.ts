import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** Third-party files served as they are: fixed version, known origin (docs/TERCEROS.md). */
describe("vendored files", () => {
  it("serves the official meshopt decoder of meshoptimizer 0.18.1", () => {
    const file = readFileSync(new URL("../../public/vendor/meshopt_decoder.js", import.meta.url));
    expect(createHash("sha256").update(file).digest("hex")).toBe("f7708c9ceac239221a0b356f5d6fc597ec004aca255b3f21d87b0ba87339f5f4");
  });
});
