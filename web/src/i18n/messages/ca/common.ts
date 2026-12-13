/** Namespace "common" in Catalan. Mirrors es/common.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"common"> = {
  "evidence.label": "Nivell d'evidència:",
  "evidence.D": "Documentat",
  "evidence.I": "Interpretació",
  "evidence.H": "Hipòtesi",
  "evidence.T": "Tradició",
  "evidence.D.description": "Avalat per fonts documentals o arqueològiques.",
  "evidence.I.description": "Lectura d'especialistes; s'indica de qui és la interpretació.",
  "evidence.H.description": "Proposta plausible encara no confirmada.",
  "evidence.T.description": "Relat transmès per la tradició, sense suport documental.",
  "evidence.attribution": "segons {name}",
  "evidence.legend": "Què volen dir les etiquetes?",

  "content.untranslated": "Sense traduir: es mostra el text original en castellà.",
  "content.untranslatedShort": "Sense traduir (en castellà)",
  "content.machine": "Traducció automàtica: pot contenir errors. L'original en castellà és la referència.",

  "weekday.short.1": "Dl",
  "weekday.short.2": "Dt",
  "weekday.short.3": "Dc",
  "weekday.short.4": "Dj",
  "weekday.short.5": "Dv",
  "weekday.short.6": "Ds",
  "weekday.short.7": "Dg",
  "weekday.long.1": "dilluns",
  "weekday.long.2": "dimarts",
  "weekday.long.3": "dimecres",
  "weekday.long.4": "dijous",
  "weekday.long.5": "divendres",
  "weekday.long.6": "dissabte",
  "weekday.long.7": "diumenge",
  "weekday.plural.1": "els dilluns",
  "weekday.plural.2": "els dimarts",
  "weekday.plural.3": "els dimecres",
  "weekday.plural.4": "els dijous",
  "weekday.plural.5": "els divendres",
  "weekday.plural.6": "els dissabtes",
  "weekday.plural.7": "els diumenges",

  "language.label": "Idioma",

  close: "Tanca",
  back: "Torna",
  loading: "S'està carregant…",
};

export default messages;
