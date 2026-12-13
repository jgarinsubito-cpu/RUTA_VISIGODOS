/** Namespace "nearby" in French. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "Je suis près de {name}. Que puis-je y voir ?",

  "alert.region": "Alerte de proximité",
  "alert.here": "Votre guide · vous êtes ici",
  "alert.here.approximate": "Votre guide · vous êtes ici · position du lieu approximative",
  "alert.distance": "Votre guide · à {distance}",
  "alert.distance.approximate": "Votre guide · à {distance} · position du lieu approximative",
  "alert.title": "Vous êtes près de {name}",
  "alert.close": "Fermer l'alerte de proximité",
  "alert.museums": "Ce qui a été trouvé ici est aujourd'hui exposé à {museums}.",
  "alert.others.one": "Un autre lieu de l'itinéraire est proche.",
  "alert.others.other": "{count} autres lieux de l'itinéraire sont proches.",
  "alert.map": "Les voir sur la carte",
  "alert.ask": "Dites-moi ce qu'il y a",
  "alert.view": "Voir la fiche",
  "alert.mute": "Ne plus signaler ce lieu",

  "status.off": "Désactivées.",
  "status.paused": "En pause jusqu'à ce que vous les réactiviez sur cet appareil.",
  "status.denied": "Le navigateur ne permet pas d'utiliser votre position. Autorisez-la pour ce site dans les réglages du navigateur.",
  "status.unavailable": "Cet appareil ne peut pas nous donner votre position pour le moment.",
  "status.locating": "Recherche de votre position…",
  "status.on": "Activées. Je vous préviendrai quand vous passerez à proximité.",
  "status.tour": "En pause pendant la visite guidée : la visite vous signale chaque étape.",

  "control.label.on": "Alertes de proximité : activées",
  "control.label.paused": "Alertes de proximité : en pause",
  "control.label.off": "Alertes de proximité : désactivées",
  "control.pill.on": "Alertes de proximité : oui",
  "control.pill.off": "M'alerter à proximité",
  "control.title": "Alertes de proximité",
  "control.intro": "Avec l'appli ouverte, je vous préviens quand vous passez près d'un lieu de l'itinéraire.",
  "control.switch": "M'alerter près des lieux",
  "control.resume": "Réactiver les alertes",
  "control.legend": "Lieux à signaler",
  "control.visigothic": "Lieux wisigoths",
  "control.other": "Autre patrimoine de l'itinéraire",
  "control.otherHint": "Signalé comme « Patrimoine non wisigoth ».",
  "control.muted.one": "Vous avez mis {count} lieu en sourdine.",
  "control.muted.other": "Vous avez mis {count} lieux en sourdine.",
  "control.unmute": "Signaler à nouveau",
  "control.privacy": "Votre position n'est utilisée que sur cet appareil et n'est pas enregistrée. Écran verrouillé ou appli fermée, il n'y a pas d'alertes.",
  "control.privacyLink": "Confidentialité",
};

export default messages;
