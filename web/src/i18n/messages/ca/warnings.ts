/** Namespace "warnings" in Catalan. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Tria una data per comprovar horaris",
  exampleHours: "Horari d'exemple (no verificat)",
  unknownHours: "Confirmeu l’horari abans d’anar-hi",
  access: "Consulteu l’accessibilitat",
  tooFar: "Massa lluny per anar-hi a peu",
  travelEstimate: "Temps de desplaçament aproximats (estimació, no ruta real)",
  conditional: "Segons l'horari d'exemple (no verificat), {fact}",
  wait: "Espera fins a les {time} (obre a aquesta hora)",
  "wait.example": "Espera fins a les {time} (obriria a aquesta hora segons l'horari d'exemple)",
  closedDay: "{site} tanca {weekdays}",
  "closedDay.example": "{site} tancaria {weekdays}",
  closedOnArrival: "{site} tanca a les {close} i ja serà tancat quan hi arribis ({arrival})",
  "closedOnArrival.example": "{site} tancaria a les {close} i ja estaria tancat quan hi arribessis ({arrival})",
  noTime: "{site} tanca a les {close} i no hi ha temps per fer la visita",
  "noTime.example": "{site} tancaria a les {close} i no hi hauria temps per fer la visita",
  pastEnd: "La visita a {site} acabaria a les {departure}, després de la teva hora de final ({end})",
  allStops: "A totes les parades: {warning}",
};

export default messages;
