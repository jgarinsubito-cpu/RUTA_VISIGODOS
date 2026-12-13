/** Namespace "domain" in Galician. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} aparece repetido na viaxe",
  "planner.unknownSite": "Lugar descoñecido: {id}",
  "planner.invalidDate": "Data non válida: {date}",
  "planner.tooFarWalk": "De {from} a {to} hai uns {km} km: demasiado para ir a pé. Proba en coche.",
  "planner.alreadyInTrip": "Xa está na túa viaxe",
  "planner.notInTrip": "Non está na túa viaxe",
  "planner.alreadyThatDay": "Xa está nese día",
  "planner.transportChanged.car": "Transporte cambiado a coche para seguir a ruta «{route}»",
  "planner.transportChanged.walk": "Transporte cambiado a pé para seguir a ruta «{route}»",
  "planner.routeReplaces": "A ruta substitúe as paradas actuais da túa viaxe",
  "planner.planReplaces": "Este percorrido substitúe as paradas actuais da túa viaxe",
  "planner.daysRemoved": "As paradas dos días que se quitan pasan ao día {day}",
  "planner.dayNotInTrip": "Ese día non está na túa viaxe",
  "planner.lastNight": "A última noite non fai falta aloxamento no plan",
  "planner.unknownService": "Servizo descoñecido",
  "planner.whichActivity": "Indica que actividade",
  "planner.nothingChosen": "Non había nada escollido",

  "thematic.pace": "Non cabe no ritmo escollido",
  "thematic.days": "Non cabe nos días escollidos",
};

export default messages;
