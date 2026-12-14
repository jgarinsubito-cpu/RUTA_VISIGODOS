/** Namespace "pages" in Italian. Mirrors es/pages.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"pages"> = {
  "site.title": "Ruta Visigoda di Toledo",
  "site.titleTemplate": "%s · Ruta Visigoda",
  "site.description": "Scopri l'itinerario visigoto di Toledo e Guadamur, pianifica un viaggio fattibile e fai domande alla tua guida, un'intelligenza artificiale che risponde con fonti.",

  // Metadata of each page
  "home.title": "Esplora · Ruta Visigoda di Toledo",
  "rutas.title": "Itinerari",
  "rutas.description": "Itinerari tematici nella Toledo visigota e a Guadamur, pronti da adattare alla tua giornata.",
  "ruta.notFoundTitle": "Itinerario non trovato",
  "lugar.notFoundTitle": "Luogo non trovato",
  "mapa.title": "Mappa",
  "mapa.description": "Mappa dei luoghi dell'itinerario visigoto di Toledo e Guadamur.",
  "guardados.title": "Salvati",
  "guardados.description": "Luoghi che hai salvato come idee per la tua visita, su questo dispositivo.",
  "cuenta.title": "Il tuo account",
  "cuenta.description": "Account facoltativo per salvare le tue preferenze di visita e di accessibilità.",
  "offline.title": "Offline",
  "avisoLegal.title": "Note legali",
  "avisoLegal.description": "Chi offre Ruta Visigoda di Toledo, condizioni d'uso e proprietà intellettuale.",
  "privacidad.title": "Privacy",
  "privacidad.description": "Quali dati tratta Ruta Visigoda, dove, per quale scopo e come esercitare i tuoi diritti.",
  "cookies.title": "Cookie e archiviazione",
  "cookies.description": "Che cosa salva Ruta Visigoda sul tuo dispositivo e perché non serve un banner sui cookie.",
  "accesibilidad.title": "Accessibilità",
  "accesibilidad.description": "Come rendiamo accessibile Ruta Visigoda, quali limiti conosciamo e come segnalarceli.",
  "creditos.title": "Crediti",
  "introduccion.title": "Prima di iniziare",
  "introduccion.description": "Chi erano i Visigoti, perché Toledo e che cosa troverai lungo l’itinerario.",
  "creditos.description":
    "Chi realizza Ruta Visigoda di Toledo: team, validazione scientifica, fonti, fotografie, narrazioni audio e ricostruzioni.",

  // /rutas
  "routes.eyebrow": "Crea il mio viaggio",
  "routes.heading": "Scegli un itinerario per iniziare",
  "routes.intro":
    "Ogni itinerario è un punto di partenza. Quando lo adatti, calcoliamo gli orari con la tua data e l'ora di inizio, e ti mostriamo il risultato prima di cambiare qualsiasi cosa nel tuo viaggio.",
  "routes.customTitle": "Lo preferisci su misura?",
  "routes.customText": "Scegli temi, giorni e ritmo, e ti proponiamo un percorso; poi aggiungi dove mangiare, dormire e noleggiare un'auto.",
  "routes.onePerOne": "Preferisci scegliere i luoghi uno alla volta? Aggiungili dalla loro scheda in {link}.",
  "routes.exploreLink": "Esplora",

  // /rutas/[slug]
  "route.allRoutes": "Tutti gli itinerari",
  "route.eyebrow": "Itinerario · {places}",
  "route.duration": "Durata stimata",
  "route.durationValue": "Circa {duration}",
  "route.transport": "Trasporto",
  "route.stops": "Tappe",
  "route.stopCount.one": "{count} tappa",
  "route.stopCount.other": "{count} tappe",
  "route.mapHeading": "Il percorso",
  "route.stopsHeading": "Tappe in ordine",
  "route.estimates": "Durata e tragitti sono stime; gli orari esatti si calcolano quando adatti l'itinerario alla tua giornata.",
  "route.approximate": "Coordinate approssimative, da verificare.",
  "route.stopNumber": "Tappa {n}",
  "route.start": "Partenza",
  "route.leg": "≈ {leg} dalla precedente",
  "route.photoCredits": "Autore e licenza di ogni foto nella scheda del luogo.",
  "route.limitations": "Limitazioni da tenere presenti",
  "route.notFound": "Non troviamo questo itinerario",
  "route.notFoundText": "Forse il link è vecchio o l'itinerario non è più pubblicato.",
  "route.notFoundLink": "Vedi tutti gli itinerari",

  // /lugares/[slug]
  "place.back": "Indietro",
  "place.backToExplore": "Torna a Esplora",
  "place.notFound": "Non troviamo questo luogo",
  "place.notFoundText": "Forse il link è vecchio o il luogo non è più pubblicato.",

  // /mapa
  "map.heading": "Mappa",
  "map.filter.all": "Tutti",
  "map.filter.visigothic": "Visigoto",
  "map.filter.other": "Altro patrimonio",
  "map.filter.trip": "Nel mio viaggio",
  "map.filter.saved": "Salvati",
  "map.empty.all": "Non ci sono luoghi nel catalogo.",
  "map.empty.visigothic": "Non ci sono luoghi visigoti nel catalogo.",
  "map.empty.other": "Non c'è altro patrimonio nel catalogo.",
  "map.empty.trip": "Non hai ancora aggiunto luoghi al tuo viaggio.",
  "map.empty.saved": "Non hai ancora salvato luoghi.",
  "map.filterLabel": "Filtra luoghi",
  "map.seeRoutes": "Vedi gli itinerari proposti",
  "map.results": "Risultati",
  "map.count.one": "{count} luogo",
  "map.count.other": "{count} luoghi",
  "map.approximate": " · alcune posizioni sono approssimative",
  "map.viewToggle": "Vedi i luoghi come mappa o elenco",
  "map.legend": "Legenda",
  "map.placePanel": "Scheda del luogo",
  "map.places": "Luoghi",
  "map.mapRegion": "Mappa dei luoghi",
  "map.legendDesktop":
    "Indicatori quadrati: patrimonio non visigoto. Numeri: tappe del tuo viaggio. Cerchi con un numero: più luoghi; toccali per ingrandire.",
  "map.legendMobile":
    "Tocca un indicatore per vederne la scheda. Quadrati: patrimonio non visigoto. Numeri: tappe del tuo viaggio. Cerchi con un numero: più luoghi vicini tra loro.",

  // /guardados
  "saved.eyebrow": "Le tue idee",
  "saved.heading": "Salvati",
  "saved.notScheduled": "Salvare non lo inserisce nel tuo viaggio: usa «Aggiungi al mio viaggio» per collocarlo nell'orario.",
  "saved.count.one": "{count} luogo salvato",
  "saved.count.other": "{count} luoghi salvati",
  "saved.inTrip.one": "{count} è già nel tuo viaggio",
  "saved.inTrip.other": "{count} sono già nel tuo viaggio",
  "saved.emptyTitle": "Non hai ancora salvato luoghi",
  "saved.emptyText": "Tocca «Salva» nella scheda di un luogo per averlo a portata di mano mentre decidi la tua visita.",
  "saved.explore": "Esplora i luoghi",
  "saved.map": "Vedi la mappa",
  "saved.list": "Luoghi salvati",
};

export default messages;
