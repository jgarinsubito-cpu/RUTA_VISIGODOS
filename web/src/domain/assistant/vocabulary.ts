/**
 * The assistant's fixed vocabulary (no content): words that mark travel, history and plan
 * requests, keyword matching, and the phrases that name a site. The route's own names and objects
 * are content (Showcase.heritageKeywords, Site.aliases, Route.keywords). Entries ending in "*"
 * match any word with that prefix. All entries are normalized (lowercase, no accents).
 *
 * Spanish is the reference vocabulary (the lists the editorial validator checks aliases against).
 * Each other language adds its own intent words; the router matches the union of all languages,
 * whatever the page language, because visitors mix languages ("horario of San Román?").
 */
import type { Site } from "@/domain/types";
import type { Locale } from "@/i18n/locales";
import { hasPhrase, normalize, unique } from "./text";

export const TRAVEL_KEYWORDS = [
  "horario*", "abierto*", "abre", "abren", "cierra*", "llegar", "llego", "llega", "coche", "aparca*",
  "parking", "cuanto tarda", "cuanto tiempo", "cuanto dura", "tarda*", "dura", "duracion", "plan",
  "planes", "planifica*", "planea*", "organiza*", "ruta*", "itinerario*", "recorrido*", "viaje*",
  "medio dia", "un dia", "una manana", "una tarde", "fin de semana", "nino*", "familia*", "carrito",
  "accesib*", "silla de ruedas", "escalon*", "entrada*", "precio*", "cuesta dinero", "visitar",
  "visita", "ver en", "que ver", "a pie", "andando", "caminando", "distancia", "lejos", "cerca",
  "transporte", "autobus", "tren", "anadir", "anade", "incluir", "mi viaje", "horas", "cuando abre",
];

/** Generic historical wording; the route's own names and objects come from Showcase.heritageKeywords. */
export const GENERIC_HERITAGE_KEYWORDS = [
  "historia*", "historic*", "que es", "que era", "que son", "que eran", "por que", "quien fue",
  "quienes fueron", "siglo*", "arqueolog*", "excavacion*", "yacimiento*", "hallazgo*", "descubri*",
  "epoca", "origen", "significado", "leyenda*", "tradicion*", "cuentame", "hablame", "explicame", "piezas",
];

export const PLAN_KEYWORDS = [
  "plan", "planes", "planifica*", "planea*", "organiza*", "itinerario*", "recorrido*", "ruta*",
  "medio dia", "un dia", "una manana", "una tarde", "fin de semana", "que ver", "que visitar",
  "que hacer",
];

/** Narrower travel topics the local composer answers differently. */
export type TravelTopic = "access" | "gettingThere" | "halfDay" | "parking" | "prices" | "food" | "publicTransport";

/** One language's intent words. Travel = every travel topic except food, plus hours/family/plan/general. */
interface Lexicon {
  heritage: string[];
  plan: string[];
  hours: string[];
  family: string[];
  /** Visiting, adding to the trip, the trip itself. */
  general: string[];
  topics: Record<TravelTopic, string[]>;
  /** "I have N hours": a plan request. Tested against normalized text. */
  hoursAvailable: RegExp;
}

const ES_TOPICS: Record<TravelTopic, string[]> = {
  access: ["accesib*", "silla de ruedas", "escalon*", "carrito"],
  gettingThere: ["llegar", "llego", "llega", "coche", "distancia", "lejos", "cerca", "tarda*", "andando", "a pie"],
  halfDay: ["medio dia", "una manana", "una tarde"],
  parking: ["aparca*", "parking"],
  prices: ["precio*", "entrada*", "cuesta dinero", "tarifa*", "gratis"],
  food: ["restaurante*", "comer", "comida", "cafeteria*"],
  publicTransport: ["autobus*", "tren", "taxi"],
};

const ES_HOURS_AVAILABLE = /\btengo (\d+|una|dos|tres|cuatro) horas?\b/;

/**
 * Words of the other languages. Kept away from Spanish words with another meaning ("fecha",
 * "marcha", "porque", "visitaba"), so a Spanish question routes exactly as before.
 */
