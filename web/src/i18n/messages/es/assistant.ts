/**
 * Namespace "assistant": text the assistant composes without a model (domain/assistant: local
 * composer, validator, operational sentences). Spanish reference; other locales mirror these keys.
 * Place tokens ([[site-id]]) are passed in as {place}; never translate them.
 */
const messages = {
  /** Space-separated sentence openers that may be lowercased after "Está documentado que…". */
  lowerableWords: "el la los las un una unos unas algunos algunas parte en de interpretación",
  "evidence.D": "Está documentado que {body}.",
  "evidence.I": "Según {attribution}, {body}.",
  "evidence.I.noAttribution": "Según una interpretación de la investigación, {body}.",
  "evidence.H": "Una hipótesis plantea que {body}.",
  "evidence.T": "Según la tradición, {body}.",

  "list.and": "y",
  "list.or": "o",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (patrimonio no visigodo)",
  "place.related.one": "Lugar relacionado: {places}.",
  "place.related.other": "Lugares relacionados: {places}.",

  "abstain.lead": "No consta en las fuentes aprobadas información sobre eso, así que prefiero no inventarlo.",
  "abstain.related": "{lead}\n\nLo que sí está recogido sobre {place}: {claim}",
  "abstain.examples": "{lead}\n\nPuedo contarte lo que sí recogen las fichas aprobadas, por ejemplo {examples}.",
  "abstain.askExample": "{lead}\n\nPuedes preguntarme por los lugares de la ruta, por ejemplo {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "No todo lo que preguntas consta en las fuentes aprobadas; esto es lo que sí está recogido:",
  "heritage.family": "Te lo cuento de forma sencilla:",
  "mixed.noHeritage": "Sobre la parte histórica, no consta información en las fuentes aprobadas.",

  "unsupported.parking": "aparcamiento",
  "unsupported.prices": "precios y entradas",
  "unsupported.food": "restauración",
  "unsupported.transport": "transporte público",

  "honesty.mixed":
    "Los horarios de estas paradas son de ejemplo (no verificados) o están sin verificar: confírmalos en la web oficial antes de ir.",
  "honesty.example": "Los horarios de estas paradas son de ejemplo (no verificados): confírmalos en la web oficial antes de ir.",
  "honesty.unknown": "Los horarios de estas paradas están sin verificar: confírmalos antes de ir.",

  "plan.how.car": "combinando visita a pie y trayecto en coche",
  "plan.how.walk": "a pie",
  "plan.intro": "Te propongo la ruta «{route}»: unos {duration} {how}. Paradas: {stops}.",
  "plan.introFamily": "Para una salida en familia te propongo la ruta «{route}»: unos {duration} {how}. Paradas: {stops}.",
  "plan.tight": "Puede quedarse justa para el tiempo disponible ({available}); el planificador te avisará si algo no encaja.",
  "plan.needsCar": "Esta ruta requiere coche y tu viaje está configurado a pie.",
  "plan.limitations": "A tener en cuenta: {limitations}.",
  "plan.stepFree": "Has indicado que necesitas acceso sin escalones: la accesibilidad de estas paradas está sin verificar.",
  "plan.slopes": "Has pedido evitar cuestas: no tenemos datos verificados de pendientes en este recorrido a pie.",
  "plan.relaxed": "Para ir con calma, puedes quedarte con menos paradas: el planificador recalcula las horas al quitar una.",
  "plan.otherNeeds": "También tenemos en cuenta: {needs}; no hay datos verificados de estas paradas para ello.",
  "plan.familyStory": "Con niños, en {place} hay un relato breve pensado para familias: «{title}».",
  "plan.allIn": "Ya tienes todas estas paradas en tu viaje.",
  "plan.useRoute": "Si te encaja, puedes usar esta ruta en tu viaje: verás el antes y el después antes de confirmar nada.",
  "need.low-vision": "baja visión",
  "need.hearing": "sordera o hipoacusia",
  "need.quiet": "lugares tranquilos",

  "site.visit": "{place}: visita de unos {duration}.",
  "site.approximate": "La ubicación del mapa es aproximada.",
  "site.unsupported": "No consta en los datos disponibles información sobre {topics}; consulta la web oficial.",
  "site.inTrip": "Ya está en tu viaje.",
  "site.add": "Si quieres, puedes añadirlo a tu viaje: verás cómo queda el horario antes de confirmar.",

  "travel.unsupported":
    "No consta en los datos disponibles información sobre {topics}; consulta la web oficial de cada lugar.\n\nLo que sí puedo darte son duraciones de visita, {hours} y las rutas {routes}.",
  "travel.unsupportedWithRoute":
    "No consta en los datos disponibles información sobre {topics}; consulta la web oficial de cada lugar.\n\nLo que sí puedo darte son duraciones de visita, {hours} y las rutas {routes}, por ejemplo «{route}».",
  "travel.hours.verified": "horarios comprobados donde los hay",
  "travel.hours.example": "horarios de ejemplo (no verificados)",
  "travel.routes.demo": "de demostración",
  "travel.routes.proposed.one": "propuesta",
  "travel.routes.proposed.other": "propuestas",
  "pending.mark": "pendiente de validación",
  "pending.note": "Parte de esta respuesta se apoya en fichas pendientes de validación: están señaladas en las fuentes.",
  "travel.option.car": "«{route}» (en coche, unos {duration})",
  "travel.option.walk": "«{route}» (a pie, unos {duration})",
  "travel.overview.one":
    "Puedo ayudarte a organizar la visita con una ruta {routes}: {options}.\n\nTambién puedo decirte cuánto dura la visita a cada lugar y sus {hours}. Dime cuánto tiempo tienes o qué te interesa.",
  "travel.overview.other":
    "Puedo ayudarte a organizar la visita con {count} rutas {routes}: {options}.\n\nTambién puedo decirte cuánto dura la visita a cada lugar y sus {hours}. Dime cuánto tiempo tienes o qué te interesa.",

  "prompt.stopHours": "¿Qué horarios tienen estas paradas?",

  "day.1": "lun",
  "day.2": "mar",
  "day.3": "mié",
  "day.4": "jue",
  "day.5": "vie",
  "day.6": "sáb",
  "day.7": "dom",
  "hours.windowSeparator": " y ",
  "hours.closed": "cerrado",
  "hours.unknown": "Horario: sin verificar. Consulta la web oficial antes de ir.",
  "hours.example": "Horario de ejemplo (no verificado)",
  "hours.verified": "Horario verificado",
  "hours.verifiedOn": "Horario verificado el {date}",
  "hours.alwaysOpen": "{prefix}: espacio exterior sin horario fijo; las condiciones de acceso están sin verificar.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: sin franjas registradas.",
  "access.unknown": "Accesibilidad: sin verificar.",
  "access.stepFree": "Acceso sin escalones (verificado).",
  "access.limited": "Acceso con limitaciones (verificado).",
  "access.limitedNote": "Acceso con limitaciones (verificado): {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
} satisfies Record<string, string>;

export default messages;
