/** Namespace "nearby" in English. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "I'm near {name}. What can I see there?",

  "alert.region": "Proximity alert",
  "alert.here": "Your guide · you're here",
  "alert.here.approximate": "Your guide · you're here · approximate place location",
  "alert.distance": "Your guide · {distance} away",
  "alert.distance.approximate": "Your guide · {distance} away · approximate place location",
  "alert.title": "You're near {name}",
  "alert.close": "Close proximity alert",
  "alert.museums": "What was found here is now on display in {museums}.",
  "alert.others.one": "There's another place on the route nearby.",
  "alert.others.other": "There are {count} more places on the route nearby.",
  "alert.map": "See them on the map",
  "alert.ask": "Tell me what's there",
  "alert.view": "View the page",
  "alert.mute": "Don't alert me about this place",

  "status.off": "Off.",
  "status.paused": "Paused until you resume them on this device.",
  "status.denied": "The browser won't allow your location. Allow it for this site in the browser settings.",
  "status.unavailable": "This device can't give us your location right now.",
  "status.locating": "Finding your location…",
  "status.on": "On. I'll let you know when you pass nearby.",
  "status.tour": "Paused during the guided tour: the tour tells you about each stop.",

  "control.label.on": "Proximity alerts: on",
  "control.label.paused": "Proximity alerts: paused",
  "control.label.off": "Proximity alerts: off",
  "control.pill.on": "Proximity alerts: on",
  "control.pill.off": "Alert me nearby",
  "control.title": "Proximity alerts",
  "control.intro": "With the app open, I'll let you know when you pass near a place on the route.",
  "control.switch": "Alert me near places",
  "control.resume": "Resume alerts",
  "control.legend": "Which places to alert about",
  "control.visigothic": "Visigothic places",
  "control.other": "Other heritage on the route",
  "control.otherHint": "Marked as “Non-Visigothic heritage”.",
  "control.muted.one": "You've muted {count} place.",
  "control.muted.other": "You've muted {count} places.",
  "control.unmute": "Alert me again",
  "control.privacy": "Your location is used only on this device and is not stored. With the screen locked or the app closed there are no alerts.",
  "control.privacyLink": "Privacy",
};

export default messages;
