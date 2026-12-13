/** Namespace "planner" in Basque. Mirrors es/planner.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"planner"> = {
  "meta.title": "Antolatu zure ibilbidea",
  "meta.description": "Toledo bisigodotik neurrira egindako ibilbide bat: aukeratu gaiak, egunak eta erritmoa, eta gehitu non jan, lo egin eta autoa alokatu.",

  eyebrow: "Plangilea",
  title: "Antolatu zure ibilbidea",
  intro:
    "Aukeratu zerk interesatzen zaitun eta zenbat denbora duzun. Lekuak ordenatzen ditugu historia ulertu dadin eta bideak laburrak izan daitezen. Gero, Nire bidaian, non jan, lo egin eta autoa alokatu aukeratuko duzu.",
  readyMade: "Prest dagoen ibilbide bat nahiago duzu?",
  seeRoutes: "Ikusi proposatutako ibilbideak",

  themes: "Zerk interesatzen zaitu?",
  themesHint: "Bat ere aukeratzen ez baduzu, leku bisigodo guztiak sartzen dira.",
  days: "Zenbat egun?",
  "dayCount.one": "{count} egun",
  "dayCount.other": "{count} egun",
  firstDay: "Lehen eguna",
  dateHint: "Datarekin, egun bakoitzean zer irekitzen den egiaztatzen dugu.",
  from: "Noiztik",
  to: "Noiz arte",
  startTown: "Hemen hasten zara",
  timeError: "Amaiera-orduak hasiera-orduaren ondorengoa izan behar du.",
  transport: "Nola mugitzen zara?",
  "transport.walk": "Oinez",
  "transport.car": "Autoz",
  pace: "Erritmoa",
  "pace.relaxed": "Lasaia",
  "pace.relaxed.hint": "Egunean 5 orduko bisitak inguru",
  "pace.balanced": "Orekatua",
  "pace.balanced.hint": "Egunean 7 ordu inguru",
  "pace.full": "Trinkoa",
  "pace.full.hint": "Ordutegi osoa",
  paceNote: "{hint}, bazkaria kontuan hartu gabe.",
  profile: "Nola bidaiatzen duzu",
  "profile.general": "Orokorra",
  "profile.family": "Familian",
  "profile.expert": "Aditua",
  includeOther: "Sartu gai berberetako ondare ez-bisigodoa",
  stepFree: "Mailarik gabeko sarbidea behar dut",

  preview: "Zure ibilbidea",
  noMatch: "Ez dago gai horietara egokitzen den lekurik. Saiatu beste batzuekin edo sartu ondare ez-bisigodoa.",
  adjust: "Doitu aukerak ibilbidea ikusteko.",
  day: "{day}. eguna",
  freeDay: "Librea: ez dago egokitzen den lekurik.",
  lunchNote: "Egun bakoitzak bazkaltzeko ordu bat dauka, 13:00 eta 15:00 artean. Ordu zehatzak berrikustean ikusiko dituzu.",
  leftovers: "Ez dira sartzen: {places}. Saiatu egun gehiagorekin edo erritmo trinkoago batekin.",
  "leftoversNote.one": "Ez dira egunean sartzen: {places}. Saiatu egun gehiagorekin edo erritmo trinkoago batekin.",
  "leftoversNote.other": "Ez dira {count} egunetan sartzen: {places}. Saiatu egun gehiagorekin edo erritmo trinkoago batekin.",
  propose: "Berrikusi eta gehitu nire bidaiara",
  replaces: "Orain zure bidaian dituzun geldiuneak ordezkatuko ditu; onartu aurretik ikusiko duzu.",
  goToTrip: "Joan Nire bidaiara eta aukeratu non jan eta lo egin",
};

export default messages;
