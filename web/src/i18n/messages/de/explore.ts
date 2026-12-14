/** Namespace "explore" in German. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Ihren Guide fragen",
  "composer.inputLabel": "Ihre Frage an Ihren Guide",
  "composer.placeholder": "Fragen Sie zur Route oder zu Ihrer Reise…",
  "composer.send": "Frage an Ihren Guide senden",
  "composer.sendShort": "Senden",
  "composer.open": "Ihren Guide öffnen",
  "composer.suggestions": "Vorgeschlagene Fragen",

  zone: "Gebiet",
  allLocalities: "Alle",
  account: "Ihr Konto und Ihre Einstellungen",
  "search.label": "Orte nach Name oder Thema suchen",
  "search.placeholder": "Orte, Themen suchen…",
  "search.clear": "Suche löschen",

  "hero.intro": "{intro} Erkunden Sie in Ihrem Tempo, stellen Sie eine Reise zusammen, die in Ihren Tag passt, oder fragen Sie Ihren Guide, eine künstliche Intelligenz, die mit den Quellen der Route antwortet.",
  "hero.createTrip": "Meine Reise erstellen",
  "hero.explore": "Die Route erkunden",
  "hero.introduction": "{title}: wer die Westgoten waren und was diese Route bietet",
  "hero.tripStops.one": "Sie haben {count} Station in Ihrer Reise auf diesem Gerät.",
  "hero.tripStops.other": "Sie haben {count} Stationen in Ihrer Reise auf diesem Gerät.",
  "hero.viewTrip": "Meine Reise ansehen",
  "hero.photoCredit": "{name} · Foto: {author}, {license}",

  themes: "Themen",
  allThemes: "Alle Themen",
  matches: "{sites} Orte und {routes} Routen passen",

  "empty.query": "Keine Ergebnisse für „{query}“.",
  "empty.filters": "Keine Ergebnisse mit diesen Filtern.",
  "empty.hint": "Versuchen Sie ein anderes Wort, ein anderes Gebiet oder ein anderes Thema.",
  clearFilters: "Filter löschen",

  routes: "Routen",
  viewAll: "Alle ansehen",
  noRoutes: "Keine Route passt zu diesen Filtern.",

  places: "Orte",
  "places.filtered": "{shown} von {total}",
  "places.count.one": "{count} Ort",
  "places.count.other": "{count} Orte",
  "interests.first": "Zuerst, was Sie interessiert: {themes}.",
  "interests.change": "Ändern",
  "interests.ask": "{link}, dann ordnen wir die Orte für Sie.",
  "interests.askLink": "Sagen Sie uns, was Sie interessiert",
  "places.otherIntro": "{intro} Die Infoseite jedes dieser Orte kennzeichnet ihn als nicht-westgotisches Kulturerbe.",
  noPlaces: "Kein Ort passt zu diesen Filtern.",
  photoCredits: "Urheber und Lizenz jedes Fotos finden Sie auf seiner Infoseite.",

  "route.error": "Die Route für Ihre Reise konnte nicht berechnet werden. Versuchen Sie es erneut.",
  "route.adapt": "Diese Route für meine Reise übernehmen",
  "route.ask": "Zu dieser Route fragen",
  "route.askPrompt": "Erzählen Sie mir von der Route „{name}“",
  "route.guided": "Geführter Rundgang",
  "route.car": "Automodus",
  "route.help.pending": "Eine Änderung wartet auf Ihre Prüfung. Nehmen Sie sie an oder verwerfen Sie sie, bevor Sie eine andere Route anpassen.",
  "route.help.following": "Ihre Reise folgt bereits dieser Route. Sie können sie mit Ihrem aktuellen Datum und Zeitplan erneut anpassen.",
  "route.help.replace": "Sie sehen vorher und nachher: Die Route würde die Stationen Ihrer aktuellen Reise ersetzen. Nichts ändert sich, bevor Sie annehmen.",
  "route.help.new": "Wir berechnen die Zeiten mit Ihrem Datum und Ihrer Startzeit. Nichts ändert sich, bevor Sie annehmen.",
};

export default messages;
