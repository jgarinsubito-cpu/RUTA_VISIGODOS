/**
 * Namespace "assistant" in European Portuguese: text the assistant composes without a model.
 * Mirrors es/assistant.ts key for key. Place tokens ([[site-id]]) are passed in as {place}; never translated.
 */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  /** Space-separated sentence openers that may be lowercased after "Está documentado que…". */
  lowerableWords: "o a os as um uma uns umas alguns algumas parte em de interpretação",
  "evidence.D": "Está documentado que {body}.",
  "evidence.I": "Segundo {attribution}, {body}.",
  "evidence.I.noAttribution": "Segundo uma interpretação da investigação, {body}.",
  "evidence.H": "Uma hipótese propõe que {body}.",
  "evidence.T": "Segundo a tradição, {body}.",

  "list.and": "e",
  "list.or": "ou",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (património não visigodo)",
  "place.related.one": "Local relacionado: {places}.",
  "place.related.other": "Locais relacionados: {places}.",

  "abstain.lead": "Não consta nas fontes aprovadas informação sobre isso, por isso prefiro não a inventar.",
  "abstain.related": "{lead}\n\nO que está registado sobre {place}: {claim}",
  "abstain.examples": "{lead}\n\nPosso contar-lhe o que as fichas aprovadas registam, por exemplo {examples}.",
  "abstain.askExample": "{lead}\n\nPode perguntar-me pelos locais da rota, por exemplo {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "Nem tudo o que pergunta consta nas fontes aprovadas; isto é o que está registado:",
  "heritage.family": "Conto-lhe de forma simples:",
  "mixed.noHeritage": "Sobre a parte histórica, não consta informação nas fontes aprovadas.",

  "unsupported.parking": "estacionamento",
  "unsupported.prices": "preços e bilhetes",
  "unsupported.food": "restauração",
  "unsupported.transport": "transportes públicos",

  "honesty.mixed":
    "Os horários destas paragens são de exemplo (não verificados) ou estão por verificar: confirme-os no sítio oficial antes de ir.",
  "honesty.example": "Os horários destas paragens são de exemplo (não verificados): confirme-os no sítio oficial antes de ir.",
  "honesty.unknown": "Os horários destas paragens estão por verificar: confirme-os antes de ir.",

  "plan.how.car": "combinando visita a pé e trajeto de carro",
  "plan.how.walk": "a pé",
  "plan.intro": "Proponho-lhe a rota «{route}»: cerca de {duration} {how}. Paragens: {stops}.",
  "plan.introFamily": "Para um passeio em família, proponho-lhe a rota «{route}»: cerca de {duration} {how}. Paragens: {stops}.",
  "plan.tight": "Pode ficar apertada para o tempo disponível ({available}); o planeador avisá-lo-á se algo não couber.",
  "plan.needsCar": "Esta rota requer carro e a sua viagem está configurada a pé.",
  "plan.limitations": "A ter em conta: {limitations}.",
  "plan.stepFree": "Indicou que precisa de acesso sem degraus: a acessibilidade destas paragens está por verificar.",
  "plan.slopes": "Pediu para evitar subidas: não temos dados verificados de declives neste percurso a pé.",
  "plan.relaxed": "Para ir com calma, pode ficar com menos paragens: o planeador recalcula as horas ao retirar uma.",
  "plan.otherNeeds": "Também tomamos em conta: {needs}; não há dados verificados destas paragens a esse respeito.",
  "plan.familyStory": "Com crianças, em {place} há um relato breve pensado para famílias: «{title}».",
  "plan.allIn": "Já tem todas estas paragens na sua viagem.",
  "plan.useRoute": "Se lhe convier, pode usar esta rota na sua viagem: verá o antes e o depois antes de confirmar o que quer que seja.",
  "need.low-vision": "baixa visão",
  "need.hearing": "surdez ou hipoacusia",
  "need.quiet": "locais tranquilos",

  "site.visit": "{place}: visita de cerca de {duration}.",
  "site.approximate": "A localização no mapa é aproximada.",
  "site.unsupported": "Não consta nos dados disponíveis informação sobre {topics}; consulte o sítio oficial.",
  "site.inTrip": "Já está na sua viagem.",
  "site.add": "Se quiser, pode adicioná-lo à sua viagem: verá como fica o horário antes de confirmar.",

  "travel.unsupported":
    "Não consta nos dados disponíveis informação sobre {topics}; consulte o sítio oficial de cada local.\n\nO que lhe posso dar são durações de visita, {hours} e as rotas {routes}.",
  "travel.unsupportedWithRoute":
    "Não consta nos dados disponíveis informação sobre {topics}; consulte o sítio oficial de cada local.\n\nO que lhe posso dar são durações de visita, {hours} e as rotas {routes}, por exemplo «{route}».",
  "travel.hours.verified": "horários verificados quando existem",
  "travel.hours.example": "horários de exemplo (não verificados)",
  "travel.routes.demo": "de demonstração",
  "travel.routes.proposed.one": "proposta",
  "travel.routes.proposed.other": "propostas",
  "pending.mark": "pendente de validação",
  "pending.note": "Parte desta resposta baseia-se em fichas pendentes de validação: estão assinaladas nas fontes.",
  "travel.option.car": "«{route}» (de carro, cerca de {duration})",
  "travel.option.walk": "«{route}» (a pé, cerca de {duration})",
  "travel.overview.one":
    "Posso ajudá-lo a organizar a visita com uma rota {routes}: {options}.\n\nPosso também dizer-lhe quanto dura a visita a cada local e os respetivos {hours}. Diga-me quanto tempo tem ou o que lhe interessa.",
  "travel.overview.other":
    "Posso ajudá-lo a organizar a visita com {count} rotas {routes}: {options}.\n\nPosso também dizer-lhe quanto dura a visita a cada local e os respetivos {hours}. Diga-me quanto tempo tem ou o que lhe interessa.",

  "prompt.stopHours": "Que horários têm estas paragens?",

  "day.1": "seg",
  "day.2": "ter",
  "day.3": "qua",
  "day.4": "qui",
  "day.5": "sex",
  "day.6": "sáb",
  "day.7": "dom",
  "hours.windowSeparator": " e ",
  "hours.closed": "fechado",
  "hours.unknown": "Horário: por verificar. Consulte o sítio oficial antes de ir.",
  "hours.example": "Horário de exemplo (não verificado)",
  "hours.verified": "Horário verificado",
  "hours.verifiedOn": "Horário verificado em {date}",
  "hours.alwaysOpen": "{prefix}: espaço exterior sem horário fixo; as condições de acesso estão por verificar.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: sem períodos registados.",
  "access.unknown": "Acessibilidade: por verificar.",
  "access.stepFree": "Acesso sem degraus (verificado).",
  "access.limited": "Acesso com limitações (verificado).",
  "access.limitedNote": "Acesso com limitações (verificado): {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
};

export default messages;
