/** Namespace "explore" in European Portuguese. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Perguntar ao seu guia",
  "composer.inputLabel": "A sua pergunta para o seu guia",
  "composer.placeholder": "Pergunte sobre a rota ou a sua viagem…",
  "composer.send": "Enviar pergunta ao seu guia",
  "composer.sendShort": "Enviar",
  "composer.open": "Abrir o seu guia",
  "composer.suggestions": "Perguntas sugeridas",

  zone: "Zona",
  allLocalities: "Todas",
  account: "A sua conta e preferências",
  "search.label": "Procurar locais por nome ou tema",
  "search.placeholder": "Procurar locais, temas…",
  "search.clear": "Limpar pesquisa",

  "hero.intro": "{intro} Explore ao seu ritmo, crie uma viagem que caiba no seu dia ou pergunte ao seu guia, uma inteligência artificial que responde com as fontes da rota.",
  "hero.createTrip": "Criar a minha viagem",
  "hero.explore": "Explorar a rota",
  "hero.introduction": "{title}: quem foram os visigodos e o que há nesta rota",
  "hero.tripStops.one": "Tem {count} paragem na sua viagem neste dispositivo.",
  "hero.tripStops.other": "Tem {count} paragens na sua viagem neste dispositivo.",
  "hero.viewTrip": "Ver A minha viagem",
  "hero.photoCredit": "{name} · Foto: {author}, {license}",

  themes: "Temas",
  allThemes: "Todos os temas",
  matches: "{sites} locais e {routes} rotas correspondem",

  "empty.query": "Não há resultados para «{query}».",
  "empty.filters": "Não há resultados com estes filtros.",
  "empty.hint": "Experimente outra palavra, outra zona ou outro tema.",
  clearFilters: "Limpar filtros",

  routes: "Rotas",
  viewAll: "Ver todas",
  noRoutes: "Nenhuma rota corresponde a estes filtros.",

  places: "Locais",
  "places.filtered": "{shown} de {total}",
  "places.count.one": "{count} local",
  "places.count.other": "{count} locais",
  "interests.first": "Primeiro o que lhe interessa: {themes}.",
  "interests.change": "Alterar",
  "interests.ask": "{link} e ordenaremos os locais para si.",
  "interests.askLink": "Diga-nos o que lhe interessa",
  "places.otherIntro": "{intro} Cada ficha indica-o como património não visigodo.",
  noPlaces: "Nenhum local corresponde a estes filtros.",
  photoCredits: "Autoria e licença de cada foto na respetiva ficha.",

  "route.error": "Não foi possível calcular a rota para a sua viagem. Tente novamente.",
  "route.adapt": "Usar esta rota na minha viagem",
  "route.ask": "Perguntar sobre esta rota",
  "route.askPrompt": "Fale-me da rota «{name}»",
  "route.guided": "Percurso guiado",
  "route.car": "Modo carro",
  "route.help.pending": "Há uma alteração pendente de revisão. Aceite-a ou rejeite-a antes de adaptar outra rota.",
  "route.help.following": "A sua viagem já segue esta rota. Pode voltar a adaptá-la com a data e o horário atuais.",
  "route.help.replace": "Verá o antes e o depois: a rota substituiria as paragens da sua viagem atual. Nada muda até aceitar.",
  "route.help.new": "Calcularemos horários com a sua data e hora de início. Nada muda até aceitar.",
};

export default messages;
