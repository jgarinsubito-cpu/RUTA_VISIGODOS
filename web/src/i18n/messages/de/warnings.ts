/** Namespace "warnings" in German. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Wählen Sie ein Datum, um die Öffnungszeiten zu prüfen",
  exampleHours: "Beispiel-Öffnungszeiten (nicht überprüft)",
  unknownHours: "Öffnungszeiten vor dem Besuch prüfen",
  access: "Barrierefreiheit bitte erfragen",
  tooFar: "Zu weit, um zu Fuß zu gehen",
  travelEstimate: "Ungefähre Fahr- und Gehzeiten (Schätzung, keine echte Route)",
  conditional: "Laut Beispiel-Öffnungszeiten (nicht überprüft): {fact}",
  wait: "Warten bis {time} Uhr (öffnet zu dieser Zeit)",
  "wait.example": "Warten bis {time} Uhr (würde laut Beispiel-Öffnungszeiten zu dieser Zeit öffnen)",
  closedDay: "{site} ist {weekdays} geschlossen",
  "closedDay.example": "{site} wäre {weekdays} geschlossen",
  closedOnArrival: "{site} schließt um {close} Uhr und ist bei Ihrer Ankunft ({arrival}) bereits geschlossen",
  "closedOnArrival.example": "{site} würde um {close} Uhr schließen und wäre bei Ihrer Ankunft ({arrival}) bereits geschlossen",
  noTime: "{site} schließt um {close} Uhr, für den Besuch reicht die Zeit nicht",
  "noTime.example": "{site} würde um {close} Uhr schließen, für den Besuch würde die Zeit nicht reichen",
  pastEnd: "Der Besuch von {site} würde um {departure} Uhr enden, nach Ihrer Endzeit ({end})",
  allStops: "An allen Stationen: {warning}",
};

export default messages;