const LEXICONS: Record<Exclude<Locale, "es">, Lexicon> = {
  en: {
    heritage: [
      "history", "histor*", "what was", "what were", "why", "who was", "who were",
      "centur*", "archaeolog*", "archeolog*", "excavation*", "discover*", "found", "origin", "origins",
      "meaning", "legend*", "tradition*", "tell me", "explain*",
    ],
    plan: [
      "plan", "plans", "planning", "itinerar*", "route*", "half a day", "half day", "one day", "a day", "weekend", "what to see",
      "what to visit", "what to do", "organise", "organize",
    ],
    hours: ["opening hours", "opening times", "hours", "open*", "closed", "closes", "closing", "timetable", "schedule*", "when does"],
    family: ["child*", "kid*", "famil*", "stroller", "pram", "pushchair"],
    general: ["visit", "visiting", "trip", "trips", "my trip", "add"],
    topics: {
      access: ["accessib*", "wheelchair*", "step free", "steps", "stairs", "stroller", "pushchair"],
      gettingThere: ["get there", "getting there", "how far", "distance", "far", "near*", "walk*", "on foot", "by car", "car", "drive", "how long", "duration", "take"],
      halfDay: ["half a day", "half day", "a morning", "one morning", "an afternoon", "one afternoon"],
      parking: ["parking", "car park", "park the car"],
      prices: ["price*", "ticket*", "cost", "costs", "fee", "fees", "admission", "free"],
      food: ["restaurant*", "eat", "food", "lunch", "dinner", "cafe*"],
      publicTransport: ["bus", "buses", "train*", "taxi", "public transport"],
    },
    hoursAvailable: /\bi (?:have|ve got) (\d+|one|two|three|four) hours?\b/,
  },
  fr: {
    heritage: [
      "histoire*", "historique*", "qu est ce", "c est quoi", "pourquoi", "qui etait", "qui etaient", "siecle*",
      "archeolog*", "fouille*", "decouvert*", "origine*", "signification", "legende*", "tradition*", "raconte*", "explique*",
    ],
    plan: [
      "planifi*", "itineraire*", "parcours", "circuit*", "demi journee", "une journee", "un jour", "week end",
      "que voir", "que visiter", "que faire", "organiser",
    ],
    hours: ["horaire*", "ouvert*", "ouvre*", "ferme", "fermee", "fermes", "fermees", "ferment", "fermeture*"],
    family: ["enfant*", "famill*", "poussette*"],
    general: ["visiter", "visite", "voyage*", "mon voyage", "ajouter"],
    topics: {
      access: ["accessib*", "fauteuil roulant", "sans marches", "escalier*", "poussette*", "pmr"],
      gettingThere: ["y aller", "comment aller", "se rendre", "distance", "loin", "pres", "proche*", "a pied", "en voiture", "voiture", "combien de temps", "duree"],
      halfDay: ["demi journee", "une matinee", "un apres midi"],
      parking: ["parking*", "stationne*", "garer"],
      prices: ["prix", "tarif*", "billet*", "gratuit*", "combien coute"],
      food: ["restaurant*", "manger", "dejeuner", "diner", "cafe*"],
      publicTransport: ["bus", "autobus", "train*", "taxi", "transport en commun", "transports en commun"],
    },
    hoursAvailable: /\bj ai (\d+|une|deux|trois|quatre) heures?\b/,
  },
  pt: {
    heritage: [
      "historia*", "historic*", "o que e", "o que era", "o que foi", "por que", "quem foi", "quem eram", "seculo*",
      "arqueolog*", "escavac*", "descobert*", "origem", "significado", "lenda*", "tradicao", "tradicoes", "conta me", "explica me",
    ],
    plan: [
      "planear", "planejar", "roteiro*", "percurso*", "meio dia", "um dia", "fim de semana",
      "o que ver", "o que visitar", "o que fazer", "organizar",
    ],
    hours: ["horario*", "aberto*", "aberta*", "abre", "abrem", "fechado*", "fechada*", "fecham", "a que horas"],
    family: ["crianca*", "familia*", "carrinho*", "filhos"],
    general: ["visitar", "visita", "viagem", "a minha viagem", "adicionar", "acrescentar"],
    topics: {
      access: ["acessib*", "acessivel", "acessiveis", "cadeira de rodas", "degrau*", "escada*", "carrinho*"],
      gettingThere: ["chegar", "como ir", "distancia", "longe", "perto", "a pe", "de carro", "carro", "quanto tempo", "duracao", "demora*"],
      halfDay: ["meio dia", "uma manha", "uma tarde"],
      parking: ["estacionamento*", "estacionar", "parque de estacionamento"],
      prices: ["preco*", "bilhete*", "ingresso*", "gratuit*", "quanto custa"],
      food: ["restaurante*", "comer", "comida", "almoco", "jantar"],
      publicTransport: ["autocarro*", "onibus", "comboio*", "trem", "taxi", "transporte publico"],
    },
    hoursAvailable: /\btenho (\d+|uma|duas|tres|quatro) horas?\b/,
  },
  it: {
    heritage: [
      "storia*", "storic*", "che cos e", "cos e", "cosa era", "che cosa", "perche", "chi era", "chi erano", "secol*",
      "archeolog*", "scavi", "scavo", "scopert*", "origine", "origini", "significato", "leggend*", "tradizion*", "raccont*", "spiega*",
    ],
    plan: [
      "pianific*", "itinerari*", "percors*", "mezza giornata", "un giorno", "una giornata", "fine settimana",
      "weekend", "cosa vedere", "cosa visitare", "cosa fare", "organizz*",
    ],
    hours: ["orari*", "aperto", "aperta", "aperti", "aperte", "apertura", "apre", "aprono", "chius*", "chiude*"],
    family: ["bambin*", "famigli*", "passeggino", "figli"],
    general: ["visitare", "visita", "viaggio", "il mio viaggio", "aggiungere", "aggiungi"],
    topics: {
      access: ["accessib*", "sedia a rotelle", "gradin*", "barriere", "passeggino"],
      gettingThere: ["arrivare", "come arrivare", "distanza", "lontan*", "vicin*", "a piedi", "in macchina", "macchina", "quanto tempo", "durata"],
      halfDay: ["mezza giornata", "una mattina", "una mattinata", "un pomeriggio"],
      parking: ["parcheggi*"],
      prices: ["prezz*", "bigliett*", "gratis", "gratuit*", "quanto costa"],
      food: ["ristorant*", "mangiare", "pranzo"],
      publicTransport: ["autobus", "treno", "treni", "taxi", "trasporto pubblico", "mezzi pubblici"],
    },
    hoursAvailable: /\bho (\d+|un|una|due|tre|quattro) or[ae]\b/,
  },
  de: {
    heritage: [
      "geschichte*", "historisch*", "was war", "warum", "wer war", "wer waren", "jahrhundert*",
      "archaolog*", "ausgrabung*", "entdeck*", "ursprung", "bedeutung", "legende*", "sage", "tradition*", "erzahl*", "erklar*",
    ],
    plan: [
      "planen", "reiseplan*", "route*", "rundgang", "halben tag", "halber tag", "einen tag", "wochenende",
      "was sehen", "was besichtigen", "was tun", "sehenswurdig*",
    ],
    hours: ["offnungszeit*", "geoffnet", "offen", "offnet", "geschlossen", "schlie*"],
    family: ["kinder*", "kind", "famili*"],
    general: ["besuchen", "besuch", "besichtig*", "reise", "meine reise", "hinzufugen"],
    topics: {
      access: ["barrierefrei*", "rollstuhl*", "stufenlos", "stufe*", "treppe*", "zuganglich*", "kinderwagen"],
      gettingThere: ["hinkommen", "anfahrt", "entfernung", "weit", "nah*", "zu fuss", "mit dem auto", "wie lange", "dauer*"],
      halfDay: ["halben tag", "halber tag", "einen vormittag", "einen nachmittag"],
      parking: ["parken", "parkplatz*", "parkhaus*"],
      prices: ["preis*", "eintritt*", "ticket*", "kostenlos", "was kostet"],
      food: ["restaurant*", "essen", "mittagessen", "abendessen"],
      publicTransport: ["bus", "busse", "zug", "zuge", "taxi", "offentliche verkehrsmittel"],
    },
    hoursAvailable: /\bich habe (\d+|eine|zwei|drei|vier) stunden?\b/,
  },
  ca: {
    heritage: [
      "historia*", "historic*", "que es", "que era", "per que", "qui era", "qui va ser", "segle*", "arqueolog*",
      "excavacio*", "troballa*", "descobert*", "origen", "significat", "llegenda*", "tradicio*", "explica m",
    ],
    plan: [
      "planifica*", "itinerari*", "recorregut*", "mig dia", "un dia", "cap de setmana", "que veure", "que visitar",
      "que fer", "organitza*",
    ],
    hours: ["horari*", "obert*", "oberta*", "obre", "obren", "tancat*", "tancada*", "tanca", "tanquen"],
    family: ["nens", "nenes", "infants", "familia*", "cotxet*", "fills"],
    general: ["visitar", "visita", "viatge*", "el meu viatge", "afegir"],
    topics: {
      access: ["accessib*", "cadira de rodes", "graons", "esglao*", "escales", "cotxet*"],
      gettingThere: ["arribar", "com arribar", "distancia", "lluny", "a prop", "a peu", "en cotxe", "cotxe", "quant de temps", "durada"],
      halfDay: ["mig dia", "un mati", "una tarda"],
      parking: ["aparcament*", "aparcar"],
      prices: ["preu*", "entrades", "tarifa*", "gratu*", "quant costa"],
      food: ["restaurant*", "menjar", "dinar", "sopar"],
      publicTransport: ["autobus*", "tren", "taxi", "transport public"],
    },
    hoursAvailable: /\btinc (\d+|una|dues|tres|quatre) hores?\b/,
  },
  eu: {
    heritage: [
      "historia*", "zer da", "zer zen", "zer dira", "zergatik", "nor zen", "nor izan zen", "mendea", "mendeko", "mendean",
      "arkeolog*", "indusketa*", "aurkikuntza*", "aurkitu*", "jatorri*", "esanahi*", "kondaira*", "tradizio*", "kontatu", "azaldu",
    ],
    plan: [
      "plangintza", "planifikatu*", "ibilbide*", "egun erdi*", "egun bat", "egun batean", "asteburu*", "zer ikusi", "zer bisitatu",
      "zer egin", "antolatu",
    ],
    hours: ["ordutegi*", "irekita", "irekitzen", "zabalik", "itxita", "ixten", "noiz ireki*"],
    family: ["haur*", "ume*", "familia*", "seme alab*"],
    general: ["bisitatu", "bisita*", "bidaia*", "nire bidaia", "gehitu"],
    topics: {
      access: ["irisgarri*", "gurpil aulki*", "eskailer*", "mailarik", "haur kotxe*"],
      gettingThere: ["iritsi", "nola iritsi", "heldu", "distantzia", "urrun", "gertu", "hurbil", "oinez", "autoz", "kotxe*", "zenbat denbora", "iraupen*"],
      halfDay: ["egun erdi*", "goiz bat", "goizean", "arratsalde bat", "arratsaldean"],
      parking: ["aparkaleku*", "aparkatu"],
      prices: ["prezio*", "sarrera*", "doan", "zenbat balio", "zenbat kostatzen"],
      food: ["jatetxe*", "jan", "bazkari*", "afari*"],
      publicTransport: ["autobus*", "tren", "trena", "trenez", "taxi*", "garraio publiko*"],
    },
    hoursAvailable: /\b(\d+|ordu bat|bi|hiru|lau) ordu\w* (?:ditut|daukat|dauzkat)\b/,
  },
  gl: {
    heritage: [
      "historia*", "historic*", "que e", "que era", "por que", "quen foi", "quen eran", "seculo*", "arqueolox*",
      "escavacion*", "achado*", "descuber*", "orixe", "significado", "lenda*", "tradicion*", "contame", "explicame",
    ],
    plan: [
      "planifica*", "itinerario*", "percorrido*", "medio dia", "un dia", "fin de semana", "que ver", "que visitar",
      "que facer", "organiza*",
    ],
    hours: ["horario*", "aberto*", "aberta*", "abre", "abren", "pechado*", "pechada*", "pechan"],
    family: ["neno*", "nena*", "cativo*", "familia*", "carrino*"],
    general: ["visitar", "visita", "viaxe*", "a mina viaxe", "engadir"],
    topics: {
      access: ["accesib*", "cadeira de rodas", "chanzo*", "escaleira*", "carrino*"],
      gettingThere: ["chegar", "como chegar", "distancia", "lonxe", "preto", "a pe", "en coche", "coche", "canto tempo", "duracion"],
      halfDay: ["medio dia", "unha manha", "unha mana", "unha tarde"],
      parking: ["aparcamento*", "aparcar"],
      prices: ["prezo*", "entrada*", "gratis", "gratuit*", "canto custa"],
      food: ["restaurante*", "comer", "xantar", "cear"],
      publicTransport: ["autobus*", "tren", "taxi", "transporte publico"],
    },
    hoursAvailable: /\bteno (\d+|unha|duas|tres|catro) horas?\b/,
  },
};

