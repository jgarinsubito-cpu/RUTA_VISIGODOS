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

  it("sends 360° panoramas to the images bucket, under their own folder", () => {
    expect(mediaTarget("/media/panoramas/guarrazar-basilica-interior.webp")).toEqual({
      bucket: "place-images",
      key: "panoramas/guarrazar-basilica-interior.webp",
      contentType: "image/webp",
      maxBytes: 5 * 1024 * 1024,
    });
    expect(mediaTarget("/media/panoramas/castillo-patio.jpg")).toMatchObject({ bucket: "place-images", key: "panoramas/castillo-patio.jpg", contentType: "image/jpeg" });
    // Not under the 360° videos' base: a still image there has no place.
    expect(mediaTarget("/media/360/guarrazar-basilica-interior.webp")).toBeNull();
    expect(mediaTarget("/media/panoramas/a-4k.mp4")).toBeNull();
    expect(mediaTarget("/media/panoramas/")).toBeNull();
  });

  it("sends the videos of stops, their covers and subtitles to the videos bucket, under their own folder", () => {
    expect(mediaTarget("/media/video/guadamur-alcaldesa.mp4")).toEqual({ bucket: "stop-videos", key: "video/guadamur-alcaldesa.mp4", contentType: "video/mp4" });
    expect(mediaTarget("/media/video/guadamur-alcaldesa.jpg")).toMatchObject({ bucket: "stop-videos", key: "video/guadamur-alcaldesa.jpg", contentType: "image/jpeg" });
    expect(mediaTarget("/media/video/guadamur-alcaldesa.vtt")).toMatchObject({ bucket: "stop-videos", key: "video/guadamur-alcaldesa.vtt", contentType: "text/vtt" });
    // The project's upload limit applies, as for 360° videos.
    expect(mediaTarget("/media/video/a.mp4")?.maxBytes).toBeUndefined();
    expect(mediaTarget("/media/video/a.webp")).toBeNull();
    expect(mediaTarget("/media/video/")).toBeNull();
    // Subtitles are only for ordinary videos: 360° videos have none.
    expect(mediaTarget("/media/360/a.vtt")).toBeNull();
  });

  it("sends podcasts to the audio bucket and the photo of who speaks to the images bucket, under podcast/", () => {
    expect(mediaTarget("/media/podcast/podcast-concilios-rojas.mp3")).toEqual({
      bucket: "stop-audio",
      key: "podcast/podcast-concilios-rojas.mp3",
      contentType: "audio/mpeg",
      maxBytes: 30 * 1024 * 1024,
    });
    expect(mediaTarget("/media/podcast/rojas-vega-baja.jpg")).toEqual({
      bucket: "place-images",
      key: "podcast/rojas-vega-baja.jpg",
      contentType: "image/jpeg",
      maxBytes: 5 * 1024 * 1024,
    });
    // Not the narrations' folder: a podcast never overwrites a stop's narration of the same name.
    expect(mediaTarget("/media/podcast/g1.mp3")?.key).not.toBe(mediaTarget("/media/audio/g1.mp3")?.key);
    expect(mediaTarget("/media/podcast/a.mp4")).toBeNull();
    expect(mediaTarget("/media/podcast/a.vtt")).toBeNull();
    expect(mediaTarget("/media/podcast/")).toBeNull();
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
