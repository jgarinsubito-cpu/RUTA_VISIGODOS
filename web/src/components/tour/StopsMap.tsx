"use client";
/**
 * Map of a guided tour's stops, with the visitor's position while the tour is locating them
 * (field test of 12/12/2026: in a dig like Guarrazar the visitor wants to see the points of the
 * place and where they stand). Numbered markers, the current stop enlarged; the position is a dot
 * with its accuracy circle. The position comes from the tour (lib/useGeolocation) and is only
 * drawn: it is never stored or sent. Stops that share one point (rooms of a museum) show one marker.
 *
 * Client-only (Leaflet touches `window`): import StopsMap from "./StopsMapLazy".
 * TILES: same demo tile server and caveat as components/map/MapView.tsx.
 */
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { GeoFix } from "@/domain/geo";
import { prefersReducedMotion } from "@/lib/motion";

const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export interface StopsMapProps {
  stops: { id: string; name: string; lat: number; lng: number }[];
  currentIndex: number;
  fix: GeoFix | null;
  /** Accessible name of the position marker («Tu posición»). */
  youLabel: string;
  className?: string;
}

function stopIcon(label: string, current: boolean) {
  const size = current ? 40 : 32;
  return L.divIcon({
    html: `<span class="grid h-full w-full place-items-center rounded-full border-2 border-surface bg-primary text-caption font-semibold text-on-primary shadow-md ${current ? "ring-4 ring-accent/60" : ""}">${label}</span>`,
    className: "rv-marker",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

const youIcon = () =>
  L.divIcon({
    html: `<span class="block h-full w-full rounded-full border-2 border-surface bg-accent shadow-md"></span>`,
    className: "rv-marker",
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

export function StopsMap({ stops, currentIndex, fix, youLabel, className = "" }: StopsMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const stopsLayer = useRef<L.LayerGroup | null>(null);
  const youLayer = useRef<L.LayerGroup | null>(null);
  const fitted = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const animate = !prefersReducedMotion();
    const map = L.map(containerRef.current, { zoom: 17, center: [39.8157, -4.1192], scrollWheelZoom: false, zoomAnimation: animate, fadeAnimation: animate, markerZoomAnimation: animate });
    L.tileLayer(TILE_URL, { attribution: TILE_ATTRIBUTION, maxZoom: 19 }).addTo(map);
    mapRef.current = map;
    stopsLayer.current = L.layerGroup().addTo(map);
    youLayer.current = L.layerGroup().addTo(map);
    return () => {
      map.remove();
      mapRef.current = null;
      fitted.current = false;
    };
  }, []);

  const key = stops.map((s) => `${s.id}:${s.lat},${s.lng}`).join("|");
  useEffect(() => {
    const map = mapRef.current;
    const layer = stopsLayer.current;
    if (!map || !layer) return;
    layer.clearLayers();
    // Stops on the same point share a marker, labelled with their numbers.
    const byPoint = new Map<string, { lat: number; lng: number; numbers: number[]; names: string[]; current: boolean }>();
    stops.forEach((s, i) => {
      const k = `${s.lat.toFixed(6)},${s.lng.toFixed(6)}`;
      const g = byPoint.get(k) ?? { lat: s.lat, lng: s.lng, numbers: [], names: [], current: false };
      g.numbers.push(i + 1);
      g.names.push(`${i + 1}. ${s.name}`);
      g.current ||= i === currentIndex;
      byPoint.set(k, g);
    });
    for (const g of byPoint.values()) {
      const label = g.numbers.length > 2 ? `${g.numbers[0]}–${g.numbers[g.numbers.length - 1]}` : g.numbers.join("·");
      const title = g.names.join(", ");
      L.marker([g.lat, g.lng], { icon: stopIcon(label, g.current), title, alt: title, keyboard: false, zIndexOffset: g.current ? 500 : 0 }).addTo(layer);
    }
    if (!fitted.current && byPoint.size > 0) {
      fitted.current = true;
      const points = Array.from(byPoint.values()).map((g) => [g.lat, g.lng] as L.LatLngTuple);
      if (points.length === 1) map.setView(points[0], 18, { animate: false });
      else map.fitBounds(L.latLngBounds(points), { padding: [36, 36], maxZoom: 19, animate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` stands for the stops.
  }, [key, currentIndex]);

  useEffect(() => {
    const layer = youLayer.current;
    if (!layer) return;
    layer.clearLayers();
    if (!fix) return;
    if (Number.isFinite(fix.accuracy) && fix.accuracy > 8) L.circle([fix.lat, fix.lng], { radius: fix.accuracy, weight: 1, fillOpacity: 0.12, interactive: false }).addTo(layer);
    L.marker([fix.lat, fix.lng], { icon: youIcon(), title: youLabel, alt: youLabel, keyboard: false, zIndexOffset: 1000 }).addTo(layer);
  }, [fix, youLabel]);

  return <div ref={containerRef} role="img" aria-label={stops.map((s, i) => `${i + 1}. ${s.name}`).join(", ")} className={`aspect-[4/3] w-full overflow-hidden rounded-card md:aspect-video ${className}`} />;
}
