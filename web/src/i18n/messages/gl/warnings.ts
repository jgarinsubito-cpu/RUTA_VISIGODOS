/** Namespace "warnings" in Galician. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Escolle unha data para comprobar horarios",
  exampleHours: "Horario de exemplo (non verificado)",
  unknownHours: "Confirma o horario antes de ir",
  access: "Consulta a accesibilidade",
  tooFar: "Demasiado lonxe para ir a pé",
  travelEstimate: "Tempos de desprazamento aproximados (estimación, non ruta real)",
  conditional: "Segundo o horario de exemplo (non verificado), {fact}",
  wait: "Agarda ata as {time} (abre a esa hora)",
  "wait.example": "Agarda ata as {time} (abriría a esa hora segundo o horario de exemplo)",
  closedDay: "{site} pecha {weekdays}",
  "closedDay.example": "{site} pecharía {weekdays}",
  closedOnArrival: "{site} pecha ás {close} e xa estará pechado ao chegar ({arrival})",
  "closedOnArrival.example": "{site} pecharía ás {close} e xa estaría pechado ao chegar ({arrival})",
  noTime: "{site} pecha ás {close} e non dá tempo á visita",
  "noTime.example": "{site} pecharía ás {close} e non daría tempo á visita",
  pastEnd: "A visita a {site} remataría ás {departure}, despois da túa hora de fin ({end})",
  allStops: "En todas as paradas: {warning}",
};

export default messages;
