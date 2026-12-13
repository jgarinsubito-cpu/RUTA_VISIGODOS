/** Namespace "domain" in Basque. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} errepikatuta dago bidaian",
  "planner.unknownSite": "Leku ezezaguna: {id}",
  "planner.invalidDate": "Data baliogabea: {date}",
  "planner.tooFarWalk": "{from} eta {to} artean {km} km inguru daude: urrunegi oinez joateko. Saiatu autoz.",
  "planner.alreadyInTrip": "Zure bidaian dago dagoeneko",
  "planner.notInTrip": "Ez dago zure bidaian",
  "planner.alreadyThatDay": "Egun horretan dago dagoeneko",
  "planner.transportChanged.car": "Garraioa autora aldatu da «{route}» ibilbidea jarraitzeko",
  "planner.transportChanged.walk": "Garraioa oinezkora aldatu da «{route}» ibilbidea jarraitzeko",
  "planner.routeReplaces": "Ibilbideak zure bidaiako uneko geldiuneak ordezkatzen ditu",
  "planner.planReplaces": "Ibilbide honek zure bidaiako uneko geldiuneak ordezkatzen ditu",
  "planner.daysRemoved": "Kentzen diren egunetako geldiuneak {day}. egunera pasatzen dira",
  "planner.dayNotInTrip": "Egun hori ez dago zure bidaian",
  "planner.lastNight": "Azken gauean ez da ostatuaren beharrik planean",
  "planner.unknownService": "Zerbitzu ezezaguna",
  "planner.whichActivity": "Adierazi zein jarduera",
  "planner.nothingChosen": "Ez zegoen ezer aukeratuta",

  "thematic.pace": "Ez da aukeratutako erritmoan sartzen",
  "thematic.days": "Ez da aukeratutako egunetan sartzen",
};

export default messages;
