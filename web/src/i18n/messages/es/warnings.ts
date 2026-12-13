/** Namespace "warnings": stop warnings rendered by domain/warnings.ts. Spanish reference. */
const messages = {
  noDate: "Elige una fecha para comprobar horarios",
  exampleHours: "Horario de ejemplo (no verificado)",
  unknownHours: "Confirma el horario antes de ir",
  access: "Consulta la accesibilidad",
  tooFar: "Demasiado lejos para ir a pie",
  travelEstimate: "Tiempos de desplazamiento aproximados (estimación, no ruta real)",
  conditional: "Según el horario de ejemplo (no verificado), {fact}",
  wait: "Espera hasta las {time} (abre a esa hora)",
  "wait.example": "Espera hasta las {time} (abriría a esa hora según el horario de ejemplo)",
  closedDay: "{site} cierra {weekdays}",
  "closedDay.example": "{site} cerraría {weekdays}",
  closedOnArrival: "{site} cierra a las {close} y ya estará cerrado al llegar ({arrival})",
  "closedOnArrival.example": "{site} cerraría a las {close} y ya estaría cerrado al llegar ({arrival})",
  noTime: "{site} cierra a las {close} y no da tiempo a la visita",
  "noTime.example": "{site} cerraría a las {close} y no daría tiempo a la visita",
  pastEnd: "La visita a {site} terminaría a las {departure}, después de tu hora de fin ({end})",
  allStops: "En todas las paradas: {warning}",
} satisfies Record<string, string>;

export default messages;
