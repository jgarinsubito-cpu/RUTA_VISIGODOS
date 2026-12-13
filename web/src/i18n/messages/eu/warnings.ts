/** Namespace "warnings" in Basque. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Aukeratu data bat ordutegiak egiaztatzeko",
  exampleHours: "Adibidezko ordutegia (egiaztatu gabea)",
  unknownHours: "Egiaztatu ordutegia joan aurretik",
  access: "Galdetu irisgarritasunari buruz",
  tooFar: "Urrunegi oinez joateko",
  travelEstimate: "Gutxi gorabeherako joan-etorri denborak (zenbatespena, ez benetako ibilbidea)",
  conditional: "Adibidezko ordutegiaren (egiaztatu gabea) arabera, {fact}",
  wait: "Itxaron {time} arte (ordu horretan irekitzen da)",
  "wait.example": "Itxaron {time} arte (ordu horretan irekiko litzateke adibidezko ordutegiaren arabera)",
  closedDay: "{site} itxita dago {weekdays}",
  "closedDay.example": "{site} itxita egongo litzateke {weekdays}",
  closedOnArrival: "{site} {close}etan ixten da eta itxita egongo da iristean ({arrival})",
  "closedOnArrival.example": "{site} {close}etan itxiko litzateke eta itxita egongo litzateke iristean ({arrival})",
  noTime: "{site} {close}etan ixten da eta ez dago bisitarako denborarik",
  "noTime.example": "{site} {close}etan itxiko litzateke eta ez litzateke bisitarako denborarik egongo",
  pastEnd: "{site}(e)ko bisita {departure}etan amaituko litzateke, zure amaiera-orduaren ondoren ({end})",
  allStops: "Geldiune guztietan: {warning}",
};

export default messages;
