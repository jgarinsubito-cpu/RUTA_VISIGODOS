/** Namespace "map" in Galician. Mirrors es/map.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"map"> = {
  loading: "Cargando o mapa…",
  region: "Mapa de lugares",
  demoNote: "Localizacións aproximadas · Demo",
  approximateNote: "Localizacións aproximadas",
  demo: "Demo",
  "marker.stop": "Parada {number}: {name}",
  "marker.nonVisigothic": "patrimonio non visigodo",
  "marker.approximate": "localización aproximada",
  "marker.selected": "seleccionado",
  cluster: "{count} lugares próximos: {names}. Achegar o mapa",
};

export default messages;
