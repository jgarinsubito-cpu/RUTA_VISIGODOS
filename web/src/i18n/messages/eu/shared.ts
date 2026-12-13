/** Namespace "shared" in Basque. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(beste fitxa batean irekitzen da)",

  "carousel.previous": "{label}: ikusi aurrekoak",
  "carousel.next": "{label}: ikusi gehiago",

  "certainty.excavated": "Indusia",
  "certainty.restored": "Berrezarria",
  "certainty.hypothesis": "Hipotesia",
  "certainty.geophysical": "Aztarna geofisikoa",
  "certainty.excavated.description": "Indusketan aurkitutakoa, dagoen bezala.",
  "certainty.restored.description": "Indusitako aztarnetatik eta ezagutzen diren paraleloetatik osatua.",
  "certainty.hypothesis.description": "Nolakoa izan zitekeenaren proposamen bat; ez dago hura berresten duen aztarnarik.",
  "certainty.geophysical.description": "Lur azpian prospekzioak detektatutako oina, indusi gabe.",
  "certainty.legend": "Zer esan nahi dute zigiluek?",

  "claim.source": "Iturria:",
  "claim.page": "{page}. or.",
  "claim.basis": "Zeren oinarrian dagoen",

  "date.legend": "Data",
  "date.none": "Datarik gabe",
  "date.today": "Gaur",
  "date.tomorrow": "Bihar",
  "date.other": "Beste data bat",
  "date.otherButton": "Beste data bat…",

  "demo.badge": "Demoa",
  "demo.title": "Baliozkotzeko zain dagoen erakustaldi-edukia",
  "demo.srSuffix": "· baliozkotzeko zain",
  nonVisigothic: "Ondare ez-bisigodoa",

  "notice.undo": "Desegin",
  "notice.close": "Itxi oharra",

  "piece.provenance": "Jatorria:",
  "piece.foundHere": "Hemen aurkitu zen. Gaur {museum}(e)n dago.",
  "piece.claims": "{name}(r)i buruz dakiguna",
  "piece.label": "Museoko kartela",

  "route.meta.one": "{transport} · {duration} inguru · {count} geldiune",
  "route.meta.other": "{transport} · {duration} inguru · {count} geldiune",
  "route.view": "Ikusi ibilbidea",

  "site.interest": "Interesatzen zaizu: {themes}",
  "site.inTrip": "Zure bidaian · {time}",
  "site.saved": "Gordeta",
  "site.visit": "Bisita: {duration} inguru",

  "image.placeholder": "{name}(r)en behin-behineko irudia",
  "image.photoCredit": "Argazkia: {author} · {license}",
  "image.provisional": "Behin-behineko irudia",
  "image.provisionalCredit": "Behin-behineko irudia · {credit}",

  "hours.verifiedOn": "Ordutegia {date}(e)an egiaztatua",
  "hours.verified": "Ordutegia egiaztatuta",
  "hours.example": "Adibidezko ordutegia (egiaztatu gabea)",
  "hours.unknown": "Joan aurretik kontsultatu",
  "hours.everyDay": "Egun guztietan",
  "hours.freeOutdoor": "Sarrera librea (kanpoko espazioa)",
  "hours.free": "Sarrera librea",
  "hours.closed": "Itxita",
  "hours.noData": "Daturik gabe",
  "hours.windowSeparator": " eta ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "Kontsultatu",
  "access.stepFree": "Mailarik gabe irisgarria (egiaztatua)",
  "access.barriers": "Mailekin edo oztopoekin (egiaztatua)",
  "access.seeNote": "Egiaztatua: ikusi oharra",
  "certainty.interpretive": "Interpretazio-eredua",
  "certainty.interpretive.description": "Argazkietatik abiatuta modelatutako museoko pieza. Aurrealdea bakarrik da fidela; erliebea, loditasuna, atzealdea eta eskala hurbilekoak dira.",
  "demo.full": "Demo · baliozkotzeko zain",
  "claim.pending": "Baliozkotzeko zain",
  downloaded: "Gailu honetan deskargatua",
  "lightbox.count": "{current}. argazkia, {total}tik",
  "lightbox.single": "Argazki handitua",
  "lightbox.close": "Itxi",
  "lightbox.previous": "Aurreko argazkia",
  "lightbox.next": "Hurrengo argazkia",
  "lightbox.zoom": "Handitu argazkia: {alt}",
};

export default messages;
