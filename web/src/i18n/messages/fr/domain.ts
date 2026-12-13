/** Namespace "domain" in French. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} apparaît plusieurs fois dans le voyage",
  "planner.unknownSite": "Lieu inconnu : {id}",
  "planner.invalidDate": "Date non valide : {date}",
  "planner.tooFarWalk": "De {from} à {to}, il y a environ {km} km : trop pour y aller à pied. Essayez en voiture.",
  "planner.alreadyInTrip": "Déjà dans votre voyage",
  "planner.notInTrip": "N'est pas dans votre voyage",
  "planner.alreadyThatDay": "Déjà prévu ce jour-là",
  "planner.transportChanged.car": "Transport changé en voiture pour suivre l'itinéraire « {route} »",
  "planner.transportChanged.walk": "Transport changé en à pied pour suivre l'itinéraire « {route} »",
  "planner.routeReplaces": "L'itinéraire remplace les étapes actuelles de votre voyage",
  "planner.planReplaces": "Ce parcours remplace les étapes actuelles de votre voyage",
  "planner.daysRemoved": "Les étapes des jours supprimés passent au jour {day}",
  "planner.dayNotInTrip": "Ce jour ne fait pas partie de votre voyage",
  "planner.lastNight": "La dernière nuit, pas besoin d'hébergement dans le programme",
  "planner.unknownService": "Service inconnu",
  "planner.whichActivity": "Indiquez quelle activité",
  "planner.nothingChosen": "Rien n'avait été choisi",

  "thematic.pace": "Ne tient pas dans le rythme choisi",
  "thematic.days": "Ne tient pas dans les jours choisis",
};

export default messages;
