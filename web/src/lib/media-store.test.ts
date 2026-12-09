import { describe, expect, it } from "vitest";
import { bundledMediaPaths, mediaTarget, publicMediaUrl, replaceMediaPaths, storageKey } from "./media-store";

describe("mediaTarget", () => {
  it("sends each kind of bundled media to its bucket", () => {
    expect(mediaTarget("/images/ruta/guarrazar-01.jpg")).toMatchObject({ bucket: "place-images", key: "ruta/guarrazar-01.jpg", contentType: "image/jpeg" });
    expect(mediaTarget("/media/piezas/concilios-arqueta.jpg")).toMatchObject({ bucket: "place-images", key: "piezas/concilios-arqueta.jpg" });
    expect(mediaTarget("/media/audio/vegabaja-4.mp3")).toMatchObject({ bucket: "stop-audio", key: "ruta/vegabaja-4.mp3", contentType: "audio/mpeg" });
    expect(mediaTarget("/media/3d/basilica.glb")).toMatchObject({ bucket: "stop-models", key: "ruta/basilica.glb", contentType: "model/gltf-binary" });
    expect(mediaTarget("/media/360/castillo-patio-4k.mp4")).toMatchObject({ bucket: "stop-videos", key: "360/castillo-patio-4k.mp4", contentType: "video/mp4" });
    expect(mediaTarget("/media/360/castillo-patio.jpg")).toMatchObject({ bucket: "stop-videos", key: "360/castillo-patio.jpg", contentType: "image/jpeg" });
  });

  it("keeps the bucket limits of the admin", () => {
    expect(mediaTarget("/images/ruta/a.jpg")?.maxBytes).toBe(5 * 1024 * 1024);
    expect(mediaTarget("/media/audio/a.mp3")?.maxBytes).toBe(30 * 1024 * 1024);
    expect(mediaTarget("/media/3d/a.glb")?.maxBytes).toBe(50 * 1024 * 1024);
    expect(mediaTarget("/media/360/a-4k.mp4")?.maxBytes).toBeUndefined();
  });

  it("leaves alone what is not bundled media or sits in the wrong place", () => {
    expect(mediaTarget("https://example.org/a.jpg")).toBeNull();
    expect(mediaTarget("/images/demo/a.jpg")).toBeNull();
    expect(mediaTarget("/media/audio/a.jpg")).toBeNull();
    expect(mediaTarget("/media/audio/")).toBeNull();
    expect(mediaTarget("/media/360/a-4k.mp4", "https://video.example.org/360/")).toBeNull();
  });

  it("writes object names the store accepts", () => {
    expect(storageKey("Cuevas de Hércules (1).mp3")).toBe("Cuevas-de-Hercules-1-.mp3");
    expect(mediaTarget("/media/audio/Santo Tomé.mp3")?.key).toBe("ruta/Santo-Tome.mp3");
  });
});

describe("addresses in records", () => {
  const record = {
    id: "stop-1",
    audio: { src: "/media/audio/a.mp3", transcript: "Suena en /media/audio/a.mp3 y más." },
    gallery: [{ src: "/images/ruta/a.jpg" }, { src: "https://example.org/b.jpg" }],
  };

  it("finds only whole bundled paths", () => {
    expect([...bundledMediaPaths(record)].sort()).toEqual(["/images/ruta/a.jpg", "/media/audio/a.mp3"]);
  });

  it("replaces only the uploaded ones, without touching the original", () => {
    const url = publicMediaUrl("https://abc.supabase.co/", { bucket: "stop-audio", key: "ruta/a.mp3" });
    expect(url).toBe("https://abc.supabase.co/storage/v1/object/public/stop-audio/ruta/a.mp3");
    const out = replaceMediaPaths(record, new Map([["/media/audio/a.mp3", url]]));
    expect(out.audio.src).toBe(url);
    expect(out.audio.transcript).toBe(record.audio.transcript);
    expect(out.gallery[0].src).toBe("/images/ruta/a.jpg");
    expect(record.audio.src).toBe("/media/audio/a.mp3");
  });
});
