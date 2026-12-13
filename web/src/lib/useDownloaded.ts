"use client";
/**
 * Whether a guided tour is downloaded on this device (D7): read once from the downloads list
 * (lib/offline.ts, read only) and shared by every notice on the screen. OfflinePack calls
 * refreshDownloads() after a download or a removal.
 */
import { useSyncExternalStore } from "react";
import { listPacks } from "./offline";

let ids: ReadonlySet<string> | null = null;
let loading = false;
const listeners = new Set<() => void>();

export function refreshDownloads() {
  if (loading) return;
  loading = true;
  void listPacks()
    .then((packs) => {
      ids = new Set(packs.map((p) => p.tourId));
      listeners.forEach((l) => l());
    })
    .catch(() => {})
    .finally(() => (loading = false));
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!ids) refreshDownloads();
  return () => void listeners.delete(cb);
}

/** True when the tour with this id (a place's or a route's) is saved for offline use. */
export function useDownloaded(tourId: string): boolean {
  return useSyncExternalStore(subscribe, () => ids?.has(tourId) ?? false, () => false);
}
