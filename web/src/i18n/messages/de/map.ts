/** Namespace "map" in German. Mirrors es/map.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"map"> = {
  loading: "Karte wird geladen…",
  region: "Karte der Orte",
  demoNote: "Ungefähre Standorte · Demo",
  approximateNote: "Ungefähre Standorte",
  demo: "Demo",
  "marker.stop": "Station {number}: {name}",
  "marker.nonVisigothic": "nicht-westgotisches Kulturerbe",
  "marker.approximate": "ungefährer Standort",
  "marker.selected": "ausgewählt",
  cluster: "{count} Orte in der Nähe: {names}. Karte vergrößern",
};

export default messages;