const OTHER = Object.values(LEXICONS);

function travelOf(l: Lexicon): string[] {
  const topics = (Object.keys(l.topics) as TravelTopic[]).filter((topic) => topic !== "food");
  return [...l.plan, ...l.hours, ...l.family, ...l.general, ...topics.flatMap((topic) => l.topics[topic])];
}

/** Travel wording in every language (Spanish first). */
export const TRAVEL_WORDS = unique([...TRAVEL_KEYWORDS, ...OTHER.flatMap(travelOf)]);
/** Generic historical wording in every language (Spanish first). */
export const HERITAGE_WORDS = unique([...GENERIC_HERITAGE_KEYWORDS, ...OTHER.flatMap((l) => l.heritage)]);
/** Plan/itinerary wording in every language (Spanish first). */
export const PLAN_WORDS = unique([...PLAN_KEYWORDS, ...OTHER.flatMap((l) => l.plan)]);

/** One travel topic's words in every language (Spanish first). */
export function topicWords(topic: TravelTopic): string[] {
  return unique([...ES_TOPICS[topic], ...OTHER.flatMap((l) => l.topics[topic])]);
}

/** "I have N hours" in any language, on normalized text. */
export function statesHoursAvailable(normalized: string): boolean {
  return [ES_HOURS_AVAILABLE, ...OTHER.map((l) => l.hoursAvailable)].some((re) => re.test(normalized));
}

