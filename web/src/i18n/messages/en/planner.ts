/** Namespace "planner" in English. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Plan your itinerary",
  "meta.description": "A tailor-made itinerary through Visigothic Toledo: choose themes, days and pace, and add where to eat, sleep and hire a car.",

  eyebrow: "Planner",
  title: "Plan your itinerary",
  intro:
    "Choose what interests you and how much time you have. We order the places so the story makes sense and journeys are short. Then, in My trip, you choose where to eat, sleep and hire a car.",
  readyMade: "Prefer a ready-made itinerary?",
  seeRoutes: "See suggested routes",

  themes: "What interests you?",
  themesHint: "If you choose none, all Visigothic places are included.",
  days: "How many days?",
  "dayCount.one": "{count} day",
  "dayCount.other": "{count} days",
  firstDay: "First day",
  dateHint: "With a date we check what's open each day.",
  from: "From",
  to: "To",
  startTown: "You start in",
  timeError: "The end time must be later than the start time.",
  transport: "How are you getting around?",
  "transport.walk": "On foot",
  "transport.car": "By car",
  pace: "Pace",
  "pace.relaxed": "Relaxed",
  "pace.relaxed.hint": "About 5 hours of visits a day",
  "pace.balanced": "Balanced",
  "pace.balanced.hint": "About 7 hours a day",
  "pace.full": "Intense",
  "pace.full.hint": "All day",
  paceNote: "{hint}, not counting lunch.",
  profile: "You're travelling",
  "profile.general": "General",
  "profile.family": "As a family",
  "profile.expert": "Expert",
  includeOther: "Include non-Visigothic heritage on the same themes",
  stepFree: "I need step-free access",

  preview: "Your itinerary",
  noMatch: "No place matches those themes. Try others or include non-Visigothic heritage.",
  adjust: "Adjust the options to see the itinerary.",
  day: "Day {day}",
  freeDay: "Free: no places left that fit.",
  lunchNote: "Each day includes an hour for lunch between 13:00 and 15:00. You'll see the exact times when you review.",
  leftovers: "Don't fit: {places}. Try more days or a more intense pace.",
  "leftoversNote.one": "Don't fit in the day: {places}. Try more days or a more intense pace.",
  "leftoversNote.other": "Don't fit in the {count} days: {places}. Try more days or a more intense pace.",
  propose: "Review and add to my trip",
  replaces: "It will replace the stops you currently have in your trip; you'll see it before accepting.",
  goToTrip: "Go to My trip and choose where to eat and sleep",
};

export default messages;
