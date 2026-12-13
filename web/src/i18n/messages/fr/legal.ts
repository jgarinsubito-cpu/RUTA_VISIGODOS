/** Namespace "legal" in French. Mirrors es/legal.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"legal"> = {
  // Links between the legal pages (footer, rail)
  "link.avisoLegal": "Mentions légales",
  "link.privacidad": "Confidentialité",
  "link.cookies": "Cookies et stockage",
  "link.accesibilidad": "Accessibilité",
  "link.creditos": "Crédits",

  // Page frame (components/legal/LegalPage)
  pendingValue: "Donnée à compléter",
  pendingConfirm: "À confirmer",
  updated: "Mis à jour le {date}",
  draft: "Brouillon en attente de relecture juridique. Les données marquées {pending} ou {confirm} restent à compléter.",
  spanishOnly: "Pour l'instant, ce texte juridique n'est disponible qu'en espagnol, qui est la version qui fait foi.",

  // Each legal page: eyebrow and heading
  "avisoLegal.eyebrow": "Mentions légales",
  "avisoLegal.heading": "Qui se trouve derrière l'appli et à quelles conditions l'utiliser",
  "privacidad.eyebrow": "Confidentialité",
  "privacidad.heading": "Quelles données nous traitons et pourquoi",
  "cookies.eyebrow": "Cookies et stockage",
  "cookies.heading": "Ce que l'appli enregistre sur votre appareil",
  "accesibilidad.eyebrow": "Accessibilité",
  "accesibilidad.heading": "Un itinéraire pour tout le monde",

  // Footer (components/legal/SiteFooter)
  "footer.validation": "Validation scientifique",
  "footer.validatorSummary": "Association culturelle à but non lucratif, basée à Toledo, consacrée à la recherche, à la mise en valeur et à la diffusion du patrimoine wisigoth de Toledo et de son territoire. Elle promeut l'itinéraire culturel «Orígenes de Europa» et publie la revue Urbs Regia.",
  "footer.validatorRole": "C'est le conseiller scientifique de cet itinéraire : elle valide les récits, les affirmations et les reconstitutions avant leur publication.",
  "footer.newTab": " (s'ouvre dans un autre onglet)",
  "footer.funding": "Financement",
  "footer.legalNav": "Informations légales",
  "footer.logoPending": "[Logo officiel du Ministerio de Cultura]",

  // /creditos
  "credits.eyebrow": "Crédits",
  "credits.heading": "Qui fait cet itinéraire",
  "credits.intro": "Recherche, validation, image, voix et code : les personnes, les institutions et les sources derrière chaque étape.",
  "credits.funding": "Financement",
  "credits.sources": "Sources",
  "credits.sourcesIntro": "Chaque donnée historique de l'appli cite sa source et son niveau de preuve. Voici les sources des affirmations publiées ({count}) :",
  "credits.sourceCount.one": "{count} source",
  "credits.sourceCount.other": "{count} sources",
  "credits.claimCount.one": "{count} affirmation",
  "credits.claimCount.other": "{count} affirmations",
  "credits.noSources": "Aucune affirmation publiée pour l'instant.",
  "credits.images": "Photographies et illustrations",
  "credits.imageCount.one": "{count} image",
  "credits.imageCount.other": "{count} images",
  "credits.noImages": "Aucune image publiée.",
  "credits.illustratedMap": "Carte illustrée de « {route} » : {credit}",
  "credits.audio": "Voix off",
  "credits.audioCount.one": "{count} enregistrement dans les visites guidées.",
  "credits.audioCount.other": "{count} enregistrements dans les visites guidées.",
  "credits.audioMissing": "[Crédit de voix, de texte et de production à compléter pour {count} enregistrements]",
  "credits.models": "Reconstitutions 3D",
  "credits.modelsIntro":
    "Les reconstitutions distinguent ce qui a été fouillé de ce qui est proposé grâce à un sceau sur chaque modèle. Elles s'appuient sur les sources indiquées et sont relues par le directeur du site.",
  "credits.basedOn": ". D'après : {source}",
  "credits.videos360": "Vidéos 360°",
  "credits.videoPending": ". [Auteur de l'enregistrement à compléter]",
  "credits.podcasts": "Podcasts",
  "credits.videosPlain": "Vidéos",
  "credits.panoramas": "Panoramas 360°",
  "credits.panoramaPending": ". [Auteur à compléter]",
  "credits.pieces": "Photographies de pièces de musée",
  "credits.piecesIntro": "Publiées avec l'autorisation de chaque musée et, le cas échéant, du propriétaire de la pièce.",
  "credits.maps": "Cartographie",
  "credits.osm": "Fond de carte © {link}, sous licence ODbL.",
  "credits.osmLink": "contributeurs d'OpenStreetMap",
  "credits.weather": "Météo et circulation",
  "credits.weatherText": "Prévisions météorologiques : informations élaborées par l'{aemet}. Incidents de circulation : Dirección General de Tráfico, via le {nap}, sous licence CC BY.",
  "credits.aemet": "Agencia Estatal de Meteorología (AEMET)",
  "credits.nap": "Punto de Acceso Nacional de Tráfico y Movilidad",
  "credits.software": "Logiciels",
  "credits.softwareIntro": "L'appli est réalisée avec des logiciels libres :",
  "credits.softwareNextReact": "Next.js et React",
};

export default messages;
