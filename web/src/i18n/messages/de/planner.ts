/** Namespace "planner" in German. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Planen Sie Ihre Tour",
  "meta.description": "Eine maßgeschneiderte Tour durch das westgotische Toledo: Wählen Sie Themen, Tage und Tempo und fügen Sie hinzu, wo Sie essen, übernachten und ein Auto mieten.",

  eyebrow: "Planer",
  title: "Planen Sie Ihre Tour",
  intro:
    "Wählen Sie, was Sie interessiert und wie viel Zeit Sie haben. Wir ordnen die Orte so, dass die Geschichte verständlich wird und die Wege kurz bleiben. Danach wählen Sie in Meine Reise, wo Sie essen, übernachten und ein Auto mieten.",
  readyMade: "Lieber eine fertige Tour?",
  seeRoutes: "Vorgeschlagene Routen ansehen",

  themes: "Was interessiert Sie?",
  themesHint: "Wenn Sie keines wählen, sind alle westgotischen Orte dabei.",
  days: "Wie viele Tage?",
  "dayCount.one": "{count} Tag",
  "dayCount.other": "{count} Tage",
  firstDay: "Erster Tag",
  dateHint: "Mit Datum prüfen wir, was an jedem Tag geöffnet hat.",
  from: "Von",
  to: "Bis",
  startTown: "Sie starten in",
  timeError: "Die Endzeit muss nach der Startzeit liegen.",
  transport: "Wie sind Sie unterwegs?",
  "transport.walk": "Zu Fuß",
  "transport.car": "Mit dem Auto",
  pace: "Tempo",
  "pace.relaxed": "Gemütlich",
  "pace.relaxed.hint": "Etwa 5 Stunden Besichtigungen pro Tag",
  "pace.balanced": "Ausgewogen",
  "pace.balanced.hint": "Etwa 7 Stunden pro Tag",
  "pace.full": "Intensiv",
  "pace.full.hint": "Den ganzen Zeitraum",
  paceNote: "{hint}, ohne Mittagessen.",
  profile: "Sie reisen",
  "profile.general": "Allgemein",
  "profile.family": "Mit Familie",
  "profile.expert": "Als Fachpublikum",
  includeOther: "Nicht-westgotisches Kulturerbe zu denselben Themen einbeziehen",
  stepFree: "Ich brauche stufenlosen Zugang",

  preview: "Ihre Tour",
  noMatch: "Kein Ort passt zu diesen Themen. Versuchen Sie andere oder beziehen Sie das nicht-westgotische Kulturerbe ein.",
  adjust: "Passen Sie die Optionen an, um die Tour zu sehen.",
  day: "Tag {day}",
  freeDay: "Frei: Es bleiben keine passenden Orte übrig.",
  lunchNote: "Jeder Tag enthält eine Stunde zum Mittagessen zwischen 13:00 und 15:00 Uhr. Die genauen Zeiten sehen Sie bei der Prüfung.",
  leftovers: "Passen nicht hinein: {places}. Versuchen Sie es mit mehr Tagen oder einem intensiveren Tempo.",
  "leftoversNote.one": "Passen nicht in den Tag: {places}. Versuchen Sie es mit mehr Tagen oder einem intensiveren Tempo.",
  "leftoversNote.other": "Passen nicht in die {count} Tage: {places}. Versuchen Sie es mit mehr Tagen oder einem intensiveren Tempo.",
  propose: "Prüfen und zu meiner Reise hinzufügen",
  replaces: "Ersetzt die Stationen, die Sie jetzt in Ihrer Reise haben; Sie sehen es, bevor Sie annehmen.",
  goToTrip: "Zu Meine Reise und wählen, wo Sie essen und übernachten",
};

export default messages;
