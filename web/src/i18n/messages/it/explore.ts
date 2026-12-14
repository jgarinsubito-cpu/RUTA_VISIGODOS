/** Namespace "explore" in Italian. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Chiedi alla tua guida",
  "composer.inputLabel": "La tua domanda per la tua guida",
  "composer.placeholder": "Chiedi dell'itinerario o del tuo viaggio…",
  "composer.send": "Invia la domanda alla tua guida",
  "composer.sendShort": "Invia",
  "composer.open": "Apri la tua guida",
  "composer.suggestions": "Domande suggerite",

  zone: "Zona",
  allLocalities: "Tutte",
  account: "Il tuo account e le preferenze",
  "search.label": "Cerca luoghi per nome o tema",
  "search.placeholder": "Cerca luoghi, temi…",
  "search.clear": "Cancella ricerca",

  "hero.intro": "{intro} Esplora al tuo ritmo, crea un viaggio adatto alla tua giornata o chiedi alla tua guida, un'intelligenza artificiale che risponde con le fonti del percorso.",
  "hero.createTrip": "Crea il mio viaggio",
  "hero.explore": "Esplora l'itinerario",
  "hero.introduction": "{title}: chi erano i Visigoti e che cosa contiene questo itinerario",
  "hero.tripStops.one": "Hai {count} tappa nel tuo viaggio su questo dispositivo.",
  "hero.tripStops.other": "Hai {count} tappe nel tuo viaggio su questo dispositivo.",
  "hero.viewTrip": "Vedi Il mio viaggio",
  "hero.photoCredit": "{name} · Foto: {author}, {license}",

  themes: "Temi",
  allThemes: "Tutti i temi",
  matches: "{sites} luoghi e {routes} itinerari corrispondono",

  "empty.query": "Nessun risultato per «{query}».",
  "empty.filters": "Nessun risultato con questi filtri.",
  "empty.hint": "Prova un'altra parola, un'altra zona o un altro tema.",
  clearFilters: "Cancella filtri",

  routes: "Itinerari",
  viewAll: "Vedi tutti",
  noRoutes: "Nessun itinerario corrisponde a questi filtri.",

  places: "Luoghi",
  "places.filtered": "{shown} di {total}",
  "places.count.one": "{count} luogo",
  "places.count.other": "{count} luoghi",
  "interests.first": "Prima ciò che ti interessa: {themes}.",
  "interests.change": "Cambia",
  "interests.ask": "{link} e ordineremo i luoghi per te.",
  "interests.askLink": "Dicci cosa ti interessa",
  "places.otherIntro": "{intro} Ogni scheda lo indica come patrimonio non visigoto.",
  noPlaces: "Nessun luogo corrisponde a questi filtri.",
  photoCredits: "Autore e licenza di ogni foto nella relativa scheda.",

  "route.error": "Non è stato possibile calcolare l'itinerario per il tuo viaggio. Riprova.",
  "route.adapt": "Usa questo itinerario per il mio viaggio",
  "route.ask": "Chiedi di questo itinerario",
  "route.askPrompt": "Parlami dell'itinerario «{name}»",
  "route.guided": "Percorso guidato",
  "route.car": "Modalità auto",
  "route.help.pending": "C'è una modifica in attesa di revisione. Accettala o scartala prima di adattare un altro itinerario.",
  "route.help.following": "Il tuo viaggio segue già questo itinerario. Puoi adattarlo di nuovo con la data e gli orari attuali.",
  "route.help.replace": "Vedrai il prima e il dopo: l'itinerario sostituirebbe le tappe del tuo viaggio attuale. Non cambia nulla finché non accetti.",
  "route.help.new": "Calcoleremo gli orari con la tua data e l'ora di inizio. Non cambia nulla finché non accetti.",
};

export default messages;
