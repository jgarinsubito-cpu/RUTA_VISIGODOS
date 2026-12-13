/**
 * Namespace "services": complementary services (domain/services.ts ranking reasons and public
 * ranking criteria, the /servicios directory, service cards and the services of Mi viaje). Spanish reference.
 */
const messages = {
  "meta.title": "Servicios",
  "meta.description": "Dónde comer, dormir, alquilar un coche, visitas guiadas y otros servicios en la ruta visigoda de Toledo.",

  // Public ranking criteria (Reglamento (UE) 2019/1150), in order.
  "ranking.1": "Primero, los servicios vinculados a un lugar de tu recorrido de ese día (la visita guiada del yacimiento, el restaurante junto a él).",
  "ranking.2":
    "Después, los que según su horario comprobado abren a la hora en que los necesitas. Los que no tienen horario comprobado van detrás y los cerrados no aparecen.",
  "ranking.3": "Si viajas en familia o necesitas acceso sin escalones, antes los que lo cumplen.",
  "ranking.4": "Por último, la distancia a donde estarás en ese momento.",
  "ranking.5": "Patrocinar o estar adherido a la red no cambia este orden. Lo patrocinado se rotula como tal.",

  // Why a service appears (ranking reasons).
  "reason.linked": "Vinculado a {sites}",
  "reason.open": "Abierto a esa hora según su horario comprobado",
  "reason.family": "Adecuado para familias",
  "reason.stepFree": "Acceso sin escalones comprobado",
  "reason.meters": "A {m} m",
  "reason.km": "A unos {km} km",

  // Where the visitor will be when a slot comes.
  "where.near": "cerca de {site}",
  "where.after": "después de {site}",
  "where.overnight": "para empezar el día {day} en {town}",
  "where.car": "para el recorrido, cerca de {town}",
  "when.lunch": "Hacia las {time}, {where}.",
  "when.other": "{where}.",

  // Service card.
  "card.example": "Ejemplo",
  "card.exampleTitle": "Servicio de ejemplo: no es una empresa real",
  "card.exampleSr": ": no es una empresa real",
  "card.sponsored": "Patrocinado",
  "card.sponsoredTitle": "Visibilidad pagada: no cambia el orden",
  "card.exampleBadge": "Ejemplo: no es una empresa real",
  "card.sponsoredBadge": "Patrocinado · Visibilidad pagada: no cambia el orden",
  "card.checked.demo": "Ejemplo para probar el planificador: no es una empresa real.",
  "card.checked.never": "Datos sin comprobar con la empresa: confírmalos antes de ir.",
  "card.checked.stale": "Datos comprobados el {date}, hace más de 90 días: pueden haber cambiado.",
  "card.checked.ok": "Datos comprobados con la empresa el {date}.",
  "card.price.1": "Precio económico",
  "card.price.2": "Precio medio",
  "card.price.3": "Precio alto",
  "card.price.4": "Precio muy alto",
  "card.reasons": "Por qué aparece aquí",
  "card.price": "Precio",
  "card.hours": "Horario",
  "card.booking": "Reserva",
  "card.bookable": "Admite reserva previa, con la propia empresa",
  "card.notBookable": "Sin reserva",
  "card.address": "Dirección",
  "card.book": "Reservar",
  "card.bookSr": " en la web de {name} (se abre en otra pestaña)",
  "card.call": "Llamar",
  "card.callSr": " a {name}",
  "card.web": "Web",
  "card.webSr": " de {name} (se abre en otra pestaña)",
  "card.email": "Correo",
  "card.emailSr": " a {name}",

  // /servicios directory.
  "directory.eyebrow": "Servicios",
  "directory.title": "Comer, dormir y moverse por la ruta",
  "directory.intro": "Empresas de la red en Toledo y su territorio. Para añadirlas a tu viaje en el momento adecuado, organiza tu recorrido y elígelas día a día en",
  "directory.introLink": "Mi viaje",
  "directory.examples":
    "Los servicios marcados como «Ejemplo» sirven para probar el planificador: no son empresas reales. Se sustituirán por las empresas que se adhieran a la red.",
  "directory.empty": "Todavía no hay empresas adheridas en la red.",
  "directory.googleOnly": "Restaurantes, alojamientos, aparcamientos y farmacias cerca de cada lugar de la ruta, según Google Maps.",
  "directory.googleNote": "Los resultados de {link} no siguen estos criterios: el orden lo pone Google.",
  "directory.type": "Tipo",
  "directory.allTypes": "Todos",
  "directory.town": "Localidad",
  "directory.allTowns": "Todas",
  "directory.none": "No hay servicios de ese tipo en esa localidad.",
  "directory.rankingTitle": "Cómo ordenamos los servicios",
  "directory.rankingIntro":
    "Estos criterios valen para las empresas de la red. Cuando el planificador te propone dónde comer, dormir o qué visita guiada hacer, los sigue en este orden:",
  "directory.neverSponsored":
    "Los contenidos sobre el patrimonio (relatos, fichas, audios y respuestas de tu guía) nunca se patrocinan. Los datos de cada empresa llevan la fecha en que se comprobaron con ella; la app no reserva ni cobra: reservas directamente con cada empresa.",
  "directory.join": "¿Tienes una empresa en la ruta y quieres aparecer? Cualquier empresa que cumpla las condiciones puede adherirse: escribe a",

  // Services in Mi viaje.
  "trip.title": "Servicios para tu viaje",
  "trip.intro": "Dónde comer, dormir, alquilar un coche y qué visitas guiadas hay en tus paradas. La app no reserva ni cobra: reservas con cada empresa.",
  "trip.howWeOrder": "Cómo ordenamos los servicios",
  "trip.yourDay": "Tu día",
  "trip.day": "Día {day}",
  "slot.lunch": "Dónde comer",
  "slot.overnight": "Dónde dormir",
  "slot.car": "Alquiler de coche",
  "slot.label": "{slot}, día {day}",
  "choose.lunch": "Comer aquí",
  "choose.overnight": "Dormir aquí",
  "choose.car": "Elegir este coche",
  "choose.activity": "Añadir al día",
  "trip.removeFromTrip": "Quitar del viaje",
  "trip.removeFromDay": "Quitar del día",
  "trip.otherOptions": "Ver otras opciones ({count})",
  "trip.noneHere": "Todavía no hay empresas de la red para esto en la zona.",
  "trip.activitiesLabel": "Visitas guiadas y experiencias, día {day}",
  "trip.activitiesTitle": "Visitas guiadas y experiencias en tus paradas",
  "trip.nearby": "Cerca de tus paradas: aparcamiento, cafeterías, turismo ({count})",
  "nearby.cat.comer": "Comer",
  "nearby.cat.dormir": "Dormir",
  "nearby.cat.aparcar": "Aparcar",
  "nearby.cat.farmacia": "Farmacia",
  "nearby.link.comer": "Restaurantes",
  "nearby.link.dormir": "Alojamiento",
  "nearby.link.aparcar": "Aparcamientos",
  "nearby.link.farmacia": "Farmacias",
  "nearby.query.comer": "restaurantes",
  "nearby.query.dormir": "alojamiento",
  "nearby.query.aparcar": "aparcamiento",
  "nearby.query.farmacia": "farmacia",
  "nearby.search": "{category} cerca de {name}, {town}",
  "nearbyFinder.title": "Servicios cercanos, según Google Maps",
  "nearbyFinder.introNetwork":
    "Restaurantes, alojamientos, aparcamientos y farmacias cerca de cada lugar de la ruta. No son empresas de la red: los muestra Google Maps, que también decide el orden, del más cercano al más lejano. «Cómo ordenamos los servicios» vale solo para las empresas de la red.",
  "nearbyFinder.intro": "Elige un lugar de la ruta y qué buscar. Google Maps muestra los resultados y decide su orden, del más cercano al más lejano.",
} satisfies Record<string, string>;

export default messages;
