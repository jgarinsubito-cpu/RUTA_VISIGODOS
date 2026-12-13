/** Namespace "shared" in German. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(öffnet in einem neuen Tab)",

  "carousel.previous": "{label}: vorherige ansehen",
  "carousel.next": "{label}: weitere ansehen",

  "certainty.excavated": "Ausgegraben",
  "certainty.restored": "Ergänzt",
  "certainty.hypothesis": "Hypothese",
  "certainty.geophysical": "Geophysikalische Spur",
  "certainty.excavated.description": "Was bei der Ausgrabung gefunden wurde, so wie es ist.",
  "certainty.restored.description": "Ergänzt auf Grundlage ausgegrabener Reste und bekannter Parallelen.",
  "certainty.hypothesis.description": "Ein Vorschlag, wie es gewesen sein könnte; es gibt keine Reste, die ihn bestätigen.",
  "certainty.geophysical.description": "Der Grundriss, den die Prospektion unter der Erde erkannt hat, ohne Ausgrabung.",
  "certainty.legend": "Was bedeuten die Siegel?",

  "claim.source": "Quelle:",
  "claim.page": "S. {page}",
  "claim.basis": "Worauf es beruht",

  "date.legend": "Datum",
  "date.none": "Ohne Datum",
  "date.today": "Heute",
  "date.tomorrow": "Morgen",
  "date.other": "Anderes Datum",
  "date.otherButton": "Anderes Datum…",

  "demo.badge": "Demo",
  "demo.title": "Demonstrationsinhalt, Prüfung ausstehend",
  "demo.srSuffix": "· Prüfung ausstehend",
  nonVisigothic: "Nicht-westgotisches Kulturerbe",

  "notice.undo": "Rückgängig",
  "notice.close": "Hinweis schließen",

  "piece.provenance": "Herkunft:",
  "piece.foundHere": "Wurde hier gefunden. Heute befindet es sich in {museum}.",
  "piece.claims": "Was wir über {name} wissen",
  "piece.label": "Museumsbeschriftung",

  "route.meta.one": "{transport} · Ca. {duration} · {count} Station",
  "route.meta.other": "{transport} · Ca. {duration} · {count} Stationen",
  "route.view": "Route ansehen",

  "site.interest": "Interessiert Sie: {themes}",
  "site.inTrip": "In Ihrer Reise · {time}",
  "site.saved": "Gemerkt",
  "site.visit": "Besuch ca. {duration}",

  "image.placeholder": "Vorläufiges Bild von {name}",
  "image.photoCredit": "Foto: {author} · {license}",
  "image.provisional": "Vorläufiges Bild",
  "image.provisionalCredit": "Vorläufiges Bild · {credit}",

  "hours.verifiedOn": "Öffnungszeiten überprüft am {date}",
  "hours.verified": "Öffnungszeiten überprüft",
  "hours.example": "Beispiel-Öffnungszeiten (nicht überprüft)",
  "hours.unknown": "Vor dem Besuch erfragen",
  "hours.everyDay": "Täglich",
  "hours.freeOutdoor": "Freier Zugang (Außenbereich)",
  "hours.free": "Freier Zugang",
  "hours.closed": "Geschlossen",
  "hours.noData": "Keine Angaben",
  "hours.windowSeparator": " und ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday}, {date}",

  "access.unknown": "Bitte erfragen",
  "access.stepFree": "Stufenlos zugänglich (überprüft)",
  "access.barriers": "Mit Stufen oder Hindernissen (überprüft)",
  "access.seeNote": "Überprüft: siehe Hinweis",
  "certainty.interpretive": "Interpretationsmodell",
  "certainty.interpretive.description": "Ein Museumsstück, das aus Fotografien modelliert wurde. Nur die Vorderseite ist originalgetreu; Relief, Dicke, Rückseite und Maßstab sind angenähert.",
  "demo.full": "Demo · Prüfung ausstehend",
  "claim.pending": "Prüfung ausstehend",
  downloaded: "Auf dieses Gerät heruntergeladen",
  "lightbox.count": "Foto {current} von {total}",
  "lightbox.single": "Vergrößertes Foto",
  "lightbox.close": "Schließen",
  "lightbox.previous": "Vorheriges Foto",
  "lightbox.next": "Nächstes Foto",
  "lightbox.zoom": "Foto vergrößern: {alt}",
};

export default messages;
