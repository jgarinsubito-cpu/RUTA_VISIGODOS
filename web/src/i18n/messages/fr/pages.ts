/** Namespace "pages" in French. Mirrors es/pages.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"pages"> = {
  "site.title": "Ruta Visigoda de Toledo",
  "site.titleTemplate": "%s · Ruta Visigoda",
  "site.description": "Découvrez l'itinéraire wisigoth de Toledo et de Guadamur, planifiez un voyage réalisable et interrogez votre guide, une intelligence artificielle qui répond avec ses sources.",

  // Metadata of each page
  "home.title": "Explorer · Ruta Visigoda de Toledo",
  "rutas.title": "Itinéraires",
  "rutas.description": "Itinéraires thématiques dans la Toledo wisigothique et à Guadamur, prêts à adapter à votre journée.",
  "ruta.notFoundTitle": "Itinéraire introuvable",
  "lugar.notFoundTitle": "Lieu introuvable",
  "mapa.title": "Carte",
  "mapa.description": "Carte des lieux de l'itinéraire wisigoth de Toledo et de Guadamur.",
  "guardados.title": "Enregistrés",
  "guardados.description": "Les lieux que vous avez enregistrés comme idées pour votre visite, sur cet appareil.",
  "cuenta.title": "Votre compte",
  "cuenta.description": "Compte facultatif pour enregistrer vos préférences de visite et d'accessibilité.",
  "offline.title": "Hors connexion",
  "avisoLegal.title": "Mentions légales",
  "avisoLegal.description": "Qui propose Ruta Visigoda de Toledo, conditions d'utilisation et propriété intellectuelle.",
  "privacidad.title": "Confidentialité",
  "privacidad.description": "Quelles données Ruta Visigoda traite, où, pourquoi et comment exercer vos droits.",
  "cookies.title": "Cookies et stockage",
  "cookies.description": "Ce que Ruta Visigoda enregistre sur votre appareil et pourquoi aucun bandeau cookies n'est nécessaire.",
  "accesibilidad.title": "Accessibilité",
  "accesibilidad.description": "Comment nous rendons Ruta Visigoda accessible, quelles limites nous connaissons et comment nous les signaler.",
  "creditos.title": "Crédits",
  "introduccion.title": "Avant de commencer",
  "introduccion.description": "Qui étaient les Wisigoths, pourquoi Tolède et ce que vous trouverez sur l’itinéraire.",
  "creditos.description":
    "Qui fait Ruta Visigoda de Toledo : équipe, validation scientifique, sources, photographies, voix off et reconstitutions.",

  // /rutas
  "routes.eyebrow": "Créer mon voyage",
  "routes.heading": "Choisissez un itinéraire pour commencer",
  "routes.intro":
    "Chaque itinéraire est un point de départ. En l'adaptant, nous calculons les horaires avec votre date et votre heure de départ, et nous vous montrons le résultat avant de modifier quoi que ce soit dans votre voyage.",
  "routes.customTitle": "Vous préférez du sur-mesure ?",
  "routes.customText": "Choisissez thèmes, jours et rythme, et nous vous proposons un parcours ; ensuite, vous ajoutez où manger, dormir et louer une voiture.",
  "routes.onePerOne": "Vous préférez choisir les lieux un par un ? Ajoutez-les depuis leur fiche dans {link}.",
  "routes.exploreLink": "Explorer",

  // /rutas/[slug]
  "route.allRoutes": "Tous les itinéraires",
  "route.eyebrow": "Itinéraire · {places}",
  "route.duration": "Durée estimée",
  "route.durationValue": "Env. {duration}",
  "route.transport": "Transport",
  "route.stops": "Étapes",
  "route.stopCount.one": "{count} étape",
  "route.stopCount.other": "{count} étapes",
  "route.mapHeading": "Le parcours",
  "route.stopsHeading": "Étapes dans l'ordre",
  "route.estimates": "Durée et trajets sont des estimations ; les horaires exacts sont calculés quand vous adaptez l'itinéraire à votre journée.",
  "route.approximate": "Coordonnées approximatives, en attente de vérification.",
  "route.stopNumber": "Étape {n}",
  "route.start": "Départ",
  "route.leg": "≈ {leg} depuis la précédente",
  "route.photoCredits": "Auteur et licence de chaque photo sur la fiche du lieu.",
  "route.limitations": "Limites à prendre en compte",
  "route.notFound": "Itinéraire introuvable",
  "route.notFoundText": "Le lien est peut-être ancien, ou l'itinéraire n'est plus publié.",
  "route.notFoundLink": "Voir tous les itinéraires",

  // /lugares/[slug]
  "place.back": "Retour",
  "place.backToExplore": "Retour à Explorer",
  "place.notFound": "Lieu introuvable",
  "place.notFoundText": "Le lien est peut-être ancien, ou le lieu n'est plus publié.",

  // /mapa
  "map.heading": "Carte",
  "map.filter.all": "Tous",
  "map.filter.visigothic": "Wisigoth",
  "map.filter.other": "Autre patrimoine",
  "map.filter.trip": "Dans mon voyage",
  "map.filter.saved": "Enregistrés",
  "map.empty.all": "Aucun lieu dans le catalogue.",
  "map.empty.visigothic": "Aucun lieu wisigoth dans le catalogue.",
  "map.empty.other": "Aucun autre patrimoine dans le catalogue.",
  "map.empty.trip": "Vous n'avez encore ajouté aucun lieu à votre voyage.",
  "map.empty.saved": "Vous n'avez encore enregistré aucun lieu.",
  "map.filterLabel": "Filtrer les lieux",
  "map.seeRoutes": "Voir les itinéraires proposés",
  "map.results": "Résultats",
  "map.count.one": "{count} lieu",
  "map.count.other": "{count} lieux",
  "map.approximate": " · certains emplacements sont approximatifs",
  "map.viewToggle": "Voir les lieux en carte ou en liste",
  "map.legend": "Légende",
  "map.placePanel": "Fiche du lieu",
  "map.places": "Lieux",
  "map.mapRegion": "Carte des lieux",
  "map.legendDesktop":
    "Marqueurs carrés : patrimoine non wisigoth. Numéros : étapes de votre voyage. Cercles avec un chiffre : plusieurs lieux ; cliquez pour zoomer.",
  "map.legendMobile":
    "Touchez un marqueur pour voir sa fiche. Carrés : patrimoine non wisigoth. Numéros : étapes de votre voyage. Cercles avec un chiffre : plusieurs lieux proches.",

  // /guardados
  "saved.eyebrow": "Vos idées",
  "saved.heading": "Enregistrés",
  "saved.notScheduled": "Enregistrer un lieu ne le programme pas dans votre voyage : utilisez « Ajouter à mon voyage » pour le placer dans l'horaire.",
  "saved.count.one": "{count} lieu enregistré",
  "saved.count.other": "{count} lieux enregistrés",
  "saved.inTrip.one": "{count} est déjà dans votre voyage",
  "saved.inTrip.other": "{count} sont déjà dans votre voyage",
  "saved.emptyTitle": "Vous n'avez encore enregistré aucun lieu",
  "saved.emptyText": "Appuyez sur « Enregistrer » sur la fiche d'un lieu pour le garder sous la main pendant que vous préparez votre visite.",
  "saved.explore": "Explorer les lieux",
  "saved.map": "Voir la carte",
  "saved.list": "Lieux enregistrés",
};

export default messages;
