/** Namespace "assistant" in Catalan. Mirrors es/assistant.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  lowerableWords: "el la els les l' un una uns unes alguns algunes part en de interpretació",
  "evidence.D": "Està documentat que {body}.",
  "evidence.I": "Segons {attribution}, {body}.",
  "evidence.I.noAttribution": "Segons una interpretació de la recerca, {body}.",
  "evidence.H": "Una hipòtesi planteja que {body}.",
  "evidence.T": "Segons la tradició, {body}.",

  "list.and": "i",
  "list.or": "o",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (patrimoni no visigòtic)",
  "place.related.one": "Lloc relacionat: {places}.",
  "place.related.other": "Llocs relacionats: {places}.",

  "abstain.lead": "A les fonts aprovades no consta informació sobre això, així que prefereixo no inventar-ho.",
  "abstain.related": "{lead}\n\nEl que sí que està recollit sobre {place}: {claim}",
  "abstain.examples": "{lead}\n\nPuc explicar-te el que sí que recullen les fitxes aprovades, per exemple {examples}.",
  "abstain.askExample": "{lead}\n\nPots preguntar-me pels llocs de la ruta, per exemple {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "No tot el que preguntes consta a les fonts aprovades; això és el que sí que està recollit:",
  "heritage.family": "T'ho explico de manera senzilla:",
  "mixed.noHeritage": "Sobre la part històrica, no consta informació a les fonts aprovades.",

  "unsupported.parking": "aparcament",
  "unsupported.prices": "preus i entrades",
  "unsupported.food": "restauració",
  "unsupported.transport": "transport públic",

  "honesty.mixed":
    "Els horaris d'aquestes parades són d'exemple (no verificats) o estan sense verificar: confirma'ls al web oficial abans d'anar-hi.",
  "honesty.example": "Els horaris d'aquestes parades són d'exemple (no verificats): confirma'ls al web oficial abans d'anar-hi.",
  "honesty.unknown": "Els horaris d'aquestes parades estan sense verificar: confirma'ls abans d'anar-hi.",

  "plan.how.car": "combinant visita a peu i trajecte en cotxe",
  "plan.how.walk": "a peu",
  "plan.intro": "Et proposo la ruta «{route}»: unes {duration} {how}. Parades: {stops}.",
  "plan.introFamily": "Per a una sortida en família et proposo la ruta «{route}»: unes {duration} {how}. Parades: {stops}.",
  "plan.tight": "Pot quedar justa per al temps disponible ({available}); el planificador t'avisarà si alguna cosa no encaixa.",
  "plan.needsCar": "Aquesta ruta requereix cotxe i el teu viatge està configurat a peu.",
  "plan.limitations": "Cal tenir en compte: {limitations}.",
  "plan.stepFree": "Has indicat que necessites accés sense esglaons: l'accessibilitat d'aquestes parades està sense verificar.",
  "plan.slopes": "Has demanat evitar pujades: no tenim dades verificades de pendents en aquest recorregut a peu.",
  "plan.relaxed": "Per anar-hi amb calma, pots quedar-te amb menys parades: el planificador recalcula les hores en treure'n una.",
  "plan.otherNeeds": "També tenim en compte: {needs}; no hi ha dades verificades d'aquestes parades sobre això.",
  "plan.familyStory": "Amb nens, a {place} hi ha un relat breu pensat per a famílies: «{title}».",
  "plan.allIn": "Ja tens totes aquestes parades al teu viatge.",
  "plan.useRoute": "Si t'encaixa, pots fer servir aquesta ruta al teu viatge: veuràs l'abans i el després abans de confirmar res.",
  "need.low-vision": "baixa visió",
  "need.hearing": "sordesa o hipoacúsia",
  "need.quiet": "llocs tranquils",

  "site.visit": "{place}: visita d'unes {duration}.",
  "site.approximate": "La ubicació del mapa és aproximada.",
  "site.unsupported": "A les dades disponibles no consta informació sobre {topics}; consulta el web oficial.",
  "site.inTrip": "Ja és al teu viatge.",
  "site.add": "Si vols, pots afegir-lo al teu viatge: veuràs com queda l'horari abans de confirmar.",

  "travel.unsupported":
    "A les dades disponibles no consta informació sobre {topics}; consulta el web oficial de cada lloc.\n\nEl que sí que et puc donar són durades de visita, {hours} i les rutes {routes}.",
  "travel.unsupportedWithRoute":
    "A les dades disponibles no consta informació sobre {topics}; consulta el web oficial de cada lloc.\n\nEl que sí que et puc donar són durades de visita, {hours} i les rutes {routes}, per exemple «{route}».",
  "travel.hours.verified": "horaris comprovats allà on n'hi ha",
  "travel.hours.example": "horaris d'exemple (no verificats)",
  "travel.routes.demo": "de demostració",
  "travel.routes.proposed.one": "proposada",
  "travel.routes.proposed.other": "proposades",
  "pending.mark": "pendent de validació",
  "pending.note": "Una part d'aquesta resposta es recolza en fitxes pendents de validació: estan assenyalades a les fonts.",
  "travel.option.car": "«{route}» (en cotxe, unes {duration})",
  "travel.option.walk": "«{route}» (a peu, unes {duration})",
  "travel.overview.one":
    "Et puc ajudar a organitzar la visita amb una ruta {routes}: {options}.\n\nTambé et puc dir quant dura la visita a cada lloc i els seus {hours}. Digues-me quant de temps tens o què t'interessa.",
  "travel.overview.other":
    "Et puc ajudar a organitzar la visita amb {count} rutes {routes}: {options}.\n\nTambé et puc dir quant dura la visita a cada lloc i els seus {hours}. Digues-me quant de temps tens o què t'interessa.",

  "prompt.stopHours": "Quins horaris tenen aquestes parades?",

  "day.1": "dl.",
  "day.2": "dt.",
  "day.3": "dc.",
  "day.4": "dj.",
  "day.5": "dv.",
  "day.6": "ds.",
  "day.7": "dg.",
  "hours.windowSeparator": " i ",
  "hours.closed": "tancat",
  "hours.unknown": "Horari: sense verificar. Consulta el web oficial abans d'anar-hi.",
  "hours.example": "Horari d'exemple (no verificat)",
  "hours.verified": "Horari verificat",
  "hours.verifiedOn": "Horari verificat el {date}",
  "hours.alwaysOpen": "{prefix}: espai exterior sense horari fix; les condicions d'accés estan sense verificar.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: sense franges registrades.",
  "access.unknown": "Accessibilitat: sense verificar.",
  "access.stepFree": "Accés sense esglaons (verificat).",
  "access.limited": "Accés amb limitacions (verificat).",
  "access.limitedNote": "Accés amb limitacions (verificat): {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
};

export default messages;