/**
 * Question scaffolding of the other languages ("tell me about", "what is the"): no retrieval
 * signal, so a question that only names a place gets that place's overview. Spanish ones live in
 * ./text (STOPWORDS, GENERIC_TERMS), which also index the Spanish claims.
 */
export const QUESTION_SCAFFOLDING = new Set([
  // en
  "the", "is", "are", "was", "were", "of", "and", "about", "what", "who", "why", "how", "when", "where",
  "tell", "me", "can", "you", "this", "that", "there", "it", "its", "in", "on", "at", "to", "for", "with",
  "history", "story", "explain", "know", "place", "visigothic", "visigoths", "please", "does", "did", "do",
  // fr
  "le", "les", "des", "du", "est", "quel", "quelle", "quels", "quelles", "qui", "quoi", "pourquoi", "raconte",
  "racontez", "parle", "parlez", "moi", "histoire", "explique", "expliquez", "sur", "dans", "une", "lieu",
  // pt / gl
  "os", "do", "da", "das", "um", "uma", "unha", "sobre", "conta", "fala", "historia", "lugar",
  // it
  "il", "di", "che", "della", "delle", "dei", "degli", "cosa", "chi", "perche", "raccontami", "parlami",
  "spiegami", "storia", "luogo",
  // de
  "der", "die", "das", "ist", "was", "wer", "warum", "und", "ein", "eine", "uber", "erzahl", "erzahle",
  "erzahlen", "geschichte", "mir", "ort",
  // ca
  "els", "per", "explica", "parla", "historia", "lloc",
  // eu
  "zer", "nor", "da", "zen", "eta", "bat", "buruz", "kontatu", "azaldu", "historia", "lekua",
]);

function matches(normalized: string, words: string[], keyword: string): boolean {
  if (keyword.endsWith("*")) {
    const prefix = keyword.slice(0, -1);
    return words.some((w) => w.startsWith(prefix));
  }
  return hasPhrase(normalized, keyword);
}

export function keywordHits(message: string, keywords: string[]): string[] {
  const normalized = normalize(message);
  const words = normalized ? normalized.split(" ") : [];
  return keywords.filter((k) => matches(normalized, words, k));
}

/**
 * Phrases that name a site: its name, its slug as words and its aliases. Single slug words are not
 * used ("alcazar-de-toledo" must not claim every mention of "Toledo"): shorter names visitors use
 * go in Site.aliases, which the admin checks for clashes (domain/editorial/validate.ts).
 */
export function siteNames(site: Pick<Site, "name" | "slug" | "aliases">): string[] {
  return unique([normalize(site.name), site.slug.replace(/-/g, " "), ...(site.aliases ?? []).map(normalize)]).filter(Boolean);
}
