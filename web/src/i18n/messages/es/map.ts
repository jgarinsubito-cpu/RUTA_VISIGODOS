/** Namespace "map": Spanish reference text. Keys are stable; other locales mirror them. */
const messages = {
  loading: "Cargando mapa…",
  region: "Mapa de lugares",
  demoNote: "Ubicaciones aproximadas · Demo",
  approximateNote: "Ubicaciones aproximadas",
  demo: "Demo",
  "marker.stop": "Parada {number}: {name}",
  "marker.nonVisigothic": "patrimonio no visigodo",
  "marker.approximate": "ubicación aproximada",
  "marker.selected": "seleccionado",
  cluster: "{count} lugares cercanos: {names}. Acercar el mapa",
} satisfies Record<string, string>;

export default messages;
