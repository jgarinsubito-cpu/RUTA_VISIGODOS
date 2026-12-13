/** Namespace "map" in English. Mirrors es/map.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"map"> = {
  loading: "Loading map…",
  region: "Map of places",
  demoNote: "Approximate locations · Demo",
  approximateNote: "Approximate locations",
  demo: "Demo",
  "marker.stop": "Stop {number}: {name}",
  "marker.nonVisigothic": "non-Visigothic heritage",
  "marker.approximate": "approximate location",
  "marker.selected": "selected",
  cluster: "{count} nearby places: {names}. Zoom in",
};

export default messages;
