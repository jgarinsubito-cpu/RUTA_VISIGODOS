/** Namespace "domain" in English. Mirrors es/domain.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"domain"> = {
  "planner.repeated": "{name} appears more than once in the trip",
  "planner.unknownSite": "Unknown place: {id}",
  "planner.invalidDate": "Invalid date: {date}",
  "planner.tooFarWalk": "From {from} to {to} is about {km} km: too far to walk. Try by car.",
  "planner.alreadyInTrip": "Already in your trip",
  "planner.notInTrip": "Not in your trip",
  "planner.alreadyThatDay": "Already on that day",
  "planner.transportChanged.car": "Transport changed to car to follow the route “{route}”",
  "planner.transportChanged.walk": "Transport changed to walking to follow the route “{route}”",
  "planner.routeReplaces": "The route replaces the current stops in your trip",
  "planner.planReplaces": "This itinerary replaces the current stops in your trip",
  "planner.daysRemoved": "Stops from the removed days move to day {day}",
  "planner.dayNotInTrip": "That day isn't in your trip",
  "planner.lastNight": "No accommodation is needed in the plan for the last night",
  "planner.unknownService": "Unknown service",
  "planner.whichActivity": "Say which activity",
  "planner.nothingChosen": "Nothing had been chosen",

  "thematic.pace": "Doesn't fit the chosen pace",
  "thematic.days": "Doesn't fit the chosen days",
};

export default messages;
