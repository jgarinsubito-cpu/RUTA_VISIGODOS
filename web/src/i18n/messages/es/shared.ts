/** Namespace "shared": shared visitor components (cards, badges, gallery, hours). Spanish reference. */
const messages = {
  newTab: "(abre en otra pestaña)",

  "carousel.previous": "{label}: ver anteriores",
  "carousel.next": "{label}: ver más",

  "certainty.excavated": "Excavado",
  "certainty.restored": "Restituido",
  "certainty.hypothesis": "Hipótesis",
  "certainty.geophysical": "Huella geofísica",
  "certainty.excavated.description": "Lo que se ha encontrado en la excavación, tal como está.",
  "certainty.restored.description": "Completado a partir de restos excavados y de paralelos conocidos.",
  "certainty.hypothesis.description": "Una propuesta de cómo pudo ser; no hay restos que la confirmen.",
  "certainty.geophysical.description": "La planta que detectó la prospección bajo tierra, sin excavar.",
  "certainty.legend": "¿Qué significan los sellos?",

  "claim.source": "Fuente:",
  "claim.page": "p. {page}",
  "claim.basis": "En qué se basa",

  "date.legend": "Fecha",
  "date.none": "Sin fecha",
  "date.today": "Hoy",
  "date.tomorrow": "Mañana",
  "date.other": "Otra fecha",
  "date.otherButton": "Otra fecha…",

  "demo.badge": "Demo",
  "demo.title": "Contenido de demostración pendiente de validación",
  "demo.srSuffix": "· pendiente de validación",
  nonVisigothic: "Patrimonio no visigodo",

  "notice.undo": "Deshacer",
  "notice.close": "Cerrar aviso",

  "piece.provenance": "Procedencia:",
  "piece.foundHere": "Se halló aquí. Hoy está en {museum}.",
  "piece.claims": "Lo que sabemos de {name}",
  "piece.label": "Cartela del museo",

  "route.meta.one": "{transport} · Aprox. {duration} · {count} parada",
  "route.meta.other": "{transport} · Aprox. {duration} · {count} paradas",
  "route.view": "Ver ruta",

  "site.interest": "Te interesa: {themes}",
  "site.inTrip": "En tu viaje · {time}",
  "site.saved": "Guardado",
  "site.visit": "Visita aprox. {duration}",

  "image.placeholder": "Imagen provisional de {name}",
  "image.photoCredit": "Foto: {author} · {license}",
  "image.provisional": "Imagen provisional",
  "image.provisionalCredit": "Imagen provisional · {credit}",

  "hours.verifiedOn": "Horario verificado el {date}",
  "hours.verified": "Horario verificado",
  "hours.example": "Horario de ejemplo (no verificado)",
  "hours.unknown": "Consultar antes de ir",
  "hours.everyDay": "Todos los días",
  "hours.freeOutdoor": "Acceso libre (espacio exterior)",
  "hours.free": "Acceso libre",
  "hours.closed": "Cerrado",
  "hours.noData": "Sin datos",
  "hours.windowSeparator": " y ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "Consultar",
  "access.stepFree": "Accesible sin escalones (verificado)",
  "access.barriers": "Con escalones o barreras (verificado)",
  "access.seeNote": "Verificado: consulta la nota",
  "certainty.interpretive": "Modelo de interpretación",
  "certainty.interpretive.description": "Una pieza de museo modelada a partir de fotografías. Solo el frente es fiel; el relieve, el grosor, el reverso y la escala son aproximados.",
  "demo.full": "Demo · pendiente de validación",
  "claim.pending": "Pendiente de validación",
  downloaded: "Descargado en este dispositivo",
  "lightbox.count": "Foto {current} de {total}",
  "lightbox.single": "Foto ampliada",
  "lightbox.close": "Cerrar",
  "lightbox.previous": "Foto anterior",
  "lightbox.next": "Foto siguiente",
  "lightbox.zoom": "Ampliar la foto: {alt}",
} satisfies Record<string, string>;

export default messages;
