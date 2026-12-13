/** Namespace "nearby" in Italian. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "Sono vicino a {name}. Che cosa posso vedere lì?",

  "alert.region": "Avviso di vicinanza",
  "alert.here": "La tua guida · sei qui",
  "alert.here.approximate": "La tua guida · sei qui · posizione del luogo approssimativa",
  "alert.distance": "La tua guida · a {distance}",
  "alert.distance.approximate": "La tua guida · a {distance} · posizione del luogo approssimativa",
  "alert.title": "Sei vicino a {name}",
  "alert.close": "Chiudi avviso di vicinanza",
  "alert.museums": "Ciò che è stato trovato qui è esposto oggi in {museums}.",
  "alert.others.one": "C'è un altro luogo dell'itinerario nelle vicinanze.",
  "alert.others.other": "Ci sono altri {count} luoghi dell'itinerario nelle vicinanze.",
  "alert.map": "Vedili sulla mappa",
  "alert.ask": "Raccontami cosa c'è",
  "alert.view": "Vedi la scheda",
  "alert.mute": "Non avvisarmi per questo luogo",

  "status.off": "Disattivati.",
  "status.paused": "In pausa finché non li riattivi su questo dispositivo.",
  "status.denied": "Il browser non permette di usare la tua posizione. Consentila per questo sito nelle impostazioni del browser.",
  "status.unavailable": "Questo dispositivo non può fornirci la tua posizione in questo momento.",
  "status.locating": "Ricerca della tua posizione…",
  "status.on": "Attivati. Ti avviserò quando passi vicino.",
  "status.tour": "In pausa durante il percorso guidato: il percorso ti avvisa di ogni tappa.",

  "control.label.on": "Avvisi di vicinanza: attivati",
  "control.label.paused": "Avvisi di vicinanza: in pausa",
  "control.label.off": "Avvisi di vicinanza: disattivati",
  "control.pill.on": "Avvisi di vicinanza: sì",
  "control.pill.off": "Avvisami nelle vicinanze",
  "control.title": "Avvisi di vicinanza",
  "control.intro": "Con l'app aperta, ti avviso quando passi vicino a un luogo dell'itinerario.",
  "control.switch": "Avvisami vicino ai luoghi",
  "control.resume": "Riattiva gli avvisi",
  "control.legend": "Per quali luoghi avvisare",
  "control.visigothic": "Luoghi visigoti",
  "control.other": "Altro patrimonio dell'itinerario",
  "control.otherHint": "Contrassegnato come «Patrimonio non visigoto».",
  "control.muted.one": "Hai silenziato {count} luogo.",
  "control.muted.other": "Hai silenziato {count} luoghi.",
  "control.unmute": "Riattiva l'avviso",
  "control.privacy": "La tua posizione viene usata solo su questo dispositivo e non viene salvata. Con lo schermo bloccato o l'app chiusa non ci sono avvisi.",
  "control.privacyLink": "Privacy",
};

export default messages;
