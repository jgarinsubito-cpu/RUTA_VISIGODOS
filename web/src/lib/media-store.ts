/**
 * Where each bundled media path (/images/…, /media/…) lives in the content store (Supabase
 * Storage), for the importer's `--subir-medios`. Pure: no network, no file system.
 *
 * The buckets are the ones the admin uploads to (docs/ADMIN.md): place-images (also for 360°
 * panoramas and podcast photos), stop-audio (narrations and podcasts), stop-models, plus stop-videos
 * for 360° videos and for the ordinary videos of stops (with their covers and WebVTT subtitles).
 */

export type MediaBucket = "place-images" | "stop-audio" | "stop-models" | "stop-videos";

export interface MediaTarget {
  bucket: MediaBucket;
  /** Object name inside the bucket. */
  key: string;
  contentType: string;
  /** The bucket's size limit, when it has one of its own. */
  maxBytes?: number;
}

const MB = 1024 * 1024;

const CONTENT_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  ogg: "audio/ogg",
  glb: "model/gltf-binary",
  gltf: "model/gltf+json",
  usdz: "model/vnd.usdz+zip",
  json: "application/json",
  mp4: "video/mp4",
  vtt: "text/vtt",
};

const IMAGE = ["jpg", "jpeg", "png", "webp"];
const AUDIO = ["mp3", "m4a", "aac", "ogg"];
const MODEL = ["glb", "gltf", "usdz", "json"];
const VIDEO = ["mp4", "jpg", "jpeg"];
/** An ordinary video of a stop, its cover and its subtitles (migration 20261208120000_stop_videos_vtt). */
const STOP_VIDEO = [...VIDEO, "vtt"];

/** Storage object names: ASCII letters, digits, dot, dash and underscore; folders kept. */
export function storageKey(name: string): string {
  return name
    .split("/")
    .map((part) =>
      part
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^A-Za-z0-9._-]+/g, "-")
        .replace(/^-+|-+$/g, ""),
    )
    .filter(Boolean)
    .join("/");
}

/**
 * The bucket and object name for a bundled media path, or `null` when the path is not bundled
 * media (an https address, say) or its kind of file does not belong where it sits.
 * `videoBase` is where 360° videos are served from when they ship with the app (`/media/360/`).
 */
export function mediaTarget(src: string, videoBase = "/media/360/"): MediaTarget | null {
  const ext = src.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1] ?? "";
  const contentType = CONTENT_TYPES[ext];
  if (!contentType) return null;
  const under = (prefix: string, folder: string, allowed: string[]) =>
    src.startsWith(prefix) && src.length > prefix.length && allowed.includes(ext) ? `${folder}/${storageKey(src.slice(prefix.length))}` : null;

  let key: string | null;
  if (videoBase.startsWith("/media/") && (key = under(videoBase, "360", VIDEO))) return { bucket: "stop-videos", key, contentType };
  if ((key = under("/images/ruta/", "ruta", IMAGE))) return { bucket: "place-images", key, contentType, maxBytes: 5 * MB };
  if ((key = under("/media/piezas/", "piezas", IMAGE))) return { bucket: "place-images", key, contentType, maxBytes: 5 * MB };
  // 360° still panoramas: images, so not under the 360° videos' base.
  if ((key = under("/media/panoramas/", "panoramas", IMAGE))) return { bucket: "place-images", key, contentType, maxBytes: 5 * MB };
  if ((key = under("/media/audio/", "ruta", AUDIO))) return { bucket: "stop-audio", key, contentType, maxBytes: 30 * MB };
  // Podcasts of stops (docs/PODCASTS.md): the recording with the narrations, the photo of who speaks with the images.
  if ((key = under("/media/podcast/", "podcast", AUDIO))) return { bucket: "stop-audio", key, contentType, maxBytes: 30 * MB };
  if ((key = under("/media/podcast/", "podcast", IMAGE))) return { bucket: "place-images", key, contentType, maxBytes: 5 * MB };
  if ((key = under("/media/3d/", "ruta", MODEL))) return { bucket: "stop-models", key, contentType, maxBytes: 50 * MB };
  if ((key = under("/media/video/", "video", STOP_VIDEO))) return { bucket: "stop-videos", key, contentType };
  return null;
}

/** Public address of an object in the content store. */
export function publicMediaUrl(storeUrl: string, target: Pick<MediaTarget, "bucket" | "key">): string {
  return `${storeUrl.replace(/\/+$/, "")}/storage/v1/object/public/${target.bucket}/${target.key}`;
}

/** Every bundled media path (/images/… or /media/…) mentioned anywhere in `value`. */
export function bundledMediaPaths(value: unknown, found = new Set<string>()): Set<string> {
  if (typeof value === "string") {
    if (/^\/(images|media)\/\S+$/.test(value)) found.add(value);
  } else if (Array.isArray(value)) {
    for (const item of value) bundledMediaPaths(item, found);
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) bundledMediaPaths(item, found);
  }
  return found;
}

/** A copy of `value` where every string that is exactly a key of `urls` becomes its address. */
export function replaceMediaPaths<T>(value: T, urls: ReadonlyMap<string, string>): T {
  if (typeof value === "string") return (urls.get(value) ?? value) as T;
  if (Array.isArray(value)) return value.map((item) => replaceMediaPaths(item, urls)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replaceMediaPaths(v, urls)])) as T;
  }
  return value;
}
