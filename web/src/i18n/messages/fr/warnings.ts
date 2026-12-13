/** Namespace "warnings" in French. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Choisissez une date pour vérifier les horaires",
  exampleHours: "Horaires d'exemple (non vérifiés)",
  unknownHours: "Vérifiez les horaires avant la visite",
  access: "Renseignez-vous sur l’accessibilité",
  tooFar: "Trop loin pour y aller à pied",
  travelEstimate: "Temps de trajet approximatifs (estimation, pas un itinéraire réel)",
  conditional: "D'après les horaires d'exemple (non vérifiés), {fact}",
  wait: "Attendez jusqu'à {time} (ouverture à cette heure-là)",
  "wait.example": "Attendez jusqu'à {time} (ouverture prévue à cette heure-là d'après les horaires d'exemple)",
  closedDay: "{site} est fermé {weekdays}",
  "closedDay.example": "{site} serait fermé {weekdays}",
  closedOnArrival: "{site} ferme à {close} et sera déjà fermé à votre arrivée ({arrival})",
  "closedOnArrival.example": "{site} fermerait à {close} et serait déjà fermé à votre arrivée ({arrival})",
  noTime: "{site} ferme à {close} et il n'y a pas le temps de faire la visite",
  "noTime.example": "{site} fermerait à {close} et il n'y aurait pas le temps de faire la visite",
  pastEnd: "La visite de {site} se terminerait à {departure}, après votre heure de fin ({end})",
  allStops: "À toutes les étapes : {warning}",
};

export default messages;
