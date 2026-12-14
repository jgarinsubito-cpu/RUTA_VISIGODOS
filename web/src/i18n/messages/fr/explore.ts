/** Namespace "explore" in French. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Demander à votre guide",
  "composer.inputLabel": "Votre question pour votre guide",
  "composer.placeholder": "Une question sur l'itinéraire ou votre voyage…",
  "composer.send": "Envoyer la question à votre guide",
  "composer.sendShort": "Envoyer",
  "composer.open": "Ouvrir votre guide",
  "composer.suggestions": "Questions suggérées",

  zone: "Zone",
  allLocalities: "Toutes",
  account: "Votre compte et vos préférences",
  "search.label": "Rechercher des lieux par nom ou par thème",
  "search.placeholder": "Rechercher des lieux, des thèmes…",
  "search.clear": "Effacer la recherche",

  "hero.intro": "{intro} Explorez à votre rythme, créez un voyage adapté à votre journée ou interrogez votre guide, une intelligence artificielle qui répond avec les sources de l'itinéraire.",
  "hero.createTrip": "Créer mon voyage",
  "hero.explore": "Explorer l'itinéraire",
  "hero.introduction": "{title} : qui étaient les Wisigoths et ce que contient cet itinéraire",
  "hero.tripStops.one": "Vous avez {count} étape dans votre voyage sur cet appareil.",
  "hero.tripStops.other": "Vous avez {count} étapes dans votre voyage sur cet appareil.",
  "hero.viewTrip": "Voir Mon voyage",
  "hero.photoCredit": "{name} · Photo : {author}, {license}",

  themes: "Thèmes",
  allThemes: "Tous les thèmes",
  matches: "{sites} lieux et {routes} itinéraires correspondent",

  "empty.query": "Aucun résultat pour « {query} ».",
  "empty.filters": "Aucun résultat avec ces filtres.",
  "empty.hint": "Essayez un autre mot, une autre zone ou un autre thème.",
  clearFilters: "Effacer les filtres",

  routes: "Itinéraires",
  viewAll: "Tout voir",
  noRoutes: "Aucun itinéraire ne correspond à ces filtres.",

  places: "Lieux",
  "places.filtered": "{shown} sur {total}",
  "places.count.one": "{count} lieu",
  "places.count.other": "{count} lieux",
  "interests.first": "D'abord ce qui vous intéresse : {themes}.",
  "interests.change": "Modifier",
  "interests.ask": "{link} et nous classerons les lieux pour vous.",
  "interests.askLink": "Dites-nous ce qui vous intéresse",
  "places.otherIntro": "{intro} Chaque fiche l'indique comme patrimoine non wisigoth.",
  noPlaces: "Aucun lieu ne correspond à ces filtres.",
  photoCredits: "Auteur et licence de chaque photo sur sa fiche.",

  "route.error": "Impossible de calculer l'itinéraire pour votre voyage. Réessayez.",
  "route.adapt": "Utiliser cet itinéraire pour mon voyage",
  "route.ask": "Poser une question sur cet itinéraire",
  "route.askPrompt": "Parlez-moi de l'itinéraire « {name} »",
  "route.guided": "Visite guidée",
  "route.car": "Mode voiture",
  "route.help.pending": "Une modification attend votre vérification. Acceptez-la ou rejetez-la avant d'adapter un autre itinéraire.",
  "route.help.following": "Votre voyage suit déjà cet itinéraire. Vous pouvez l'adapter à nouveau avec votre date et vos horaires actuels.",
  "route.help.replace": "Vous verrez l'avant et l'après : l'itinéraire remplacerait les étapes de votre voyage actuel. Rien ne change tant que vous n'acceptez pas.",
  "route.help.new": "Nous calculerons les horaires avec votre date et votre heure de départ. Rien ne change tant que vous n'acceptez pas.",
};

export default messages;
