/**
 * Browser loader of the Maps JavaScript API for the Places UI Kit (docs/SERVICIOS-CERCANOS.md).
 * Loaded once, when «Servicios cercanos» is opened, never with the page; no map is created, so the
 * Dynamic Maps SKU is never billed. Only the `places` library is imported. Google's script and what
 * it shows live in this page alone: nothing is stored, cached by the service worker (it leaves
 * other origins alone) or included in the offline download.
 */
import { NEARBY_SEARCH_CAP } from "@/domain/nearby-services";
import { GOOGLE_MAPS_KEY } from "./google-maps-key";

export type GoogleFailure = "network" | "auth" | "timeout";

const CALLBACK = "__rutaVisigodaMapsReady";

type GoogleWindow = Window & {
  google?: { maps?: { importLibrary?: (name: string) => Promise<unknown> } };
  /** Called by Google when the key is refused: wrong key, site not allowed, API not enabled. */
  gm_authFailure?: () => void;
  /** Called by Google's script once it has loaded (the `callback` parameter). */
  [CALLBACK]?: () => void;
};
const LOAD_TIMEOUT_MS = 15_000;

let loading: Promise<void> | null = null;
/** Lists asked of Google in this tab: module memory, shared by the place pages and /servicios, lost on reload. */
let searchesMade = 0;
let refused = false;
const refusalListeners = new Set<() => void>();

/** Calls `listener` if Google refuses the key, now or later (it can do so after loading). */
export function onKeyRefused(listener: () => void): () => void {
  if (refused) listener();
  refusalListeners.add(listener);
  return () => refusalListeners.delete(listener);
}

function importPlaces(w: GoogleWindow): Promise<void> {
  return w.google!.maps!.importLibrary!("places").then(() => undefined);
}

/** Loads the Places UI Kit; rejects with a GoogleFailure. A failed load can be retried. */
export function loadPlacesKit(): Promise<void> {
  if (refused) return Promise.reject(new Error("auth" satisfies GoogleFailure));
  if (loading) return loading;
  const w = window as GoogleWindow;
  w.gm_authFailure = () => {
    refused = true;
    refusalListeners.forEach((l) => l());
  };
  // The script survives a failed import: loading it twice breaks Google's custom elements.
  if (w.google?.maps?.importLibrary) {
    loading = importPlaces(w).catch(() => {
      loading = null;
      throw new Error("network" satisfies GoogleFailure);
    });
    return loading;
  }
  loading = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = (reason: GoogleFailure) => {
      window.clearTimeout(timer);
      if (!w.google?.maps) script.remove();
      loading = null;
      reject(new Error(reason));
    };
    const timer = window.setTimeout(() => fail("timeout"), LOAD_TIMEOUT_MS);
    w[CALLBACK] = () => {
      importPlaces(w).then(() => {
        window.clearTimeout(timer);
        resolve();
      }, () => fail("network"));
    };
    const params = new URLSearchParams({
      key: GOOGLE_MAPS_KEY,
      v: "weekly",
      language: "es",
      region: "ES",
      loading: "async",
      callback: CALLBACK,
    });
    script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    script.async = true;
    script.onerror = () => fail("network");
    document.head.append(script);
  });
  return loading;
}

const allowanceListeners = new Set<() => void>();

/** Takes one search from this tab's allowance (NEARBY_SEARCH_CAP); false once it is spent. */
export function takeSearch(): boolean {
  if (searchesMade >= NEARBY_SEARCH_CAP) return false;
  searchesMade += 1;
  allowanceListeners.forEach((l) => l());
  return true;
}

/** Searches left in this tab, for useSyncExternalStore. */
export function searchesLeft(): number {
  return NEARBY_SEARCH_CAP - searchesMade;
}

export function onAllowanceChange(listener: () => void): () => void {
  allowanceListeners.add(listener);
  return () => allowanceListeners.delete(listener);
}
