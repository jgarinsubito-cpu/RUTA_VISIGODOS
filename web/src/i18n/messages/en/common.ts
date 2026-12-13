/** Namespace "common" in English. Mirrors es/common.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"common"> = {
  "evidence.label": "Evidence level:",
  "evidence.D": "Documented",
  "evidence.I": "Interpretation",
  "evidence.H": "Hypothesis",
  "evidence.T": "Tradition",
  "evidence.D.description": "Supported by documentary or archaeological sources.",
  "evidence.I.description": "A specialists' reading; we say whose interpretation it is.",
  "evidence.H.description": "A plausible proposal not yet confirmed.",
  "evidence.T.description": "A story handed down by tradition, with no documentary support.",
  "evidence.attribution": "according to {name}",
  "evidence.legend": "What do the labels mean?",

  "content.untranslated": "Not translated: showing the original Spanish text.",
  "content.untranslatedShort": "Not translated (in Spanish)",
  "content.machine": "Machine translation: it may contain errors. The Spanish original is the reference.",

  "weekday.short.1": "Mon",
  "weekday.short.2": "Tue",
  "weekday.short.3": "Wed",
  "weekday.short.4": "Thu",
  "weekday.short.5": "Fri",
  "weekday.short.6": "Sat",
  "weekday.short.7": "Sun",
  "weekday.long.1": "Monday",
  "weekday.long.2": "Tuesday",
  "weekday.long.3": "Wednesday",
  "weekday.long.4": "Thursday",
  "weekday.long.5": "Friday",
  "weekday.long.6": "Saturday",
  "weekday.long.7": "Sunday",
  "weekday.plural.1": "on Mondays",
  "weekday.plural.2": "on Tuesdays",
  "weekday.plural.3": "on Wednesdays",
  "weekday.plural.4": "on Thursdays",
  "weekday.plural.5": "on Fridays",
  "weekday.plural.6": "on Saturdays",
  "weekday.plural.7": "on Sundays",

  "language.label": "Language",

  close: "Close",
  back: "Back",
  loading: "Loading…",
};

export default messages;
