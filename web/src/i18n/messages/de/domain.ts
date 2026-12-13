/** Namespace "domain" in German. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} kommt mehrfach in der Reise vor",
  "planner.unknownSite": "Unbekannter Ort: {id}",
  "planner.invalidDate": "Ungültiges Datum: {date}",
  "planner.tooFarWalk": "Von {from} nach {to} sind es etwa {km} km: zu weit zu Fuß. Versuchen Sie es mit dem Auto.",
  "planner.alreadyInTrip": "Ist bereits in Ihrer Reise",
  "planner.notInTrip": "Ist nicht in Ihrer Reise",
  "planner.alreadyThatDay": "Ist bereits an diesem Tag",
  "planner.transportChanged.car": "Verkehrsmittel auf Auto geändert, um der Route „{route}“ zu folgen",
  "planner.transportChanged.walk": "Verkehrsmittel auf zu Fuß geändert, um der Route „{route}“ zu folgen",
  "planner.routeReplaces": "Die Route ersetzt die aktuellen Stationen Ihrer Reise",
  "planner.planReplaces": "Diese Tour ersetzt die aktuellen Stationen Ihrer Reise",
  "planner.daysRemoved": "Die Stationen der entfernten Tage werden auf Tag {day} verschoben",
  "planner.dayNotInTrip": "Dieser Tag ist nicht in Ihrer Reise",
  "planner.lastNight": "Für die letzte Nacht ist im Plan keine Unterkunft nötig",
  "planner.unknownService": "Unbekannte Dienstleistung",
  "planner.whichActivity": "Geben Sie an, welche Aktivität",
  "planner.nothingChosen": "Es war nichts ausgewählt",

  "thematic.pace": "Passt nicht in das gewählte Tempo",
  "thematic.days": "Passt nicht in die gewählten Tage",
};

export default messages;
