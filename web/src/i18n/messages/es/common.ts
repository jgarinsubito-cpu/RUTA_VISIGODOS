/**
 * Namespace "common": words shared across the app (evidence levels, content fallback notes,
 * weekdays, language switcher). Spanish is the reference; other locales mirror these keys.
 */
const messages = {
  "evidence.label": "Nivel de evidencia:",
  "evidence.D": "Documentado",
  "evidence.I": "Interpretación",
  "evidence.H": "Hipótesis",
  "evidence.T": "Tradición",
  "evidence.D.description": "Respaldado por fuentes documentales o arqueológicas.",
  "evidence.I.description": "Lectura de especialistas; se indica de quién es la interpretación.",
  "evidence.H.description": "Propuesta plausible todavía no confirmada.",
  "evidence.T.description": "Relato transmitido por la tradición, sin respaldo documental.",
  "evidence.attribution": "según {name}",
  "evidence.legend": "¿Qué significan las etiquetas?",

  "content.untranslated": "Sin traducir: se muestra el texto original en español.",
  "content.untranslatedShort": "Sin traducir (en español)",
  "content.machine": "Traducción automática: puede contener errores. El original en español es la referencia.",

  "weekday.short.1": "Lun",
  "weekday.short.2": "Mar",
  "weekday.short.3": "Mié",
  "weekday.short.4": "Jue",
  "weekday.short.5": "Vie",
  "weekday.short.6": "Sáb",
  "weekday.short.7": "Dom",
  "weekday.long.1": "lunes",
  "weekday.long.2": "martes",
  "weekday.long.3": "miércoles",
  "weekday.long.4": "jueves",
  "weekday.long.5": "viernes",
  "weekday.long.6": "sábado",
  "weekday.long.7": "domingo",
  "weekday.plural.1": "los lunes",
  "weekday.plural.2": "los martes",
  "weekday.plural.3": "los miércoles",
  "weekday.plural.4": "los jueves",
  "weekday.plural.5": "los viernes",
  "weekday.plural.6": "los sábados",
  "weekday.plural.7": "los domingos",

  "language.label": "Idioma",

  close: "Cerrar",
  back: "Volver",
  loading: "Cargando…",
} satisfies Record<string, string>;

export default messages;
