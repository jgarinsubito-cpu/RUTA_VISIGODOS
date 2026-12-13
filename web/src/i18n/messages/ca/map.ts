/** Namespace "map" in Catalan. Mirrors es/map.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"map"> = {
  loading: "S'està carregant el mapa…",
  region: "Mapa de llocs",
  demoNote: "Ubicacions aproximades · Demo",
  approximateNote: "Ubicacions aproximades",
  demo: "Demo",
  "marker.stop": "Parada {number}: {name}",
  "marker.nonVisigothic": "patrimoni no visigot",
  "marker.approximate": "ubicació aproximada",
  "marker.selected": "seleccionat",
  cluster: "{count} llocs propers: {names}. Apropa el mapa",
};

export default messages;
