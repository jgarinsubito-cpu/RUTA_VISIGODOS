/** Namespace "planner" in Catalan. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Organitza el teu recorregut",
  "meta.description": "Un recorregut a mida per la Toledo visigoda: tria temes, dies i ritme, i afegeix on menjar, dormir i llogar un cotxe.",

  eyebrow: "Planificador",
  title: "Organitza el teu recorregut",
  intro:
    "Tria el que t'interessa i quant de temps tens. Ordenem els llocs perquè la història s'entengui i els trajectes siguin curts. Després, a El meu viatge, tries on menjar, dormir i llogar un cotxe.",
  readyMade: "Prefereixes un recorregut ja fet?",
  seeRoutes: "Mostra les rutes proposades",

  themes: "Què t'interessa?",
  themesHint: "Si no en tries cap, hi entren tots els llocs visigots.",
  days: "Quants dies?",
  "dayCount.one": "{count} dia",
  "dayCount.other": "{count} dies",
  firstDay: "Primer dia",
  dateHint: "Amb la data comprovem què obre cada dia.",
  from: "Des de",
  to: "Fins a",
  startTown: "Comences a",
  timeError: "L'hora de final ha de ser posterior a la d'inici.",
  transport: "Com et mous?",
  "transport.walk": "A peu",
  "transport.car": "En cotxe",
  pace: "Ritme",
  "pace.relaxed": "Tranquil",
  "pace.relaxed.hint": "Unes 5 hores de visites al dia",
  "pace.balanced": "Equilibrat",
  "pace.balanced.hint": "Unes 7 hores al dia",
  "pace.full": "Intens",
  "pace.full.hint": "Tot l'horari",
  paceNote: "{hint}, sense comptar el dinar.",
  profile: "Viatges",
  "profile.general": "General",
  "profile.family": "En família",
  "profile.expert": "Expert",
  includeOther: "Inclou patrimoni no visigot dels mateixos temes",
  stepFree: "Necessito accés sense graons",

  preview: "El teu recorregut",
  noMatch: "Cap lloc no coincideix amb aquests temes. Prova'n d'altres o inclou el patrimoni no visigot.",
  adjust: "Ajusta les opcions per veure el recorregut.",
  day: "Dia {day}",
  freeDay: "Lliure: no queden llocs que hi encaixin.",
  lunchNote: "Cada dia inclou una hora per dinar entre les 13:00 i les 15:00. Veuràs les hores exactes en revisar-ho.",
  leftovers: "No hi caben: {places}. Prova amb més dies o un ritme més intens.",
  "leftoversNote.one": "No hi caben en el dia: {places}. Prova amb més dies o un ritme més intens.",
  "leftoversNote.other": "No hi caben en els {count} dies: {places}. Prova amb més dies o un ritme més intens.",
  propose: "Revisa i afegeix al meu viatge",
  replaces: "Substituirà les parades que tens ara al teu viatge; ho veuràs abans d'acceptar.",
  goToTrip: "Vés a El meu viatge i tria on menjar i dormir",
};

export default messages;
