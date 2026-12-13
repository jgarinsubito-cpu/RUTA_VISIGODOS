/** Namespace "map" in Italian. Mirrors es/map.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"map"> = {
  loading: "Caricamento della mappa…",
  region: "Mappa dei luoghi",
  demoNote: "Posizioni approssimative · Demo",
  approximateNote: "Posizioni approssimative",
  demo: "Demo",
  "marker.stop": "Tappa {number}: {name}",
  "marker.nonVisigothic": "patrimonio non visigoto",
  "marker.approximate": "posizione approssimativa",
  "marker.selected": "selezionato",
  cluster: "{count} luoghi vicini: {names}. Ingrandisci la mappa",
};

export default messages;
