/** Namespace "planner" in Galician. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Organiza o teu percorrido",
  "meta.description": "Un percorrido á medida pola Toledo visigoda: escolle temas, días e ritmo, e engade onde comer, durmir e alugar un coche.",

  eyebrow: "Planificador",
  title: "Organiza o teu percorrido",
  intro:
    "Escolle o que che interesa e canto tempo tes. Ordenamos os lugares para que a historia se entenda e os traxectos sexan curtos. Despois, en A miña viaxe, escolles onde comer, durmir e alugar un coche.",
  readyMade: "Prefires un percorrido xa feito?",
  seeRoutes: "Ver rutas propostas",

  themes: "Que che interesa?",
  themesHint: "Se non escolles ningún, entran todos os lugares visigodos.",
  days: "Cantos días?",
  "dayCount.one": "{count} día",
  "dayCount.other": "{count} días",
  firstDay: "Primeiro día",
  dateHint: "Coa data comprobamos que abre cada día.",
  from: "Desde",
  to: "Ata",
  startTown: "Comezas en",
  timeError: "A hora de fin debe ser posterior á de inicio.",
  transport: "Como te moves?",
  "transport.walk": "A pé",
  "transport.car": "En coche",
  pace: "Ritmo",
  "pace.relaxed": "Tranquilo",
  "pace.relaxed.hint": "Unhas 5 horas de visitas ao día",
  "pace.balanced": "Equilibrado",
  "pace.balanced.hint": "Unhas 7 horas ao día",
  "pace.full": "Intenso",
  "pace.full.hint": "Todo o horario",
  paceNote: "{hint}, sen contar a comida.",
  profile: "Viaxas",
  "profile.general": "Xeral",
  "profile.family": "En familia",
  "profile.expert": "Experto",
  includeOther: "Incluír patrimonio non visigodo dos mesmos temas",
  stepFree: "Necesito acceso sen chanzos",

  preview: "O teu percorrido",
  noMatch: "Ningún lugar coincide con eses temas. Proba con outros ou inclúe o patrimonio non visigodo.",
  adjust: "Axusta as opcións para ver o percorrido.",
  day: "Día {day}",
  freeDay: "Libre: non quedan lugares que encaixen.",
  lunchNote: "Cada día leva unha hora para comer entre as 13:00 e as 15:00. Verás as horas exactas ao revisar.",
  leftovers: "Non caben: {places}. Proba con máis días ou un ritmo máis intenso.",
  "leftoversNote.one": "Non caben no día: {places}. Proba con máis días ou un ritmo máis intenso.",
  "leftoversNote.other": "Non caben nos {count} días: {places}. Proba con máis días ou un ritmo máis intenso.",
  propose: "Revisar e engadir á miña viaxe",
  replaces: "Substituirá as paradas que tes agora na túa viaxe; verás o cambio antes de aceptar.",
  goToTrip: "Ir a A miña viaxe e escoller onde comer e durmir",
};

export default messages;
