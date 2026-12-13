/** Namespace "common" in German. Mirrors es/common.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"common"> = {
  "evidence.label": "Evidenzgrad:",
  "evidence.D": "Belegt",
  "evidence.I": "Interpretation",
  "evidence.H": "Hypothese",
  "evidence.T": "Überlieferung",
  "evidence.D.description": "Durch schriftliche oder archäologische Quellen gestützt.",
  "evidence.I.description": "Deutung von Fachleuten; es wird angegeben, von wem die Interpretation stammt.",
  "evidence.H.description": "Plausibler Vorschlag, noch nicht bestätigt.",
  "evidence.T.description": "Durch Überlieferung weitergegebene Erzählung, ohne schriftlichen Beleg.",
  "evidence.attribution": "laut {name}",
  "evidence.legend": "Was bedeuten die Kennzeichnungen?",

  "content.untranslated": "Nicht übersetzt: Der spanische Originaltext wird angezeigt.",
  "content.untranslatedShort": "Nicht übersetzt (auf Spanisch)",
  "content.machine": "Maschinelle Übersetzung: kann Fehler enthalten. Maßgeblich ist das spanische Original.",

  "weekday.short.1": "Mo",
  "weekday.short.2": "Di",
  "weekday.short.3": "Mi",
  "weekday.short.4": "Do",
  "weekday.short.5": "Fr",
  "weekday.short.6": "Sa",
  "weekday.short.7": "So",
  "weekday.long.1": "Montag",
  "weekday.long.2": "Dienstag",
  "weekday.long.3": "Mittwoch",
  "weekday.long.4": "Donnerstag",
  "weekday.long.5": "Freitag",
  "weekday.long.6": "Samstag",
  "weekday.long.7": "Sonntag",
  "weekday.plural.1": "montags",
  "weekday.plural.2": "dienstags",
  "weekday.plural.3": "mittwochs",
  "weekday.plural.4": "donnerstags",
  "weekday.plural.5": "freitags",
  "weekday.plural.6": "samstags",
  "weekday.plural.7": "sonntags",

  "language.label": "Sprache",

  close: "Schließen",
  back: "Zurück",
  loading: "Wird geladen…",
};

export default messages;
