/** Namespace "legal" in English. Mirrors es/legal.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"legal"> = {
  // Links between the legal pages (footer, rail)
  "link.avisoLegal": "Legal notice",
  "link.privacidad": "Privacy",
  "link.cookies": "Cookies and storage",
  "link.accesibilidad": "Accessibility",
  "link.creditos": "Credits",

  // Page frame (components/legal/LegalPage)
  pendingValue: "Detail pending",
  pendingConfirm: "To be confirmed",
  updated: "Updated on {date}",
  draft: "Draft pending legal review. Details marked {pending} or {confirm} are still to be completed.",
  spanishOnly: "For now, this legal text is only available in Spanish, which is the valid version.",

  // Each legal page: eyebrow and heading
  "avisoLegal.eyebrow": "Legal notice",
  "avisoLegal.heading": "Who is behind the app and the terms of use",
  "privacidad.eyebrow": "Privacy",
  "privacidad.heading": "What data we process and why",
  "cookies.eyebrow": "Cookies and storage",
  "cookies.heading": "What the app stores on your device",
  "accesibilidad.eyebrow": "Accessibility",
  "accesibilidad.heading": "A route for everyone",

  // Footer (components/legal/SiteFooter)
  "footer.validation": "Scientific validation",
  "footer.validatorSummary": "A non-profit cultural association based in Toledo, devoted to researching, enhancing and spreading knowledge of the Visigothic heritage of Toledo and its territory. It promotes the cultural itinerary «Orígenes de Europa» and publishes the journal Urbs Regia.",
  "footer.validatorRole": "It is the scientific adviser of this route: it validates the stories, statements and reconstructions before they are published.",
  "footer.newTab": " (opens in a new tab)",
  "footer.funding": "Funding",
  "footer.legalNav": "Legal information",
  "footer.logoPending": "[Official logo of the Ministerio de Cultura]",

  // /creditos
  "credits.eyebrow": "Credits",
  "credits.heading": "Who makes this route",
  "credits.intro": "Research, validation, images, voice and code: the people, institutions and sources behind each stop.",
  "credits.funding": "Funding",
  "credits.sources": "Sources",
  "credits.sourcesIntro": "Every historical fact in the app cites its source and evidence level. These are the sources of the published claims ({count}):",
  "credits.sourceCount.one": "{count} source",
  "credits.sourceCount.other": "{count} sources",
  "credits.claimCount.one": "{count} claim",
  "credits.claimCount.other": "{count} claims",
  "credits.noSources": "There are no published claims yet.",
  "credits.images": "Photographs and illustrations",
  "credits.imageCount.one": "{count} image",
  "credits.imageCount.other": "{count} images",
  "credits.noImages": "No published images.",
  "credits.illustratedMap": "Illustrated map of “{route}”: {credit}",
  "credits.audio": "Narrations",
  "credits.audioCount.one": "{count} narration in the guided tours.",
  "credits.audioCount.other": "{count} narrations in the guided tours.",
  "credits.audioMissing": "[Voice, script and production credit pending for {count} narrations]",
  "credits.models": "3D reconstructions",
  "credits.modelsIntro":
    "The reconstructions distinguish what has been excavated from what is proposed with a seal on each model. They are based on the sources given and reviewed by the site director.",
  "credits.basedOn": ". Based on: {source}",
  "credits.videos360": "360° videos",
  "credits.videoPending": ". [Recording credit pending]",
  "credits.podcasts": "Podcasts",
  "credits.videosPlain": "Videos",
  "credits.panoramas": "360° panoramas",
  "credits.panoramaPending": ". [Credit pending]",
  "credits.pieces": "Photographs of museum pieces",
  "credits.piecesIntro": "Published with the permission of each museum and, where applicable, of the piece's owner.",
  "credits.maps": "Cartography",
  "credits.osm": "Base map © {link}, licensed under ODbL.",
  "credits.osmLink": "OpenStreetMap contributors",
  "credits.weather": "Weather and traffic",
  "credits.weatherText": "Weather forecasts: information produced by the {aemet}. Traffic incidents: Dirección General de Tráfico (DGT), via the {nap}, licensed under CC BY.",
  "credits.aemet": "Agencia Estatal de Meteorología (AEMET, Spanish State Meteorological Agency)",
  "credits.nap": "National Access Point for Traffic and Mobility",
  "credits.software": "Software",
  "credits.softwareIntro": "The app is built with free software:",
  "credits.softwareNextReact": "Next.js and React",
};

export default messages;
