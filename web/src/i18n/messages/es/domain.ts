/**
 * Namespace "domain": text built by the itinerary planner (domain/planner.ts) and the tailored
 * planner (domain/thematic.ts): reasons a change cannot apply and notes on a proposal. Spanish reference.
 */
const messages = {
  "planner.repeated": "{name} aparece repetido en el viaje",
  "planner.unknownSite": "Lugar desconocido: {id}",
  "planner.invalidDate": "Fecha no válida: {date}",
  "planner.tooFarWalk": "De {from} a {to} hay unos {km} km: demasiado para ir a pie. Prueba en coche.",
  "planner.alreadyInTrip": "Ya está en tu viaje",
  "planner.notInTrip": "No está en tu viaje",
  "planner.alreadyThatDay": "Ya está en ese día",
  "planner.transportChanged.car": "Transporte cambiado a coche para seguir la ruta «{route}»",
  "planner.transportChanged.walk": "Transporte cambiado a a pie para seguir la ruta «{route}»",
  "planner.routeReplaces": "La ruta sustituye las paradas actuales de tu viaje",
  "planner.planReplaces": "Este recorrido sustituye las paradas actuales de tu viaje",
  "planner.daysRemoved": "Las paradas de los días que se quitan pasan al día {day}",
  "planner.dayNotInTrip": "Ese día no está en tu viaje",
  "planner.lastNight": "La última noche no hace falta alojamiento en el plan",
  "planner.unknownService": "Servicio desconocido",
  "planner.whichActivity": "Indica qué actividad",
  "planner.nothingChosen": "No había nada elegido",

  "thematic.pace": "No cabe en el ritmo elegido",
  "thematic.days": "No cabe en los días elegidos",
} satisfies Record<string, string>;

export default messages;
