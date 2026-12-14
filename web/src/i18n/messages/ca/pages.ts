/** Namespace "pages" in Catalan. Mirrors es/pages.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"pages"> = {
  "site.title": "Ruta Visigoda de Toledo",
  "site.titleTemplate": "%s · Ruta Visigoda",
  "site.description": "Descobreix la ruta visigoda de Toledo i Guadamur, planifica un viatge viable i pregunta a la teva guia, una intel·ligència artificial que respon amb fonts.",

  // Metadata of each page
  "home.title": "Explora · Ruta Visigoda de Toledo",
  "rutas.title": "Rutes",
  "rutas.description": "Rutes temàtiques per la Toledo visigoda i Guadamur, a punt per adaptar-les al teu dia.",
  "ruta.notFoundTitle": "Ruta no trobada",
  "lugar.notFoundTitle": "Lloc no trobat",
  "mapa.title": "Mapa",
  "mapa.description": "Mapa dels llocs de la ruta visigoda de Toledo i Guadamur.",
  "guardados.title": "Desats",
  "guardados.description": "Llocs que has desat com a idees per a la teva visita, en aquest dispositiu.",
  "cuenta.title": "El teu compte",
  "cuenta.description": "Compte opcional per desar les teves preferències de visita i d'accessibilitat.",
  "offline.title": "Sense connexió",
  "avisoLegal.title": "Avís legal",
  "avisoLegal.description": "Qui ofereix Ruta Visigoda de Toledo, condicions d'ús i propietat intel·lectual.",
  "privacidad.title": "Privadesa",
  "privacidad.description": "Quines dades tracta Ruta Visigoda, on, per a què i com exercir els teus drets.",
  "cookies.title": "Galetes i emmagatzematge",
  "cookies.description": "Què desa Ruta Visigoda al teu dispositiu i per què no necessita un avís de galetes.",
  "accesibilidad.title": "Accessibilitat",
  "accesibilidad.description": "Com fem accessible Ruta Visigoda, quines limitacions coneixem i com avisar-nos.",
  "creditos.title": "Crèdits",
  "introduccion.title": "Abans de començar",
  "introduccion.description": "Qui van ser els visigots, per què Toledo i què trobaràs a la ruta.",
  "creditos.description":
    "Qui fa Ruta Visigoda de Toledo: equip, validació científica, fonts, fotografies, locucions i reconstruccions.",

  // /rutas
  "routes.eyebrow": "Crea el meu viatge",
  "routes.heading": "Tria una ruta per començar",
  "routes.intro":
    "Cada ruta és un punt de partida. En adaptar-la, calculem horaris amb la teva data i hora d'inici, i et mostrem el resultat abans de canviar res del teu viatge.",
  "routes.customTitle": "El prefereixes a mida?",
  "routes.customText": "Tria temes, dies i ritme, i et proposem un recorregut; després hi afegeixes on menjar, dormir i llogar un cotxe.",
  "routes.onePerOne": "Prefereixes triar els llocs un per un? Afegeix-los des de la seva fitxa a {link}.",
  "routes.exploreLink": "Explora",

  // /rutas/[slug]
  "route.allRoutes": "Totes les rutes",
  "route.eyebrow": "Ruta · {places}",
  "route.duration": "Durada estimada",
  "route.durationValue": "Aprox. {duration}",
  "route.transport": "Transport",
  "route.stops": "Parades",
  "route.stopCount.one": "{count} parada",
  "route.stopCount.other": "{count} parades",
  "route.mapHeading": "El recorregut",
  "route.stopsHeading": "Parades per ordre",
  "route.estimates": "La durada i els trajectes són estimacions; les hores exactes es calculen en adaptar la ruta al teu dia.",
  "route.approximate": "Coordenades aproximades, pendents de verificació.",
  "route.stopNumber": "Parada {n}",
  "route.start": "Inici",
  "route.leg": "≈ {leg} des de l'anterior",
  "route.photoCredits": "Autoria i llicència de cada foto a la fitxa del lloc.",
  "route.limitations": "Limitacions que cal tenir en compte",
  "route.notFound": "No hem trobat aquesta ruta",
  "route.notFoundText": "Potser l'enllaç és antic o la ruta ja no està publicada.",
  "route.notFoundLink": "Mostra totes les rutes",

  // /lugares/[slug]
  "place.back": "Torna",
  "place.backToExplore": "Torna a Explora",
  "place.notFound": "No hem trobat aquest lloc",
  "place.notFoundText": "Potser l'enllaç és antic o el lloc ja no està publicat.",

  // /mapa
  "map.heading": "Mapa",
  "map.filter.all": "Tots",
  "map.filter.visigothic": "Visigot",
  "map.filter.other": "Altre patrimoni",
  "map.filter.trip": "Al meu viatge",
  "map.filter.saved": "Desats",
  "map.empty.all": "No hi ha llocs al catàleg.",
  "map.empty.visigothic": "No hi ha llocs visigots al catàleg.",
  "map.empty.other": "No hi ha altre patrimoni al catàleg.",
  "map.empty.trip": "Encara no has afegit llocs al teu viatge.",
  "map.empty.saved": "Encara no has desat cap lloc.",
  "map.filterLabel": "Filtra els llocs",
  "map.seeRoutes": "Mostra les rutes proposades",
  "map.results": "Resultats",
  "map.count.one": "{count} lloc",
  "map.count.other": "{count} llocs",
  "map.approximate": " · algunes ubicacions són aproximades",
  "map.viewToggle": "Mostra els llocs com a mapa o llista",
  "map.legend": "Llegenda",
  "map.placePanel": "Fitxa del lloc",
  "map.places": "Llocs",
  "map.mapRegion": "Mapa de llocs",
  "map.legendDesktop":
    "Marcadors quadrats: patrimoni no visigot. Números: parades del teu viatge. Cercles amb xifra: diversos llocs; toca'ls per apropar-t'hi.",
  "map.legendMobile":
    "Toca un marcador per veure'n la fitxa. Quadrats: patrimoni no visigot. Números: parades del teu viatge. Cercles amb xifra: diversos llocs junts.",

  // /guardados
  "saved.eyebrow": "Les teves idees",
  "saved.heading": "Desats",
  "saved.notScheduled": "Desar-lo no el programa al teu viatge: fes servir «Afegeix al meu viatge» per posar-lo a l'horari.",
  "saved.count.one": "{count} lloc desat",
  "saved.count.other": "{count} llocs desats",
  "saved.inTrip.one": "{count} ja és al teu viatge",
  "saved.inTrip.other": "{count} ja són al teu viatge",
  "saved.emptyTitle": "Encara no has desat cap lloc",
  "saved.emptyText": "Prem «Desa» a la fitxa d'un lloc per tenir-lo a mà mentre decideixes la teva visita.",
  "saved.explore": "Explora llocs",
  "saved.map": "Mostra el mapa",
  "saved.list": "Llocs desats",
};

export default messages;
