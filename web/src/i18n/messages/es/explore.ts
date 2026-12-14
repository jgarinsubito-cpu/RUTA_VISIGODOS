/** Namespace "explore": Spanish reference text. Keys are stable; other locales mirror them. */
const messages = {
  "composer.title": "Preguntar a tu guía",
  "composer.inputLabel": "Tu pregunta para tu guía",
  "composer.placeholder": "Pregunta sobre la ruta o tu viaje…",
  "composer.send": "Enviar pregunta a tu guía",
  "composer.sendShort": "Enviar",
  "composer.open": "Abrir tu guía",
  "composer.suggestions": "Preguntas sugeridas",

  zone: "Zona",
  allLocalities: "Todos",
  account: "Tu cuenta y preferencias",
  "search.label": "Buscar lugares por nombre o tema",
  "search.placeholder": "Buscar lugares, temas…",
  "search.clear": "Borrar búsqueda",

  "hero.intro": "{intro} Explora a tu ritmo, crea un viaje que encaje en tu día o pregunta a tu guía, una inteligencia artificial que responde con las fuentes de la ruta.",
  "hero.createTrip": "Crear mi viaje",
  "hero.explore": "Explorar la ruta",
  "hero.introduction": "{title}: quiénes fueron los visigodos y qué hay en esta ruta",
  "hero.tripStops.one": "Tienes {count} parada en tu viaje en este dispositivo.",
  "hero.tripStops.other": "Tienes {count} paradas en tu viaje en este dispositivo.",
  "hero.viewTrip": "Ver Mi viaje",
  "hero.photoCredit": "{name} · Foto: {author}, {license}",

  themes: "Temas",
  allThemes: "Todos los temas",
  matches: "{sites} lugares y {routes} rutas coinciden",

  "empty.query": "No hay resultados para «{query}».",
  "empty.filters": "No hay resultados con estos filtros.",
  "empty.hint": "Prueba otra palabra, otra zona u otro tema.",
  clearFilters: "Borrar filtros",

  routes: "Rutas",
  viewAll: "Ver todas",
  noRoutes: "Ninguna ruta coincide con estos filtros.",

  places: "Lugares",
  "places.filtered": "{shown} de {total}",
  "places.count.one": "{count} lugar",
  "places.count.other": "{count} lugares",
  "interests.first": "Primero lo que te interesa: {themes}.",
  "interests.change": "Cambiar",
  "interests.ask": "{link} y ordenaremos los lugares para ti.",
  "interests.askLink": "Dinos qué te interesa",
  "places.otherIntro": "{intro} Cada ficha lo indica como patrimonio no visigodo.",
  noPlaces: "Ningún lugar coincide con estos filtros.",
  photoCredits: "Autoría y licencia de cada foto en su ficha.",

  "route.error": "No se pudo calcular la ruta para tu viaje. Inténtalo de nuevo.",
  "route.adapt": "Usar esta ruta en mi viaje",
  "route.ask": "Preguntar sobre esta ruta",
  "route.askPrompt": "Cuéntame sobre la ruta «{name}»",
  "route.guided": "Recorrido guiado",
  "route.car": "Modo coche",
  "route.help.pending": "Hay un cambio pendiente de revisar. Acéptalo o descártalo antes de adaptar otra ruta.",
  "route.help.following": "Tu viaje ya sigue esta ruta. Puedes volver a adaptarla con tu fecha y horario actuales.",
  "route.help.replace": "Verás antes y después: la ruta sustituiría las paradas de tu viaje actual. Nada cambia hasta que aceptes.",
  "route.help.new": "Calcularemos horarios con tu fecha y hora de inicio. Nada cambia hasta que aceptes.",
} satisfies Record<string, string>;

export default messages;
