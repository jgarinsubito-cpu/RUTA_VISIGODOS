/** Namespace "domain" in Catalan. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} apareix repetit al viatge",
  "planner.unknownSite": "Lloc desconegut: {id}",
  "planner.invalidDate": "Data no vàlida: {date}",
  "planner.tooFarWalk": "De {from} a {to} hi ha uns {km} km: massa per anar-hi a peu. Prova-ho en cotxe.",
  "planner.alreadyInTrip": "Ja és al teu viatge",
  "planner.notInTrip": "No és al teu viatge",
  "planner.alreadyThatDay": "Ja és en aquest dia",
  "planner.transportChanged.car": "Transport canviat a cotxe per seguir la ruta «{route}»",
  "planner.transportChanged.walk": "Transport canviat a peu per seguir la ruta «{route}»",
  "planner.routeReplaces": "La ruta substitueix les parades actuals del teu viatge",
  "planner.planReplaces": "Aquest recorregut substitueix les parades actuals del teu viatge",
  "planner.daysRemoved": "Les parades dels dies que es treuen passen al dia {day}",
  "planner.dayNotInTrip": "Aquest dia no és al teu viatge",
  "planner.lastNight": "L'última nit no cal allotjament al pla",
  "planner.unknownService": "Servei desconegut",
  "planner.whichActivity": "Indica quina activitat",
  "planner.nothingChosen": "No hi havia res triat",

  "thematic.pace": "No hi cap en el ritme triat",
  "thematic.days": "No hi cap en els dies triats",
};

export default messages;
