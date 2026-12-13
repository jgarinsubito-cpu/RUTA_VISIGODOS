import { describe, expect, it } from "vitest";
import { demoCatalog } from "@/data/content";
import type { Stop } from "@/domain/types";
import { toTourStop } from "@/domain/tour";
import { formatBytes, lazyCodeUrls, tourFiles, VIEWER_CODE } from "./offline";

const SITE = demoCatalog().sites.find((s) => s.id === "site-guarrazar")!;

describe("tour download", () => {
  it("lists each page and media file once: audio, gallery and place photo", () => {
    const image = { src: "/images/ruta/A.jpg", width: 10, height: 10, alt: "a", author: "b", license: "c", sourceUrl: "https://example.org" };
    const audio = { src: "/media/audio/g1.mp3", durationSeconds: 60, label: "Locución", transcript: "Texto completo de la locución de la parada." };
    const stops: Stop[] = [
      { id: "stop-a", siteId: SITE.id, order: 1, name: "A", audio, gallery: [image], storyIds: [] },
      { id: "stop-b", siteId: SITE.id, order: 2, name: "B", gallery: [image], storyIds: [] },
    ];
    const files = tourFiles("/lugares/x/visita", ["/lugares/x", "/lugares/x"], stops.map((s) => toTourStop(SITE, s, 2)));
    expect(files).toEqual(["/lugares/x/visita", "/lugares/x", "/media/audio/g1.mp3", "/images/ruta/A.jpg", SITE.image!.src]);
  });

  it("asks for the viewers' code only when a stop shows a 3D model or a panorama", () => {
    const base: Stop = { id: "stop-a", siteId: SITE.id, order: 1, name: "A", gallery: [], storyIds: [] };
    const model = { src: "/media/modelos/a.glb", name: "A", certainty: "excavated" as const, description: "Lo que se conserva." };
    const panorama = { src: "/images/panoramas/a.webp", name: "A", description: "El interior." };
    const files = (stop: Stop) => tourFiles("/lugares/x/visita", [], [toTourStop(SITE, stop, 1)]);
    expect(files(base)).not.toContain(VIEWER_CODE);
    expect(files({ ...base, models: [model] })).toEqual(expect.arrayContaining([model.src, "/vendor/meshopt_decoder.js", VIEWER_CODE]));
    expect(files({ ...base, panoramas: [panorama] })).toEqual(expect.arrayContaining([panorama.src, VIEWER_CODE]));
  });

  it("finds the code a script loads on demand, with the script's own query", () => {
    const script = 'e.v(t=>Promise.all(["static/chunks/2wfjpi5mde67-.js","static/chunks/0qvh_6wy4hgfd.js"].map(t=>e.l(t))).then(()=>t(40338)))';
    expect(lazyCodeUrls("/_next/static/chunks/a.js", script)).toEqual(["/_next/static/chunks/2wfjpi5mde67-.js", "/_next/static/chunks/0qvh_6wy4hgfd.js"]);
    expect(lazyCodeUrls("/_next/static/chunks/a.js?dpl=1", "e.l('static/chunks/b.css')")).toEqual(["/_next/static/chunks/b.css?dpl=1"]);
    expect(lazyCodeUrls("/_next/static/chunks/a.js", "nada que cargar")).toEqual([]);
  });

  it("formats sizes for people", () => {
    expect(formatBytes(500)).toBe("1 KB");
    expect(formatBytes(13.1 * 1024 * 1024)).toBe("13,1 MB");
  });
});
