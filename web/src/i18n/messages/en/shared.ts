/** Namespace "shared" in English. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(opens in a new tab)",

  "carousel.previous": "{label}: see previous",
  "carousel.next": "{label}: see more",

  "certainty.excavated": "Excavated",
  "certainty.restored": "Reconstructed",
  "certainty.hypothesis": "Hypothesis",
  "certainty.geophysical": "Geophysical trace",
  "certainty.excavated.description": "What was found in the excavation, as it is.",
  "certainty.restored.description": "Completed from excavated remains and known parallels.",
  "certainty.hypothesis.description": "A proposal of how it might have been; no remains confirm it.",
  "certainty.geophysical.description": "The ground plan detected by subsurface survey, not excavated.",
  "certainty.legend": "What do the seals mean?",

  "claim.source": "Source:",
  "claim.page": "p. {page}",
  "claim.basis": "What it's based on",

  "date.legend": "Date",
  "date.none": "No date",
  "date.today": "Today",
  "date.tomorrow": "Tomorrow",
  "date.other": "Another date",
  "date.otherButton": "Another date…",

  "demo.badge": "Demo",
  "demo.title": "Demonstration content pending validation",
  "demo.srSuffix": "· pending validation",
  nonVisigothic: "Non-Visigothic heritage",

  "notice.undo": "Undo",
  "notice.close": "Close notice",

  "piece.provenance": "Provenance:",
  "piece.foundHere": "Found here. Now in {museum}.",
  "piece.claims": "What we know about {name}",
  "piece.label": "Museum label",

  "route.meta.one": "{transport} · Approx. {duration} · {count} stop",
  "route.meta.other": "{transport} · Approx. {duration} · {count} stops",
  "route.view": "View route",

  "site.interest": "You're interested in: {themes}",
  "site.inTrip": "In your trip · {time}",
  "site.saved": "Saved",
  "site.visit": "Visit approx. {duration}",

  "image.placeholder": "Placeholder image of {name}",
  "image.photoCredit": "Photo: {author} · {license}",
  "image.provisional": "Placeholder image",
  "image.provisionalCredit": "Placeholder image · {credit}",

  "hours.verifiedOn": "Hours verified on {date}",
  "hours.verified": "Hours verified",
  "hours.example": "Example hours (not verified)",
  "hours.unknown": "Check before you go",
  "hours.everyDay": "Every day",
  "hours.freeOutdoor": "Free access (outdoor space)",
  "hours.free": "Free access",
  "hours.closed": "Closed",
  "hours.noData": "No data",
  "hours.windowSeparator": " and ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "Ask on site",
  "access.stepFree": "Step-free access (verified)",
  "access.barriers": "Steps or barriers (verified)",
  "access.seeNote": "Verified: see the note",
  "certainty.interpretive": "Interpretive model",
  "certainty.interpretive.description": "A museum piece modelled from photographs. Only the front is faithful; the relief, thickness, back and scale are approximate.",
  "demo.full": "Demo · pending validation",
  "claim.pending": "Pending validation",
  downloaded: "Downloaded on this device",
  "lightbox.count": "Photo {current} of {total}",
  "lightbox.single": "Enlarged photo",
  "lightbox.close": "Close",
  "lightbox.previous": "Previous photo",
  "lightbox.next": "Next photo",
  "lightbox.zoom": "Enlarge the photo: {alt}",
};

export default messages;
