/** Namespace "domain" in Italian. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} compare più volte nel viaggio",
  "planner.unknownSite": "Luogo sconosciuto: {id}",
  "planner.invalidDate": "Data non valida: {date}",
  "planner.tooFarWalk": "Da {from} a {to} ci sono circa {km} km: troppi per andare a piedi. Prova in auto.",
  "planner.alreadyInTrip": "È già nel tuo viaggio",
  "planner.notInTrip": "Non è nel tuo viaggio",
  "planner.alreadyThatDay": "È già in quel giorno",
  "planner.transportChanged.car": "Mezzo di trasporto cambiato in auto per seguire l'itinerario «{route}»",
  "planner.transportChanged.walk": "Mezzo di trasporto cambiato in a piedi per seguire l'itinerario «{route}»",
  "planner.routeReplaces": "L'itinerario sostituisce le tappe attuali del tuo viaggio",
  "planner.planReplaces": "Questo percorso sostituisce le tappe attuali del tuo viaggio",
  "planner.daysRemoved": "Le tappe dei giorni rimossi passano al giorno {day}",
  "planner.dayNotInTrip": "Quel giorno non è nel tuo viaggio",
  "planner.lastNight": "L'ultima notte non serve un alloggio nel piano",
  "planner.unknownService": "Servizio sconosciuto",
  "planner.whichActivity": "Indica quale attività",
  "planner.nothingChosen": "Non era stato scelto nulla",

  "thematic.pace": "Non rientra nel ritmo scelto",
  "thematic.days": "Non rientra nei giorni scelti",
};

export default messages;
