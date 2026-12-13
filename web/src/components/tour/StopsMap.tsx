"use client";
/**
 * Plan of the stops of a visit, with the visitor's position while it is being located (field test
 * of 12/12/2026: in a dig like Guarrazar the visitor wants to see the points of the place and
 * where they stand). Numbered markers joined in visiting order, the current stop enlarged, and
 * the list of names under the plan; the position is a dot with its accuracy circle. The position
 * comes from the caller (lib/useGeolocation) and is only drawn: it is never stored or sent.
 * Stops that share one point (rooms of a museum) show one marker; a stop without a point of its
 * own, in a place where others have theirs, is listed but not drawn.
 *
 * Two bases, chosen with Leaflet's layer control: the aerial photograph (default in the country,
 * where a street map shows nothing of a dig) and the street map.
 * AERIAL: orthophotos of the PNOA through the WMTS of the Instituto Geográfico Nacional (CC BY 4.0,
 * attribution required). If its tiles do not load, the plan falls back to the street map.
 * MAP: same demo tile server and caveat as components/map/MapView.tsx.
 *
 * Client-only (Leaflet touches `window`): import StopsMap from "./StopsMapLazy".
 */
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { GeoFix } from "@/domain/geo";
import { prefersReducedMotion } from "@/lib/motion";

const OSM_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const PNOA_URL =
  "https://www.ign.es/wmts/pnoa-ma?service=WMTS&request=GetTile&version=1.0.0&format=image/jpeg&layer=OI.OrthoimageCoverage&style=default&tilematrixset=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}";
// The institution's name is a proper noun, the same in every language (kept apart from the markup).
const IGN = "Instituto Geográfico Nacional";
const PNOA_ATTRIBUTION = `PNOA cedido por &copy; <a href="https://www.ign.es">${IGN}</a>`;

export interface StopsMapStop {
  id: string;
  name: string;
  /** Absent when the stop has no point of its own. */
  point?: { lat: number; lng: number };
}

export interface StopsMapProps {
  stops: StopsMapStop[];
  /** Index of the stop being visited, enlarged on the plan; -1 for none. */
  currentIndex: number;
  fix: GeoFix | null;
  /** Start on the aerial photograph (places in the country) or on the street map. */
  aerial: boolean;
  labels: { you: string; aerial: string; map: string };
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

export function StopsMap({ stops, currentIndex, fix, aerial, labels, className = "" }: StopsMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const stopsLayer = useRef<L.LayerGroup | null>(null);
  const youLayer = useRef<L.LayerGroup | null>(null);
  const fitted = useRef(false);
  // Read once, when the map is built.
  const setup = useRef({ aerial, labels });

  useEffect(() => {
    if (!containerRef.current) return;
    const animate = !prefersReducedMotion();
    const map = L.map(containerRef.current, { zoom: 17, center: [39.8157, -4.1192], scrollWheelZoom: false, zoomAnimation: animate, fadeAnimation: animate, markerZoomAnimation: animate });
    const street = L.tileLayer(OSM_URL, { attribution: OSM_ATTRIBUTION, maxZoom: 19 });
    const photo = L.tileLayer(PNOA_URL, { attribution: PNOA_ATTRIBUTION, maxZoom: 20, maxNativeZoom: 19 });
    // Without the aerial photograph (service down, offline) the street map is better than a grey plan.
    let loaded = false;
    photo.on("tileload", () => (loaded = true));
    photo.on("tileerror", () => {
      if (loaded || !map.hasLayer(photo)) return;
      map.removeLayer(photo);
      street.addTo(map);
    });
    (setup.current.aerial ? photo : street).addTo(map);
    L.control.layers({ [setup.current.labels.aerial]: photo, [setup.current.labels.map]: street }, undefined, { collapsed: false }).addTo(map);
    mapRef.current = map;
    stopsLayer.current = L.layerGroup().addTo(map);
    youLayer.current = L.layerGroup().addTo(map);
    return () => {
      map.remove();
      mapRef.current = null;
      fitted.current = false;
    };
  }, []);

  const key = stops.map((s) => `${s.id}:${s.point ? `${s.point.lat},${s.point.lng}` : ""}`).join("|");
  useEffect(() => {
    const map = mapRef.current;
    const layer = stopsLayer.current;
    if (!map || !layer) return;
    layer.clearLayers();
    // Stops on the same point share a marker, labelled with their numbers.
    const byPoint = new Map<string, { lat: number; lng: number; numbers: number[]; names: string[]; current: boolean }>();
    stops.forEach((s, i) => {
      if (!s.point) return;
      const k = `${s.point.lat.toFixed(6)},${s.point.lng.toFixed(6)}`;
      const g = byPoint.get(k) ?? { lat: s.point.lat, lng: s.point.lng, numbers: [], names: [], current: false };
      g.numbers.push(i + 1);
      g.names.push(`${i + 1}. ${s.name}`);
      g.current ||= i === currentIndex;
      byPoint.set(k, g);
    });
    const points = Array.from(byPoint.values()).map((g) => [g.lat, g.lng] as L.LatLngTuple);
    // The visiting order, as a dashed line under the markers.
    if (points.length > 1) L.polyline(points, { className: "stroke-primary", weight: 3, opacity: 0.9, dashArray: "2 8", lineCap: "round", interactive: false }).addTo(layer);
    for (const g of byPoint.values()) {
      const label = g.numbers.length > 2 ? `${g.numbers[0]}–${g.numbers[g.numbers.length - 1]}` : g.numbers.join("·");
      const title = g.names.join(", ");
      L.marker([g.lat, g.lng], { icon: stopIcon(label, g.current), title, alt: title, keyboard: false, zIndexOffset: g.current ? 500 : 0 }).addTo(layer);
    }
    if (!fitted.current && points.length > 0) {
      fitted.current = true;
      if (points.length === 1) map.setView(points[0], 18, { animate: false });
      else map.fitBounds(L.latLngBounds(points), { padding: [36, 36], maxZoom: 19, animate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` stands for the stops.
  }, [key, currentIndex]);

  const you = labels.you;
  useEffect(() => {
    const layer = youLayer.current;
    if (!layer) return;
    layer.clearLayers();
    if (!fix) return;
    if (Number.isFinite(fix.accuracy) && fix.accuracy > 8) L.circle([fix.lat, fix.lng], { radius: fix.accuracy, className: "stroke-accent fill-accent", weight: 1, fillOpacity: 0.15, interactive: false }).addTo(layer);
    L.marker([fix.lat, fix.lng], { icon: youIcon(), title: you, alt: you, keyboard: false, zIndexOffset: 1000 }).addTo(layer);
  }, [fix, you]);

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div ref={containerRef} role="img" aria-label={stops.map((s, i) => `${i + 1}. ${s.name}`).join(", ")} className="aspect-[4/3] w-full overflow-hidden rounded-card md:aspect-video" />
      <ol className="grid list-none grid-cols-1 gap-x-4 gap-y-1 pl-0 text-caption text-ink md:grid-cols-2">
        {stops.map((s, i) => (
          <li key={s.id} className={i === currentIndex ? "font-semibold" : ""}>
            {i + 1}. {s.name}
          </li>
        ))}
      </ol>
    </div>
  );
}
