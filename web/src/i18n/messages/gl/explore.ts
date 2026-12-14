/** Namespace "explore" in Galician. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Preguntarlle á túa guía",
  "composer.inputLabel": "A túa pregunta para a túa guía",
  "composer.placeholder": "Pregunta sobre a ruta ou a túa viaxe…",
  "composer.send": "Enviar pregunta á túa guía",
  "composer.sendShort": "Enviar",
  "composer.open": "Abrir a túa guía",
  "composer.suggestions": "Preguntas suxeridas",

  zone: "Zona",
  allLocalities: "Todos",
  account: "A túa conta e preferencias",
  "search.label": "Buscar lugares por nome ou tema",
  "search.placeholder": "Buscar lugares, temas…",
  "search.clear": "Borrar a busca",

  "hero.intro": "{intro} Explora ao teu ritmo, crea unha viaxe que encaixe no teu día ou pregúntalle á túa guía, unha intelixencia artificial que responde coas fontes da ruta.",
  "hero.createTrip": "Crear a miña viaxe",
  "hero.explore": "Explorar a ruta",
  "hero.introduction": "{title}: quen foron os visigodos e que hai nesta ruta",
  "hero.tripStops.one": "Tes {count} parada na túa viaxe neste dispositivo.",
  "hero.tripStops.other": "Tes {count} paradas na túa viaxe neste dispositivo.",
  "hero.viewTrip": "Ver A miña viaxe",
  "hero.photoCredit": "{name} · Foto: {author}, {license}",

  themes: "Temas",
  allThemes: "Todos os temas",
  matches: "{sites} lugares e {routes} rutas coinciden",

  "empty.query": "Non hai resultados para «{query}».",
  "empty.filters": "Non hai resultados con estes filtros.",
  "empty.hint": "Proba outra palabra, outra zona ou outro tema.",
  clearFilters: "Borrar filtros",

  routes: "Rutas",
  viewAll: "Ver todas",
  noRoutes: "Ningunha ruta coincide con estes filtros.",

  places: "Lugares",
  "places.filtered": "{shown} de {total}",
  "places.count.one": "{count} lugar",
  "places.count.other": "{count} lugares",
  "interests.first": "Primeiro o que che interesa: {themes}.",
  "interests.change": "Cambiar",
  "interests.ask": "{link} e ordenaremos os lugares para ti.",
  "interests.askLink": "Dinos que che interesa",
  "places.otherIntro": "{intro} Cada ficha indícao como patrimonio non visigodo.",
  noPlaces: "Ningún lugar coincide con estes filtros.",
  photoCredits: "Autoría e licenza de cada foto na súa ficha.",

  "route.error": "Non se puido calcular a ruta para a túa viaxe. Téntao de novo.",
  "route.adapt": "Usar esta ruta na miña viaxe",
  "route.ask": "Preguntar sobre esta ruta",
  "route.askPrompt": "Cóntame sobre a ruta «{name}»",
  "route.guided": "Percorrido guiado",
  "route.car": "Modo coche",
  "route.help.pending": "Hai un cambio pendente de revisar. Acéptao ou descártao antes de adaptar outra ruta.",
  "route.help.following": "A túa viaxe xa segue esta ruta. Podes volver adaptala coa túa data e horario actuais.",
  "route.help.replace": "Verás o antes e o despois: a ruta substituiría as paradas da túa viaxe actual. Nada cambia ata que aceptes.",
  "route.help.new": "Calcularemos horarios coa túa data e hora de inicio. Nada cambia ata que aceptes.",
};

export default messages;
