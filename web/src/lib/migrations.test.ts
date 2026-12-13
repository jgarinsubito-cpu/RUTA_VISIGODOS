import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { mediaTarget } from "./media-store";

const dir = new URL("../../supabase/", import.meta.url);
const read = (file: string) => readFileSync(new URL(file, dir), "utf8");
const migrations = readdirSync(new URL("migrations/", dir))
  .filter((f) => f.endsWith(".sql"))
  .sort();

describe("database migrations", () => {
  it("bundles every migration, in order, in instalar-todo.sql", () => {
    const sep = `-- ${"=".repeat(70)}`;
    const bundle = read("instalar-todo.sql");
    const head = bundle.split(`\n\n${sep}`)[0];
    expect(bundle).toBe(head + migrations.map((f) => `\n\n${sep}\n-- ${f}\n${sep}\n\n${read(`migrations/${f}`)}`).join(""));
  });

  it("lets the videos bucket take every kind of file the importer uploads there", () => {
    // The newest migration that sets the bucket's file types is the one in force.
    const setting = migrations.map((f) => read(`migrations/${f}`)).filter((sql) => sql.includes("'stop-videos'") && sql.includes("allowed_mime_types"));
    const last = setting[setting.length - 1];
    const allowed = [...(last.match(/array\[([^\]]*)\]/)?.[1] ?? "").matchAll(/'([^']+)'/g)].map((m) => m[1]);
    for (const src of ["/media/video/a.mp4", "/media/video/a.jpg", "/media/video/a.vtt", "/media/360/a-4k.mp4", "/media/360/a.jpg"]) {
      const target = mediaTarget(src);
      expect(target?.bucket).toBe("stop-videos");
      expect(allowed).toContain(target?.contentType);
    }
  });
});
