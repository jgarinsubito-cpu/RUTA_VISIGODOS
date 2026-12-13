/** Namespace "planner" in French. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Organisez votre parcours",
  "meta.description": "Un parcours sur mesure dans la Toledo wisigothique : choisissez thèmes, jours et rythme, et ajoutez où manger, dormir et louer une voiture.",

  eyebrow: "Planificateur",
  title: "Organisez votre parcours",
  intro:
    "Choisissez ce qui vous intéresse et le temps dont vous disposez. Nous ordonnons les lieux pour que l'histoire se comprenne et que les trajets soient courts. Ensuite, dans Mon voyage, vous choisissez où manger, dormir et louer une voiture.",
  readyMade: "Vous préférez un parcours tout prêt ?",
  seeRoutes: "Voir les itinéraires proposés",

  themes: "Qu'est-ce qui vous intéresse ?",
  themesHint: "Si vous n'en choisissez aucun, tous les lieux wisigoths sont inclus.",
  days: "Combien de jours ?",
  "dayCount.one": "{count} jour",
  "dayCount.other": "{count} jours",
  firstDay: "Premier jour",
  dateHint: "Avec une date, nous vérifions ce qui est ouvert chaque jour.",
  from: "De",
  to: "À",
  startTown: "Vous commencez à",
  timeError: "L'heure de fin doit être postérieure à l'heure de début.",
  transport: "Comment vous déplacez-vous ?",
  "transport.walk": "À pied",
  "transport.car": "En voiture",
  pace: "Rythme",
  "pace.relaxed": "Tranquille",
  "pace.relaxed.hint": "Environ 5 heures de visites par jour",
  "pace.balanced": "Équilibré",
  "pace.balanced.hint": "Environ 7 heures par jour",
  "pace.full": "Intense",
  "pace.full.hint": "Toute la plage horaire",
  paceNote: "{hint}, sans compter le repas.",
  profile: "Vous voyagez",
  "profile.general": "Grand public",
  "profile.family": "En famille",
  "profile.expert": "Expert",
  includeOther: "Inclure le patrimoine non wisigoth des mêmes thèmes",
  stepFree: "J'ai besoin d'un accès de plain-pied",

  preview: "Votre parcours",
  noMatch: "Aucun lieu ne correspond à ces thèmes. Essayez-en d'autres ou incluez le patrimoine non wisigoth.",
  adjust: "Ajustez les options pour voir le parcours.",
  day: "Jour {day}",
  freeDay: "Libre : il ne reste aucun lieu qui convienne.",
  lunchNote: "Chaque jour comprend une heure pour déjeuner entre 13 h et 15 h. Vous verrez les horaires exacts lors de la vérification.",
  leftovers: "Ne tiennent pas : {places}. Essayez avec plus de jours ou un rythme plus intense.",
  "leftoversNote.one": "Ne tiennent pas dans la journée : {places}. Essayez avec plus de jours ou un rythme plus intense.",
  "leftoversNote.other": "Ne tiennent pas dans les {count} jours : {places}. Essayez avec plus de jours ou un rythme plus intense.",
  propose: "Vérifier et ajouter à mon voyage",
  replaces: "Remplacera les étapes actuelles de votre voyage ; vous le verrez avant d'accepter.",
  goToTrip: "Aller dans Mon voyage et choisir où manger et dormir",
};

export default messages;
