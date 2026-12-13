/** Namespace "planner" in European Portuguese. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Organize o seu percurso",
  "meta.description": "Um percurso à medida pela Toledo visigoda: escolha temas, dias e ritmo, e adicione onde comer, dormir e alugar um carro.",

  eyebrow: "Planeador",
  title: "Organize o seu percurso",
  intro:
    "Escolha o que lhe interessa e quanto tempo tem. Ordenamos os locais para que a história se perceba e os trajetos sejam curtos. Depois, em A minha viagem, escolhe onde comer, dormir e alugar um carro.",
  readyMade: "Prefere um percurso já feito?",
  seeRoutes: "Ver rotas propostas",

  themes: "O que lhe interessa?",
  themesHint: "Sem escolher nenhum, entram todos os locais visigodos.",
  days: "Quantos dias?",
  "dayCount.one": "{count} dia",
  "dayCount.other": "{count} dias",
  firstDay: "Primeiro dia",
  dateHint: "Com data, verificamos o que abre em cada dia.",
  from: "Desde",
  to: "Até",
  startTown: "Começa em",
  timeError: "A hora de fim tem de ser posterior à de início.",
  transport: "Como se desloca?",
  "transport.walk": "A pé",
  "transport.car": "De carro",
  pace: "Ritmo",
  "pace.relaxed": "Tranquilo",
  "pace.relaxed.hint": "Cerca de 5 horas de visitas por dia",
  "pace.balanced": "Equilibrado",
  "pace.balanced.hint": "Cerca de 7 horas por dia",
  "pace.full": "Intenso",
  "pace.full.hint": "Todo o horário",
  paceNote: "{hint}, sem contar a refeição.",
  profile: "Viaja",
  "profile.general": "Geral",
  "profile.family": "Em família",
  "profile.expert": "Especialista",
  includeOther: "Incluir património não visigodo dos mesmos temas",
  stepFree: "Preciso de acesso sem degraus",

  preview: "O seu percurso",
  noMatch: "Nenhum local corresponde a esses temas. Experimente outros ou inclua o património não visigodo.",
  adjust: "Ajuste as opções para ver o percurso.",
  day: "Dia {day}",
  freeDay: "Livre: não restam locais que encaixem.",
  lunchNote: "Cada dia inclui uma hora para almoçar entre as 13:00 e as 15:00. Verá as horas exatas ao rever.",
  leftovers: "Não cabem: {places}. Experimente mais dias ou um ritmo mais intenso.",
  "leftoversNote.one": "Não cabem no dia: {places}. Experimente mais dias ou um ritmo mais intenso.",
  "leftoversNote.other": "Não cabem nos {count} dias: {places}. Experimente mais dias ou um ritmo mais intenso.",
  propose: "Rever e adicionar à minha viagem",
  replaces: "Substituirá as paragens que tem agora na sua viagem; verá antes de aceitar.",
  goToTrip: "Ir para A minha viagem e escolher onde comer e dormir",
};

export default messages;
