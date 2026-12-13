/** Namespace "domain" in European Portuguese. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} aparece repetido na viagem",
  "planner.unknownSite": "Local desconhecido: {id}",
  "planner.invalidDate": "Data inválida: {date}",
  "planner.tooFarWalk": "De {from} a {to} são cerca de {km} km: demasiado para ir a pé. Experimente de carro.",
  "planner.alreadyInTrip": "Já está na sua viagem",
  "planner.notInTrip": "Não está na sua viagem",
  "planner.alreadyThatDay": "Já está nesse dia",
  "planner.transportChanged.car": "Transporte alterado para carro para seguir a rota «{route}»",
  "planner.transportChanged.walk": "Transporte alterado para a pé para seguir a rota «{route}»",
  "planner.routeReplaces": "A rota substitui as paragens atuais da sua viagem",
  "planner.planReplaces": "Este percurso substitui as paragens atuais da sua viagem",
  "planner.daysRemoved": "As paragens dos dias removidos passam para o dia {day}",
  "planner.dayNotInTrip": "Esse dia não está na sua viagem",
  "planner.lastNight": "Na última noite não é preciso alojamento no plano",
  "planner.unknownService": "Serviço desconhecido",
  "planner.whichActivity": "Indique qual atividade",
  "planner.nothingChosen": "Não havia nada escolhido",

  "thematic.pace": "Não cabe no ritmo escolhido",
  "thematic.days": "Não cabe nos dias escolhidos",
};

export default messages;
