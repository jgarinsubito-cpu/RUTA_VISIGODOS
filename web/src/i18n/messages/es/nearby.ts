/**
 * Namespace "nearby": proximity alerts (components/nearby). Spanish reference text. Keys are
 * stable; other locales mirror them.
 */
const messages = {
  question: "Estoy cerca de {name}. ¿Qué puedo ver allí?",

  "alert.region": "Aviso de cercanía",
  "alert.here": "Tu guía · estás aquí",
  "alert.here.approximate": "Tu guía · estás aquí · posición del lugar aproximada",
  "alert.distance": "Tu guía · a {distance}",
  "alert.distance.approximate": "Tu guía · a {distance} · posición del lugar aproximada",
  "alert.title": "Estás cerca de {name}",
  "alert.close": "Cerrar aviso de cercanía",
  "alert.museums": "Lo que se halló aquí se expone hoy en {museums}.",
  "alert.others.one": "Hay otro lugar de la ruta cerca.",
  "alert.others.other": "Hay {count} lugares más de la ruta cerca.",
  "alert.map": "Verlos en el mapa",
  "alert.ask": "Cuéntame qué hay",
  "alert.view": "Ver la ficha",
  "alert.mute": "No avisar de este lugar",

  "status.off": "Desactivados.",
  "status.paused": "En pausa hasta que los reanudes en este dispositivo.",
  "status.denied": "El navegador no deja usar tu ubicación. Permítela para este sitio en los ajustes del navegador.",
  "status.unavailable": "Este dispositivo no puede darnos tu ubicación ahora.",
  "status.locating": "Buscando tu ubicación…",
  "status.on": "Activados. Te avisaré cuando pases cerca.",
  "status.tour": "En pausa durante el recorrido guiado: el recorrido te avisa de cada parada.",

  "control.label.on": "Avisos de cercanía: activados",
  "control.label.paused": "Avisos de cercanía: en pausa",
  "control.label.off": "Avisos de cercanía: desactivados",
  "control.pill.on": "Avisos de cercanía: sí",
  "control.pill.off": "Avisarme cerca",
  "control.title": "Avisos de cercanía",
  "control.intro": "Con la app abierta, te aviso cuando pases cerca de un lugar de la ruta.",
  "control.switch": "Avisarme cerca de lugares",
  "control.resume": "Reanudar los avisos",
  "control.legend": "De qué lugares avisar",
  "control.visigothic": "Lugares visigodos",
  "control.other": "Otro patrimonio de la ruta",
  "control.otherHint": "Marcado como «Patrimonio no visigodo».",
  "control.muted.one": "Has silenciado {count} lugar.",
  "control.muted.other": "Has silenciado {count} lugares.",
  "control.unmute": "Volver a avisar",
  "control.privacy": "Tu ubicación se usa solo en este dispositivo y no se guarda. Con la pantalla bloqueada o la app cerrada no hay avisos.",
  "control.privacyLink": "Privacidad",
} satisfies Record<string, string>;

export default messages;
