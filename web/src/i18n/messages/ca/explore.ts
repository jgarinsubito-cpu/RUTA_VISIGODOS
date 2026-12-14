/** Namespace "explore" in Catalan. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Pregunta a la teva guia",
  "composer.inputLabel": "La teva pregunta per a la teva guia",
  "composer.placeholder": "Pregunta sobre la ruta o el teu viatge…",
  "composer.send": "Envia la pregunta a la teva guia",
  "composer.sendShort": "Envia",
  "composer.open": "Obre la teva guia",
  "composer.suggestions": "Preguntes suggerides",

  zone: "Zona",
  allLocalities: "Totes",
  account: "El teu compte i preferències",
  "search.label": "Cerca llocs per nom o tema",
  "search.placeholder": "Cerca llocs, temes…",
  "search.clear": "Esborra la cerca",

  "hero.intro": "{intro} Explora al teu ritme, crea un viatge que encaixi en el teu dia o pregunta a la teva guia, una intel·ligència artificial que respon amb les fonts de la ruta.",
  "hero.createTrip": "Crea el meu viatge",
  "hero.explore": "Explora la ruta",
  "hero.introduction": "{title}: qui van ser els visigots i què hi ha en aquesta ruta",
  "hero.tripStops.one": "Tens {count} parada al teu viatge en aquest dispositiu.",
  "hero.tripStops.other": "Tens {count} parades al teu viatge en aquest dispositiu.",
  "hero.viewTrip": "Obre El meu viatge",
  "hero.photoCredit": "{name} · Foto: {author}, {license}",

  themes: "Temes",
  allThemes: "Tots els temes",
  matches: "{sites} llocs i {routes} rutes coincideixen",

  "empty.query": "No hi ha resultats per a «{query}».",
  "empty.filters": "No hi ha resultats amb aquests filtres.",
  "empty.hint": "Prova una altra paraula, una altra zona o un altre tema.",
  clearFilters: "Esborra els filtres",

  routes: "Rutes",
  viewAll: "Mostra-les totes",
  noRoutes: "Cap ruta no coincideix amb aquests filtres.",

  places: "Llocs",
  "places.filtered": "{shown} de {total}",
  "places.count.one": "{count} lloc",
  "places.count.other": "{count} llocs",
  "interests.first": "Primer el que t'interessa: {themes}.",
  "interests.change": "Canvia",
  "interests.ask": "{link} i ordenarem els llocs per a tu.",
  "interests.askLink": "Digues-nos què t'interessa",
  "places.otherIntro": "{intro} Cada fitxa ho indica com a patrimoni no visigot.",
  noPlaces: "Cap lloc no coincideix amb aquests filtres.",
  photoCredits: "Autoria i llicència de cada foto a la seva fitxa.",

  "route.error": "No s'ha pogut calcular la ruta per al teu viatge. Torna-ho a provar.",
  "route.adapt": "Fes servir aquesta ruta al meu viatge",
  "route.ask": "Pregunta sobre aquesta ruta",
  "route.askPrompt": "Explica'm la ruta «{name}»",
  "route.guided": "Recorregut guiat",
  "route.car": "Mode cotxe",
  "route.help.pending": "Hi ha un canvi pendent de revisar. Accepta'l o descarta'l abans d'adaptar una altra ruta.",
  "route.help.following": "El teu viatge ja segueix aquesta ruta. Pots tornar a adaptar-la amb la teva data i el teu horari actuals.",
  "route.help.replace": "Veuràs l'abans i el després: la ruta substituiria les parades del teu viatge actual. No canvia res fins que acceptis.",
  "route.help.new": "Calcularem horaris amb la teva data i hora d'inici. No canvia res fins que acceptis.",
};

export default messages;
