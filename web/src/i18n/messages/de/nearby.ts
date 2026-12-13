/** Namespace "nearby" in German. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "Ich bin in der Nähe von {name}. Was kann ich dort sehen?",

  "alert.region": "Hinweis auf einen Ort in der Nähe",
  "alert.here": "Ihr Guide · Sie sind hier",
  "alert.here.approximate": "Ihr Guide · Sie sind hier · ungefähre Position des Ortes",
  "alert.distance": "Ihr Guide · {distance} entfernt",
  "alert.distance.approximate": "Ihr Guide · {distance} entfernt · ungefähre Position des Ortes",
  "alert.title": "Sie sind in der Nähe von {name}",
  "alert.close": "Hinweis auf Ort in der Nähe schließen",
  "alert.museums": "Was hier gefunden wurde, ist heute in {museums} ausgestellt.",
  "alert.others.one": "Ein weiterer Ort der Route ist in der Nähe.",
  "alert.others.other": "{count} weitere Orte der Route sind in der Nähe.",
  "alert.map": "Auf der Karte ansehen",
  "alert.ask": "Erzählen Sie mir, was es hier gibt",
  "alert.view": "Infoseite ansehen",
  "alert.mute": "Für diesen Ort nicht mehr benachrichtigen",

  "status.off": "Deaktiviert.",
  "status.paused": "Pausiert, bis Sie sie auf diesem Gerät fortsetzen.",
  "status.denied": "Der Browser erlaubt keinen Zugriff auf Ihren Standort. Erlauben Sie ihn für diese Website in den Browsereinstellungen.",
  "status.unavailable": "Dieses Gerät kann uns Ihren Standort gerade nicht mitteilen.",
  "status.locating": "Ihr Standort wird ermittelt…",
  "status.on": "Aktiviert. Ich sage Ihnen Bescheid, wenn Sie in der Nähe vorbeikommen.",
  "status.tour": "Während des geführten Rundgangs pausiert: Der Rundgang weist Sie auf jede Station hin.",

  "control.label.on": "Hinweise in der Nähe: aktiviert",
  "control.label.paused": "Hinweise in der Nähe: pausiert",
  "control.label.off": "Hinweise in der Nähe: deaktiviert",
  "control.pill.on": "Hinweise in der Nähe: an",
  "control.pill.off": "In der Nähe benachrichtigen",
  "control.title": "Hinweise in der Nähe",
  "control.intro": "Solange die App geöffnet ist, sage ich Ihnen Bescheid, wenn Sie an einem Ort der Route vorbeikommen.",
  "control.switch": "Bei Orten in der Nähe benachrichtigen",
  "control.resume": "Hinweise fortsetzen",
  "control.legend": "Bei welchen Orten benachrichtigen",
  "control.visigothic": "Westgotische Orte",
  "control.other": "Anderes Kulturerbe der Route",
  "control.otherHint": "Gekennzeichnet als „Nicht-westgotisches Kulturerbe“.",
  "control.muted.one": "Sie haben {count} Ort stummgeschaltet.",
  "control.muted.other": "Sie haben {count} Orte stummgeschaltet.",
  "control.unmute": "Wieder benachrichtigen",
  "control.privacy": "Ihr Standort wird nur auf diesem Gerät verwendet und nicht gespeichert. Bei gesperrtem Bildschirm oder geschlossener App gibt es keine Hinweise.",
  "control.privacyLink": "Datenschutz",
};

export default messages;
