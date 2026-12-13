/** Namespace "common" in Italian. Mirrors es/common.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"common"> = {
  "evidence.label": "Livello di evidenza:",
  "evidence.D": "Documentato",
  "evidence.I": "Interpretazione",
  "evidence.H": "Ipotesi",
  "evidence.T": "Tradizione",
  "evidence.D.description": "Supportato da fonti documentarie o archeologiche.",
  "evidence.I.description": "Lettura degli specialisti; si indica di chi è l'interpretazione.",
  "evidence.H.description": "Proposta plausibile non ancora confermata.",
  "evidence.T.description": "Racconto trasmesso dalla tradizione, senza riscontro documentario.",
  "evidence.attribution": "secondo {name}",
  "evidence.legend": "Che cosa significano le etichette?",

  "content.untranslated": "Non tradotto: viene mostrato il testo originale in spagnolo.",
  "content.untranslatedShort": "Non tradotto (in spagnolo)",
  "content.machine": "Traduzione automatica: può contenere errori. Il testo originale in spagnolo fa fede.",

  "weekday.short.1": "Lun",
  "weekday.short.2": "Mar",
  "weekday.short.3": "Mer",
  "weekday.short.4": "Gio",
  "weekday.short.5": "Ven",
  "weekday.short.6": "Sab",
  "weekday.short.7": "Dom",
  "weekday.long.1": "lunedì",
  "weekday.long.2": "martedì",
  "weekday.long.3": "mercoledì",
  "weekday.long.4": "giovedì",
  "weekday.long.5": "venerdì",
  "weekday.long.6": "sabato",
  "weekday.long.7": "domenica",
  "weekday.plural.1": "il lunedì",
  "weekday.plural.2": "il martedì",
  "weekday.plural.3": "il mercoledì",
  "weekday.plural.4": "il giovedì",
  "weekday.plural.5": "il venerdì",
  "weekday.plural.6": "il sabato",
  "weekday.plural.7": "la domenica",

  "language.label": "Lingua",

  close: "Chiudi",
  back: "Indietro",
  loading: "Caricamento…",
};

export default messages;
