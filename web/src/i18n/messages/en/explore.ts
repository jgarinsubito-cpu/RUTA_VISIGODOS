/** Namespace "explore" in English. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Ask your guide",
  "composer.inputLabel": "Your question for your guide",
  "composer.placeholder": "Ask about the route or your trip…",
  "composer.send": "Send question to your guide",
  "composer.sendShort": "Send",
  "composer.open": "Open your guide",
  "composer.suggestions": "Suggested questions",

  zone: "Area",
  allLocalities: "All",
  account: "Your account and preferences",
  "search.label": "Search places by name or theme",
  "search.placeholder": "Search places, themes…",
  "search.clear": "Clear search",

  "hero.intro": "{intro} Explore at your own pace, build a trip that fits your day or ask your guide, an AI that answers with the route's sources.",
  "hero.createTrip": "Create my trip",
  "hero.explore": "Explore the route",
  "hero.introduction": "{title}: who the Visigoths were and what this route holds",
  "hero.tripStops.one": "You have {count} stop in your trip on this device.",
  "hero.tripStops.other": "You have {count} stops in your trip on this device.",
  "hero.viewTrip": "View My trip",
  "hero.photoCredit": "{name} · Photo: {author}, {license}",

  themes: "Themes",
  allThemes: "All themes",
  matches: "{sites} places and {routes} routes match",

  "empty.query": "No results for “{query}”.",
  "empty.filters": "No results with these filters.",
  "empty.hint": "Try another word, area or theme.",
  clearFilters: "Clear filters",

  routes: "Routes",
  viewAll: "View all",
  noRoutes: "No route matches these filters.",

  places: "Places",
  "places.filtered": "{shown} of {total}",
  "places.count.one": "{count} place",
  "places.count.other": "{count} places",
  "interests.first": "What interests you comes first: {themes}.",
  "interests.change": "Change",
  "interests.ask": "{link} and we'll sort the places for you.",
  "interests.askLink": "Tell us what interests you",
  "places.otherIntro": "{intro} Each page marks it as non-Visigothic heritage.",
  noPlaces: "No place matches these filters.",
  photoCredits: "Author and licence of each photo on its page.",

  "route.error": "Couldn't work out the route for your trip. Please try again.",
  "route.adapt": "Use this route for my trip",
  "route.ask": "Ask about this route",
  "route.askPrompt": "Tell me about the route “{name}”",
  "route.guided": "Guided tour",
  "route.car": "Car mode",
  "route.help.pending": "There's a change waiting for review. Accept or discard it before adapting another route.",
  "route.help.following": "Your trip already follows this route. You can adapt it again with your current date and times.",
  "route.help.replace": "You'll see a before and after: the route would replace the stops in your current trip. Nothing changes until you accept.",
  "route.help.new": "We'll work out times with your date and start time. Nothing changes until you accept.",
};

export default messages;
