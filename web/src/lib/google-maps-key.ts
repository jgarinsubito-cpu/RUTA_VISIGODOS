/**
 * Switch of «Servicios cercanos» (docs/SERVICIOS-CERCANOS.md): the browser key of the Maps
 * JavaScript API, restricted by referrer to the app's sites and to the Maps JavaScript API and the
 * Places UI Kit. Read at build time; missing or blank, the section is not shown and Google is never
 * loaded. Never GOOGLE_MAPS_API_KEY (a server key must not reach the browser).
 */
export function isGoogleMapsKey(value: string | undefined): boolean {
  return (value ?? "").trim() !== "";
}

export const GOOGLE_MAPS_KEY = (process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "").trim();

export const googleMapsEnabled = isGoogleMapsKey(GOOGLE_MAPS_KEY);
