/** Namespace "warnings" in English. Mirrors es/warnings.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"warnings"> = {
  noDate: "Choose a date to check opening hours",
  exampleHours: "Example hours (not verified)",
  unknownHours: "Check the opening hours before you go",
  access: "Ask about accessibility",
  tooFar: "Too far to walk",
  travelEstimate: "Approximate travel times (estimate, not an actual route)",
  conditional: "According to the example hours (not verified), {fact}",
  wait: "Wait until {time} (it opens then)",
  "wait.example": "Wait until {time} (it would open then according to the example hours)",
  closedDay: "{site} is closed {weekdays}",
  "closedDay.example": "{site} would be closed {weekdays}",
  closedOnArrival: "{site} closes at {close} and will already be closed when you arrive ({arrival})",
  "closedOnArrival.example": "{site} would close at {close} and would already be closed when you arrive ({arrival})",
  noTime: "{site} closes at {close} and there isn't time for the visit",
  "noTime.example": "{site} would close at {close} and there wouldn't be time for the visit",
  pastEnd: "The visit to {site} would end at {departure}, after your end time ({end})",
  allStops: "At every stop: {warning}",
};

export default messages;
