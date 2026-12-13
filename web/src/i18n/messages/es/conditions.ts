/**
 * Namespace "conditions": weather and traffic advisories for a dated trip (domain/conditions.ts),
 * "Tiempo y tráfico" in Mi viaje and the assistant's alert. Spanish reference.
 */
const messages = {
  // Traffic incident types (DGT DATEX II).
  "incident.accident": "Accidente",
  "incident.works": "Obras",
  "incident.restriction": "Restricción de circulación",
  "incident.congestion": "Retenciones",
  "incident.road": "Estado de la carretera",
  "incident.obstacle": "Obstáculo en la vía",
  "incident.other": "Incidencia",

  "names.others": "{count} lugares más",
  between: "entre las {from} y las {to}",

  "rain.title": "Posible lluvia en {where} ({value} %)",
  "rain.detail": "Probabilidad de lluvia del {value} % {when}, mientras visitas al aire libre {names}.",
  "storm.title": "Posibles tormentas en {where} ({value} %)",
  "storm.detail": "Probabilidad de tormenta del {value} % {when}. En el campo y en lugares altos, busca refugio si oyes truenos. Afecta a {names}.",
  "heat.title": "Calor en {where}: hasta {value} °C",
  "heat.detail": "Las horas centrales del día en {names} serán calurosas. Lleva agua y gorra, y deja la sombra o los museos para la tarde.",
  "frost.title": "Helada a primera hora en {where} ({value} °C)",
  "frost.detail": "Mínima de {value} °C. Cuidado con el suelo helado en {names}.",
  "wind.title": "Rachas de viento en {where} ({value} km/h)",
  "wind.detail": "Rachas de hasta {value} km/h. En {names}, aléjate de muros en ruina y de árboles.",
  "source.aemet": "Fuente: AEMET",
  "source.aemetIssued": "Fuente: AEMET, previsión de las {time}",

  "traffic.onRoad": "{label} en la {road}",
  "traffic.near": "cerca de {names}",
  "traffic.onTheWay": "en el camino entre dos paradas de tu viaje",
  "traffic.detail": "{title}, {where}.",
  "traffic.until": "Previsto hasta el {date}.",
  "traffic.dateTime": "{day}/{month} a las {time}",
  "source.dgt": "Fuente: DGT",
  "source.dgtAt": "Fuente: DGT, consultado a las {time}",

  // Rain proposal.
  "why.outdoorFirst": "Los lugares al aire libre pasan antes, y los museos quedan para las horas con más probabilidad de lluvia.",
  "why.indoorFirst": "Los museos pasan antes, y los lugares al aire libre quedan para las horas más secas.",
  "why.swapDays": "Se intercambian los días {a} y {b}, para hacer el campo el día más seco.",
  "why.note": "Para evitar la lluvia (previsión de AEMET): {why}",

  // "Tiempo y tráfico" in Mi viaje.
  "kind.rain": "Lluvia",
  "kind.storm": "Tormenta",
  "kind.heat": "Calor",
  "kind.frost": "Helada",
  "kind.wind": "Viento",
  "kind.traffic": "Tráfico",
  "severity.warning": "Aviso",
  "severity.info": "A tener en cuenta",
  dayDate: "Día {day}, {date}",
  title: "Tiempo y tráfico",
  tooEarly: "La previsión del tiempo llega una semana antes. Vuelve a mirar desde el {date}.",
  loading: "Consultando el tiempo y el tráfico…",
  error: "No he podido consultar el tiempo ni el tráfico. Lo intentaré de nuevo en unos minutos.",
  "unavailable.both": "Ahora no puedo consultar el tiempo ni el tráfico.",
  "none.traffic": "Sin avisos de tráfico para tu viaje.",
  "none.weather": "Sin avisos de tiempo para tu viaje.",
  "none.all": "Sin avisos para tu viaje: ni lluvia ni incidencias de tráfico previstas cerca de tus paradas.",
  "unavailable.weather": "Ahora no puedo consultar el tiempo.",
  "unavailable.traffic": "Ahora no puedo consultar el tráfico.",
  "proposal.offer": "Puedo reordenar tu viaje para que los lugares al aire libre queden en las horas más secas.",
  "proposal.see": "Ver el cambio propuesto",
  disclaimer: "Previsiones, no certezas: revísalas antes de salir. Para el tráfico en tiempo real, usa tu app de mapas.",

  // Assistant's alert, anywhere in the app.
  "alert.region": "Aviso de tu guía sobre tu viaje",
  "alert.from": "Tu guía · aviso para tu viaje",
  "alert.close": "Cerrar aviso",
  "alert.seeChange": "Ver el cambio que propongo",
  "alert.seeTrip": "Ver en Mi viaje",
} satisfies Record<string, string>;

export default messages;
