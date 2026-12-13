/** Namespace "warnings" in European Portuguese. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Escolha uma data para verificar horários",
  exampleHours: "Horário de exemplo (não verificado)",
  unknownHours: "Confirme o horário antes de ir",
  access: "Consulte a acessibilidade",
  tooFar: "Demasiado longe para ir a pé",
  travelEstimate: "Tempos de deslocação aproximados (estimativa, não percurso real)",
  conditional: "Segundo o horário de exemplo (não verificado), {fact}",
  wait: "Espere até às {time} (abre a essa hora)",
  "wait.example": "Espere até às {time} (abriria a essa hora segundo o horário de exemplo)",
  closedDay: "{site} fecha {weekdays}",
  "closedDay.example": "{site} fecharia {weekdays}",
  closedOnArrival: "{site} fecha às {close} e já estará fechado à chegada ({arrival})",
  "closedOnArrival.example": "{site} fecharia às {close} e já estaria fechado à chegada ({arrival})",
  noTime: "{site} fecha às {close} e não há tempo para a visita",
  "noTime.example": "{site} fecharia às {close} e não haveria tempo para a visita",
  pastEnd: "A visita a {site} terminaria às {departure}, depois da sua hora de fim ({end})",
  allStops: "Em todas as paragens: {warning}",
};

export default messages;
