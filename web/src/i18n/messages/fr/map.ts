/** Namespace "map" in French. Mirrors es/map.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"map"> = {
  loading: "Chargement de la carte…",
  region: "Carte des lieux",
  demoNote: "Emplacements approximatifs · Démo",
  approximateNote: "Emplacements approximatifs",
  demo: "Démo",
  "marker.stop": "Étape {number} : {name}",
  "marker.nonVisigothic": "patrimoine non wisigoth",
  "marker.approximate": "emplacement approximatif",
  "marker.selected": "sélectionné",
  cluster: "{count} lieux proches : {names}. Zoomer sur la carte",
};

export default messages;
