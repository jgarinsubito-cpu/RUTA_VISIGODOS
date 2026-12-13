/** Namespace "planner" in Italian. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Organizza il tuo percorso",
  "meta.description": "Un percorso su misura nella Toledo visigota: scegli temi, giorni e ritmo, e aggiungi dove mangiare, dormire e noleggiare un'auto.",

  eyebrow: "Pianificatore",
  title: "Organizza il tuo percorso",
  intro:
    "Scegli ciò che ti interessa e quanto tempo hai. Ordiniamo i luoghi in modo che la storia si capisca e i tragitti siano brevi. Poi, in Il mio viaggio, scegli dove mangiare, dormire e noleggiare un'auto.",
  readyMade: "Preferisci un percorso già pronto?",
  seeRoutes: "Vedi gli itinerari proposti",

  themes: "Che cosa ti interessa?",
  themesHint: "Se non ne scegli nessuno, sono inclusi tutti i luoghi visigoti.",
  days: "Quanti giorni?",
  "dayCount.one": "{count} giorno",
  "dayCount.other": "{count} giorni",
  firstDay: "Primo giorno",
  dateHint: "Con la data verifichiamo cosa è aperto ogni giorno.",
  from: "Dalle",
  to: "Alle",
  startTown: "Parti da",
  timeError: "L'ora di fine deve essere successiva a quella di inizio.",
  transport: "Come ti sposti?",
  "transport.walk": "A piedi",
  "transport.car": "In auto",
  pace: "Ritmo",
  "pace.relaxed": "Tranquillo",
  "pace.relaxed.hint": "Circa 5 ore di visite al giorno",
  "pace.balanced": "Equilibrato",
  "pace.balanced.hint": "Circa 7 ore al giorno",
  "pace.full": "Intenso",
  "pace.full.hint": "Tutto l'orario",
  paceNote: "{hint}, senza contare il pranzo.",
  profile: "Viaggi",
  "profile.general": "Generale",
  "profile.family": "In famiglia",
  "profile.expert": "Esperto",
  includeOther: "Includi il patrimonio non visigoto degli stessi temi",
  stepFree: "Ho bisogno di un accesso senza gradini",

  preview: "Il tuo percorso",
  noMatch: "Nessun luogo corrisponde a questi temi. Provane altri o includi il patrimonio non visigoto.",
  adjust: "Regola le opzioni per vedere il percorso.",
  day: "Giorno {day}",
  freeDay: "Libero: non restano luoghi adatti.",
  lunchNote: "Ogni giorno prevede un'ora per il pranzo tra le 13:00 e le 15:00. Vedrai gli orari esatti durante la revisione.",
  leftovers: "Non ci stanno: {places}. Prova con più giorni o un ritmo più intenso.",
  "leftoversNote.one": "Non ci stanno nella giornata: {places}. Prova con più giorni o un ritmo più intenso.",
  "leftoversNote.other": "Non ci stanno nei {count} giorni: {places}. Prova con più giorni o un ritmo più intenso.",
  propose: "Rivedi e aggiungi al mio viaggio",
  replaces: "Sostituirà le tappe che hai ora nel tuo viaggio; lo vedrai prima di accettare.",
  goToTrip: "Vai a Il mio viaggio e scegli dove mangiare e dormire",
};

export default messages;
