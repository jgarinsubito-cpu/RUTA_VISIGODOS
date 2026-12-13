/** Namespace "map" in European Portuguese. Mirrors es/map.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"map"> = {
  loading: "A carregar o mapa…",
  region: "Mapa de locais",
  demoNote: "Localizações aproximadas · Demo",
  approximateNote: "Localizações aproximadas",
  demo: "Demo",
  "marker.stop": "Paragem {number}: {name}",
  "marker.nonVisigothic": "património não visigodo",
  "marker.approximate": "localização aproximada",
  "marker.selected": "selecionado",
  cluster: "{count} locais próximos: {names}. Aproximar o mapa",
};

export default messages;
