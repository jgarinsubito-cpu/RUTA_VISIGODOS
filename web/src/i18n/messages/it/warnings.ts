/** Namespace "warnings" in Italian. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Scegli una data per verificare gli orari",
  exampleHours: "Orari di esempio (non verificati)",
  unknownHours: "Controlla gli orari prima della visita",
  access: "Informati sull’accessibilità",
  tooFar: "Troppo lontano per andare a piedi",
  travelEstimate: "Tempi di spostamento approssimativi (stima, non percorso reale)",
  conditional: "Secondo gli orari di esempio (non verificati), {fact}",
  wait: "Attendi fino alle {time} (apre a quell'ora)",
  "wait.example": "Attendi fino alle {time} (aprirebbe a quell'ora secondo gli orari di esempio)",
  closedDay: "{site} è chiuso {weekdays}",
  "closedDay.example": "{site} sarebbe chiuso {weekdays}",
  closedOnArrival: "{site} chiude alle {close} e sarà già chiuso al tuo arrivo ({arrival})",
  "closedOnArrival.example": "{site} chiuderebbe alle {close} e sarebbe già chiuso al tuo arrivo ({arrival})",
  noTime: "{site} chiude alle {close} e non c'è tempo per la visita",
  "noTime.example": "{site} chiuderebbe alle {close} e non ci sarebbe tempo per la visita",
  pastEnd: "La visita a {site} terminerebbe alle {departure}, dopo la tua ora di fine ({end})",
  allStops: "In tutte le tappe: {warning}",
};

export default messages;
