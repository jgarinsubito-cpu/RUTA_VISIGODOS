/** Namespace "common" in French. Mirrors es/common.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"common"> = {
  "evidence.label": "Niveau de preuve :",
  "evidence.D": "Documenté",
  "evidence.I": "Interprétation",
  "evidence.H": "Hypothèse",
  "evidence.T": "Tradition",
  "evidence.D.description": "Appuyé par des sources documentaires ou archéologiques.",
  "evidence.I.description": "Lecture de spécialistes ; l'auteur de l'interprétation est indiqué.",
  "evidence.H.description": "Proposition plausible, pas encore confirmée.",
  "evidence.T.description": "Récit transmis par la tradition, sans appui documentaire.",
  "evidence.attribution": "selon {name}",
  "evidence.legend": "Que signifient les étiquettes ?",

  "content.untranslated": "Non traduit : le texte original en espagnol est affiché.",
  "content.untranslatedShort": "Non traduit (en espagnol)",
  "content.machine": "Traduction automatique : elle peut contenir des erreurs. L'original en espagnol fait foi.",

  "weekday.short.1": "Lun",
  "weekday.short.2": "Mar",
  "weekday.short.3": "Mer",
  "weekday.short.4": "Jeu",
  "weekday.short.5": "Ven",
  "weekday.short.6": "Sam",
  "weekday.short.7": "Dim",
  "weekday.long.1": "lundi",
  "weekday.long.2": "mardi",
  "weekday.long.3": "mercredi",
  "weekday.long.4": "jeudi",
  "weekday.long.5": "vendredi",
  "weekday.long.6": "samedi",
  "weekday.long.7": "dimanche",
  "weekday.plural.1": "le lundi",
  "weekday.plural.2": "le mardi",
  "weekday.plural.3": "le mercredi",
  "weekday.plural.4": "le jeudi",
  "weekday.plural.5": "le vendredi",
  "weekday.plural.6": "le samedi",
  "weekday.plural.7": "le dimanche",

  "language.label": "Langue",

  close: "Fermer",
  back: "Retour",
  loading: "Chargement…",
};

export default messages;
