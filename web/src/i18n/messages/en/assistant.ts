/**
 * Namespace "assistant" in English: text the assistant composes without a model. Mirrors
 * es/assistant.ts key for key. Place tokens ([[site-id]]) are passed in as {place}; never translated.
 */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  /** Space-separated sentence openers that may be lowercased after "It is documented that…". */
  lowerableWords: "the a an some part in of interpretation",
  "evidence.D": "It is documented that {body}.",
  "evidence.I": "According to {attribution}, {body}.",
  "evidence.I.noAttribution": "According to one interpretation in the research, {body}.",
  "evidence.H": "One hypothesis suggests that {body}.",
  "evidence.T": "According to tradition, {body}.",

  "list.and": "and",
  "list.or": "or",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (non-Visigothic heritage)",
  "place.related.one": "Related place: {places}.",
  "place.related.other": "Related places: {places}.",

  "abstain.lead": "The approved sources have no information on that, so I'd rather not make it up.",
  "abstain.related": "{lead}\n\nWhat is on record about {place}: {claim}",
  "abstain.examples": "{lead}\n\nI can tell you what the approved records do cover, for example {examples}.",
  "abstain.askExample": "{lead}\n\nYou can ask me about the places on the route, for example {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "Not everything you ask about is in the approved sources; this is what is on record:",
  "heritage.family": "Here it is in simple terms:",
  "mixed.noHeritage": "On the historical side, the approved sources have no information.",

  "unsupported.parking": "parking",
  "unsupported.prices": "prices and tickets",
  "unsupported.food": "food and drink",
  "unsupported.transport": "public transport",

  "honesty.mixed":
    "Opening hours for these stops are examples (not verified) or unverified: check them on the official website before you go.",
  "honesty.example": "Opening hours for these stops are examples (not verified): check them on the official website before you go.",
  "honesty.unknown": "Opening hours for these stops are not verified: check them before you go.",

  "plan.how.car": "combining visits on foot with driving",
  "plan.how.walk": "on foot",
  "plan.intro": "I suggest the route “{route}”: about {duration} {how}. Stops: {stops}.",
  "plan.introFamily": "For a family outing I suggest the route “{route}”: about {duration} {how}. Stops: {stops}.",
  "plan.tight": "It may be tight for the time you have ({available}); the planner will warn you if something doesn't fit.",
  "plan.needsCar": "This route needs a car and your trip is set to on foot.",
  "plan.limitations": "Worth bearing in mind: {limitations}.",
  "plan.stepFree": "You said you need step-free access: accessibility at these stops is not verified.",
  "plan.slopes": "You asked to avoid slopes: we have no verified gradient data for this walking route.",
  "plan.relaxed": "To take it easy, you can keep fewer stops: the planner recalculates the times when you remove one.",
  "plan.otherNeeds": "We also take into account: {needs}; there is no verified data for these stops on that.",
  "plan.familyStory": "With children, {place} has a short story made for families: “{title}”.",
  "plan.allIn": "You already have all these stops in your trip.",
  "plan.useRoute": "If it suits you, you can use this route in your trip: you'll see the before and after before confirming anything.",
  "need.low-vision": "low vision",
  "need.hearing": "deafness or hearing loss",
  "need.quiet": "quiet places",

  "site.visit": "{place}: a visit of about {duration}.",
  "site.approximate": "The location on the map is approximate.",
  "site.unsupported": "The available data has no information on {topics}; check the official website.",
  "site.inTrip": "It's already in your trip.",
  "site.add": "If you like, you can add it to your trip: you'll see how the schedule looks before confirming.",

  "travel.unsupported":
    "The available data has no information on {topics}; check each place's official website.\n\nWhat I can give you are visit durations, {hours} and the {routes} routes.",
  "travel.unsupportedWithRoute":
    "The available data has no information on {topics}; check each place's official website.\n\nWhat I can give you are visit durations, {hours} and the {routes} routes, for example “{route}”.",
  "travel.hours.verified": "verified opening hours where available",
  "travel.hours.example": "example opening hours (not verified)",
  "travel.routes.demo": "demo",
  "travel.routes.proposed.one": "proposed",
  "travel.routes.proposed.other": "proposed",
  "pending.mark": "pending validation",
  "pending.note": "Part of this answer relies on entries pending validation: they are flagged in the sources.",
  "travel.option.car": "“{route}” (by car, about {duration})",
  "travel.option.walk": "“{route}” (on foot, about {duration})",
  "travel.overview.one":
    "I can help you plan the visit with a {routes} route: {options}.\n\nI can also tell you how long the visit to each place takes and its {hours}. Tell me how much time you have or what interests you.",
  "travel.overview.other":
    "I can help you plan the visit with {count} {routes} routes: {options}.\n\nI can also tell you how long the visit to each place takes and its {hours}. Tell me how much time you have or what interests you.",

  "prompt.stopHours": "What are the opening hours of these stops?",

  "day.1": "Mon",
  "day.2": "Tue",
  "day.3": "Wed",
  "day.4": "Thu",
  "day.5": "Fri",
  "day.6": "Sat",
  "day.7": "Sun",
  "hours.windowSeparator": " and ",
  "hours.closed": "closed",
  "hours.unknown": "Hours: not verified. Check the official website before you go.",
  "hours.example": "Example hours (not verified)",
  "hours.verified": "Verified hours",
  "hours.verifiedOn": "Hours verified on {date}",
  "hours.alwaysOpen": "{prefix}: outdoor space with no fixed hours; access conditions are not verified.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: no time slots on record.",
  "access.unknown": "Accessibility: not verified.",
  "access.stepFree": "Step-free access (verified).",
  "access.limited": "Access with limitations (verified).",
  "access.limitedNote": "Access with limitations (verified): {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
};

export default messages;
