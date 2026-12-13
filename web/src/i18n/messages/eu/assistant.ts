/** Namespace "assistant" in Basque. Mirrors es/assistant.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  lowerableWords: "eta",
  "evidence.D": "Dokumentatuta dago: {body}.",
  "evidence.I": "{attribution}(r)en arabera, {body}.",
  "evidence.I.noAttribution": "Ikerketaren interpretazio baten arabera, {body}.",
  "evidence.H": "Hipotesi baten arabera: {body}.",
  "evidence.T": "Tradizioaren arabera, {body}.",

  "list.and": "eta",
  "list.or": "edo",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (ondare ez-bisigodoa)",
  "place.related.one": "Lotutako lekua: {places}.",
  "place.related.other": "Lotutako lekuak: {places}.",

  "abstain.lead": "Onartutako iturrietan ez dago horri buruzko informaziorik, beraz nahiago dut ez asmatu.",
  "abstain.related": "{lead}\n\n{place}(r)i buruz jasota dagoena: {claim}",
  "abstain.examples": "{lead}\n\nOnartutako fitxek jasotzen dutena kontatu dezaket, adibidez {examples}.",
  "abstain.askExample": "{lead}\n\nIbilbideko lekuei buruz galdetu dezakezu, adibidez {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "Galdetzen duzun guztia ez dago onartutako iturrietan; hau da jasota dagoena:",
  "heritage.family": "Modu errazean kontatuko dizut:",
  "mixed.noHeritage": "Alderdi historikoari dagokionez, onartutako iturrietan ez dago informaziorik.",

  "unsupported.parking": "aparkalekua",
  "unsupported.prices": "prezioak eta sarrerak",
  "unsupported.food": "jatetxeak",
  "unsupported.transport": "garraio publikoa",

  "honesty.mixed":
    "Geldiune hauen ordutegiak adibidezkoak dira (egiaztatu gabeak) edo egiaztatu gabe daude: berretsi ezazu webgune ofizialean joan aurretik.",
  "honesty.example": "Geldiune hauen ordutegiak adibidezkoak dira (egiaztatu gabeak): berretsi ezazu webgune ofizialean joan aurretik.",
  "honesty.unknown": "Geldiune hauen ordutegiak egiaztatu gabe daude: berretsi ezazu joan aurretik.",

  "plan.how.car": "oinez egindako bisita eta autoz egindako bidea konbinatuz",
  "plan.how.walk": "oinez",
  "plan.intro": "«{route}» ibilbidea proposatzen dizut: {duration} inguru, {how}. Geldiuneak: {stops}.",
  "plan.introFamily": "Familiarekin ateratzeko «{route}» ibilbidea proposatzen dizut: {duration} inguru, {how}. Geldiuneak: {stops}.",
  "plan.tight": "Baliteke eskura duzun denborarako ({available}) justua izatea; plangileak abisatuko dizu zerbait ez badator bat.",
  "plan.needsCar": "Ibilbide honek autoa behar du, eta zure bidaia oinez egiteko konfiguratuta dago.",
  "plan.limitations": "Kontuan hartzeko: {limitations}.",
  "plan.stepFree": "Mailarik gabeko sarbidea behar duzula adierazi duzu: geldiune hauen irisgarritasuna egiaztatu gabe dago.",
  "plan.slopes": "Aldapak saihestea eskatu duzu: ez daukagu egiaztatutako aldapen daturik oinezko ibilbide honetarako.",
  "plan.relaxed": "Lasai joateko, geldiune gutxiago hauta ditzakezu: plangileak orduak berriro kalkulatzen ditu bat kentzean.",
  "plan.otherNeeds": "Honako hau ere kontuan hartzen dugu: {needs}; ez dago geldiune hauen inguruko daturik egiaztatuta.",
  "plan.familyStory": "Haurrekin, {place} lekuan familientzako kontakizun labur bat dago: «{title}».",
  "plan.allIn": "Geldiune guzti hauek zure bidaian dituzu dagoeneko.",
  "plan.useRoute": "Egokitzen bazaizu, ibilbide hau zure bidaian erabil dezakezu: aurretik eta ondoren nola geldituko den ikusiko duzu, ezer berretsi aurretik.",
  "need.low-vision": "ikusmen urria",
  "need.hearing": "gortasuna edo entzumen-gutxiegitasuna",
  "need.quiet": "leku lasaiak",

  "site.visit": "{place}: {duration} inguruko bisita.",
  "site.approximate": "Mapako kokapena gutxi gorabeherakoa da.",
  "site.unsupported": "Eskura ditugun datuetan ez dago {topics} buruzko informaziorik; kontsultatu webgune ofiziala.",
  "site.inTrip": "Zure bidaian dago dagoeneko.",
  "site.add": "Nahi baduzu, zure bidaiara gehi dezakezu: ordutegia nola geldituko den ikusiko duzu, berretsi aurretik.",

  "travel.unsupported":
    "Eskura ditugun datuetan ez dago {topics} buruzko informaziorik; kontsultatu leku bakoitzaren webgune ofiziala.\n\nEmango dizkizudana: bisiten iraupena, {hours} eta {routes} ibilbideak.",
  "travel.unsupportedWithRoute":
    "Eskura ditugun datuetan ez dago {topics} buruzko informaziorik; kontsultatu leku bakoitzaren webgune ofiziala.\n\nEmango dizkizudana: bisiten iraupena, {hours} eta {routes} ibilbideak, adibidez «{route}».",
  "travel.hours.verified": "egiaztatutako ordutegiak, dauden tokian",
  "travel.hours.example": "adibidezko ordutegiak (egiaztatu gabeak)",
  "travel.routes.demo": "erakustaldiko",
  "travel.routes.proposed.one": "proposatutako",
  "travel.routes.proposed.other": "proposatutako",
  "pending.mark": "baliozkotzeko zain",
  "pending.note": "Erantzun honen zati bat baliozkotzeko zain dauden fitxetan oinarritzen da: iturrietan adierazita daude.",
  "travel.option.car": "«{route}» (autoz, {duration} inguru)",
  "travel.option.walk": "«{route}» (oinez, {duration} inguru)",
  "travel.overview.one":
    "Bisita antolatzen lagun zaitzaket {routes} ibilbide batekin: {options}.\n\nLeku bakoitzeko bisitaren iraupena eta {hours} ere esan ditzaket. Esadazu zenbat denbora duzun edo zerk interesatzen zaitun.",
  "travel.overview.other":
    "Bisita antolatzen lagun zaitzaket {routes} {count} ibilbiderekin: {options}.\n\nLeku bakoitzeko bisitaren iraupena eta {hours} ere esan ditzaket. Esadazu zenbat denbora duzun edo zerk interesatzen zaitun.",

  "prompt.stopHours": "Zer ordutegi dute geldiune hauek?",

  "day.1": "al.",
  "day.2": "ar.",
  "day.3": "az.",
  "day.4": "og.",
  "day.5": "or.",
  "day.6": "lr.",
  "day.7": "ig.",
  "hours.windowSeparator": " eta ",
  "hours.closed": "itxita",
  "hours.unknown": "Ordutegia: egiaztatu gabe. Kontsultatu webgune ofiziala joan aurretik.",
  "hours.example": "Adibidezko ordutegia (egiaztatu gabea)",
  "hours.verified": "Ordutegia egiaztatuta",
  "hours.verifiedOn": "Ordutegia {date}(e)an egiaztatua",
  "hours.alwaysOpen": "{prefix}: ordutegi finkorik gabeko kanpoko espazioa; sarbide-baldintzak egiaztatu gabe daude.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: ez dago ordu-tarterik erregistratuta.",
  "access.unknown": "Irisgarritasuna: egiaztatu gabe.",
  "access.stepFree": "Mailarik gabeko sarbidea (egiaztatua).",
  "access.limited": "Sarbide mugatua (egiaztatua).",
  "access.limitedNote": "Sarbide mugatua (egiaztatua): {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
};

export default messages;
