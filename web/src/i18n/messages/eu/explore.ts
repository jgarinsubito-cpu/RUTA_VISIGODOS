/** Namespace "explore" in Basque. Mirrors es/explore.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"explore"> = {
  "composer.title": "Galdetu zure gidari",
  "composer.inputLabel": "Zure galdera zure gidari",
  "composer.placeholder": "Galdetu ibilbideari edo zure bidaiari buruz…",
  "composer.send": "Bidali galdera zure gidari",
  "composer.sendShort": "Bidali",
  "composer.open": "Ireki zure gida",
  "composer.suggestions": "Iradokitako galderak",

  zone: "Eremua",
  allLocalities: "Guztiak",
  account: "Zure kontua eta lehentasunak",
  "search.label": "Bilatu lekuak izenaren edo gaiaren arabera",
  "search.placeholder": "Bilatu lekuak, gaiak…",
  "search.clear": "Garbitu bilaketa",

  "hero.intro": "{intro} Arakatu zure erritmoan, sortu zure egunera egokitzen den bidaia bat edo galdetu zure gidari, ibilbideko iturriekin erantzuten duen adimen artifizial bati.",
  "hero.createTrip": "Sortu nire bidaia",
  "hero.explore": "Arakatu ibilbidea",
  "hero.introduction": "{title}: nor izan ziren bisigodoak eta zer dagoen ibilbide honetan",
  "hero.tripStops.one": "Zure bidaian geldiune {count} duzu gailu honetan.",
  "hero.tripStops.other": "Zure bidaian {count} geldiune dituzu gailu honetan.",
  "hero.viewTrip": "Ikusi Nire bidaia",
  "hero.photoCredit": "{name} · Argazkia: {author}, {license}",

  themes: "Gaiak",
  allThemes: "Gai guztiak",
  matches: "{sites} leku eta {routes} ibilbide bat datoz",

  "empty.query": "Ez dago emaitzarik «{query}» bilaketarako.",
  "empty.filters": "Ez dago emaitzarik iragazki hauekin.",
  "empty.hint": "Saiatu beste hitz batekin, beste eremu batekin edo beste gai batekin.",
  clearFilters: "Garbitu iragazkiak",

  routes: "Ibilbideak",
  viewAll: "Ikusi guztiak",
  noRoutes: "Ez dago iragazki hauetara egokitzen den ibilbiderik.",

  places: "Lekuak",
  "places.filtered": "{shown} / {total}",
  "places.count.one": "{count} leku",
  "places.count.other": "{count} leku",
  "interests.first": "Lehenengo, interesatzen zaizuna: {themes}.",
  "interests.change": "Aldatu",
  "interests.ask": "{link} eta lekuak zuretzat ordenatuko ditugu.",
  "interests.askLink": "Esaguzu zerk interesatzen zaitun",
  "places.otherIntro": "{intro} Fitxa bakoitzak ondare ez-bisigodo gisa adierazten du.",
  noPlaces: "Ez dago iragazki hauetara egokitzen den lekurik.",
  photoCredits: "Argazki bakoitzaren egilea eta lizentzia bere fitxan daude.",

  "route.error": "Ezin izan da zure bidaiarako ibilbidea kalkulatu. Saiatu berriro.",
  "route.adapt": "Erabili ibilbide hau nire bidaian",
  "route.ask": "Galdetu ibilbide honi buruz",
  "route.askPrompt": "Kontatu iezadazu «{name}» ibilbideari buruz",
  "route.guided": "Gidatutako ibilbidea",
  "route.car": "Auto modua",
  "route.help.pending": "Berrikusteko aldaketa bat dago zain. Onartu edo baztertu beste ibilbide bat egokitu aurretik.",
  "route.help.following": "Zure bidaiak ibilbide hau jarraitzen du dagoeneko. Berriro egokitu dezakezu zure uneko data eta ordutegiarekin.",
  "route.help.replace": "Aurretik eta ondoren ikusiko duzu: ibilbideak zure uneko bidaiako geldiuneak ordezkatuko lituzke. Ez da ezer aldatzen onartu arte.",
  "route.help.new": "Ordutegiak zure data eta hasiera-orduarekin kalkulatuko ditugu. Ez da ezer aldatzen onartu arte.",
};

export default messages;
