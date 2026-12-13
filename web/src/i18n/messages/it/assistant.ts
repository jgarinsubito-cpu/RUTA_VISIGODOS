/** Namespace "assistant" in Italian. Mirrors es/assistant.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  lowerableWords: "il lo la i gli le l' un uno una alcuni alcune parte in di interpretazione",
  "evidence.D": "È documentato che {body}.",
  "evidence.I": "Secondo {attribution}, {body}.",
  "evidence.I.noAttribution": "Secondo un'interpretazione della ricerca, {body}.",
  "evidence.H": "Un'ipotesi propone che {body}.",
  "evidence.T": "Secondo la tradizione, {body}.",

  "list.and": "e",
  "list.or": "o",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (patrimonio non visigoto)",
  "place.related.one": "Luogo correlato: {places}.",
  "place.related.other": "Luoghi correlati: {places}.",

  "abstain.lead": "Nelle fonti approvate non risultano informazioni al riguardo, quindi preferisco non inventare.",
  "abstain.related": "{lead}\n\nCiò che è documentato su {place}: {claim}",
  "abstain.examples": "{lead}\n\nPosso raccontarti ciò che riportano le schede approvate, per esempio {examples}.",
  "abstain.askExample": "{lead}\n\nPuoi chiedermi dei luoghi del percorso, per esempio {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "Non tutto ciò che chiedi risulta nelle fonti approvate; ecco cosa è documentato:",
  "heritage.family": "Te lo racconto in modo semplice:",
  "mixed.noHeritage": "Sulla parte storica non risultano informazioni nelle fonti approvate.",

  "unsupported.parking": "parcheggio",
  "unsupported.prices": "prezzi e biglietti",
  "unsupported.food": "ristorazione",
  "unsupported.transport": "trasporto pubblico",

  "honesty.mixed":
    "Gli orari di queste tappe sono di esempio (non verificati) o non verificati: confermali sul sito ufficiale prima di andare.",
  "honesty.example": "Gli orari di queste tappe sono di esempio (non verificati): confermali sul sito ufficiale prima di andare.",
  "honesty.unknown": "Gli orari di queste tappe non sono verificati: confermali prima di andare.",

  "plan.how.car": "combinando visita a piedi e tragitto in auto",
  "plan.how.walk": "a piedi",
  "plan.intro": "Ti propongo il percorso «{route}»: circa {duration} {how}. Tappe: {stops}.",
  "plan.introFamily": "Per un'uscita in famiglia ti propongo il percorso «{route}»: circa {duration} {how}. Tappe: {stops}.",
  "plan.tight": "Potrebbe essere stretto per il tempo a disposizione ({available}); il pianificatore ti avviserà se qualcosa non torna.",
  "plan.needsCar": "Questo percorso richiede l'auto e il tuo viaggio è impostato a piedi.",
  "plan.limitations": "Da tenere presente: {limitations}.",
  "plan.stepFree": "Hai indicato di aver bisogno di un accesso senza gradini: l'accessibilità di queste tappe non è verificata.",
  "plan.slopes": "Hai chiesto di evitare le salite: non abbiamo dati verificati sulle pendenze di questo percorso a piedi.",
  "plan.relaxed": "Per andare con calma, puoi tenere meno tappe: il pianificatore ricalcola gli orari quando ne togli una.",
  "plan.otherNeeds": "Teniamo conto anche di: {needs}; non ci sono dati verificati su queste tappe al riguardo.",
  "plan.familyStory": "Con i bambini, a {place} c'è un breve racconto pensato per le famiglie: «{title}».",
  "plan.allIn": "Hai già tutte queste tappe nel tuo viaggio.",
  "plan.useRoute": "Se ti va bene, puoi usare questo percorso nel tuo viaggio: vedrai il prima e il dopo prima di confermare qualsiasi cosa.",
  "need.low-vision": "ipovisione",
  "need.hearing": "sordità o ipoacusia",
  "need.quiet": "luoghi tranquilli",

  "site.visit": "{place}: visita di circa {duration}.",
  "site.approximate": "La posizione sulla mappa è approssimativa.",
  "site.unsupported": "Nei dati disponibili non risultano informazioni su {topics}; consulta il sito ufficiale.",
  "site.inTrip": "È già nel tuo viaggio.",
  "site.add": "Se vuoi, puoi aggiungerlo al tuo viaggio: vedrai come diventa l'orario prima di confermare.",

  "travel.unsupported":
    "Nei dati disponibili non risultano informazioni su {topics}; consulta il sito ufficiale di ogni luogo.\n\nPosso invece darti le durate delle visite, {hours} e i percorsi {routes}.",
  "travel.unsupportedWithRoute":
    "Nei dati disponibili non risultano informazioni su {topics}; consulta il sito ufficiale di ogni luogo.\n\nPosso invece darti le durate delle visite, {hours} e i percorsi {routes}, per esempio «{route}».",
  "travel.hours.verified": "orari verificati dove disponibili",
  "travel.hours.example": "orari di esempio (non verificati)",
  "travel.routes.demo": "dimostrativi",
  "travel.routes.proposed.one": "proposto",
  "travel.routes.proposed.other": "proposti",
  "pending.mark": "in attesa di convalida",
  "pending.note": "Una parte di questa risposta si basa su schede in attesa di convalida: sono segnalate nelle fonti.",
  "travel.option.car": "«{route}» (in auto, circa {duration})",
  "travel.option.walk": "«{route}» (a piedi, circa {duration})",
  "travel.overview.one":
    "Posso aiutarti a organizzare la visita con un percorso {routes}: {options}.\n\nPosso anche dirti quanto dura la visita a ogni luogo e i suoi {hours}. Dimmi quanto tempo hai o cosa ti interessa.",
  "travel.overview.other":
    "Posso aiutarti a organizzare la visita con {count} percorsi {routes}: {options}.\n\nPosso anche dirti quanto dura la visita a ogni luogo e i suoi {hours}. Dimmi quanto tempo hai o cosa ti interessa.",

  "prompt.stopHours": "Che orari hanno queste tappe?",

  "day.1": "lun",
  "day.2": "mar",
  "day.3": "mer",
  "day.4": "gio",
  "day.5": "ven",
  "day.6": "sab",
  "day.7": "dom",
  "hours.windowSeparator": " e ",
  "hours.closed": "chiuso",
  "hours.unknown": "Orario: non verificato. Consulta il sito ufficiale prima di andare.",
  "hours.example": "Orario di esempio (non verificato)",
  "hours.verified": "Orario verificato",
  "hours.verifiedOn": "Orario verificato il {date}",
  "hours.alwaysOpen": "{prefix}: spazio esterno senza orario fisso; le condizioni di accesso non sono verificate.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: nessuna fascia registrata.",
  "access.unknown": "Accessibilità: non verificata.",
  "access.stepFree": "Accesso senza gradini (verificato).",
  "access.limited": "Accesso con limitazioni (verificato).",
  "access.limitedNote": "Accesso con limitazioni (verificato): {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
};

export default messages;
