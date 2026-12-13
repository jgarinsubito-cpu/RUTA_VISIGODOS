/** Namespace "assistant" in German. Mirrors es/assistant.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  // After a colon German starts a full sentence with a capital: nothing is lowered.
  lowerableWords: "und",
  "evidence.D": "Belegt ist: {body}.",
  "evidence.I": "Laut {attribution}: {body}.",
  "evidence.I.noAttribution": "Nach einer Deutung der Forschung: {body}.",
  "evidence.H": "Eine Hypothese besagt: {body}.",
  "evidence.T": "Der Überlieferung nach: {body}.",

  "list.and": "und",
  "list.or": "oder",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (nicht westgotisches Erbe)",
  "place.related.one": "Verwandter Ort: {places}.",
  "place.related.other": "Verwandte Orte: {places}.",

  "abstain.lead": "Dazu enthalten die freigegebenen Quellen keine Angaben, deshalb erfinde ich lieber nichts.",
  "abstain.related": "{lead}\n\nWas zu {place} belegt ist: {claim}",
  "abstain.examples": "{lead}\n\nIch kann Ihnen sagen, was die freigegebenen Infoseiten enthalten, zum Beispiel {examples}.",
  "abstain.askExample": "{lead}\n\nSie können mich nach den Orten der Route fragen, zum Beispiel {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "Nicht alles, was Sie fragen, steht in den freigegebenen Quellen; das ist belegt:",
  "heritage.family": "Ich erzähle es Ihnen einfach:",
  "mixed.noHeritage": "Zum historischen Teil enthalten die freigegebenen Quellen keine Angaben.",

  "unsupported.parking": "Parkmöglichkeiten",
  "unsupported.prices": "Preise und Eintrittskarten",
  "unsupported.food": "Gastronomie",
  "unsupported.transport": "öffentliche Verkehrsmittel",

  "honesty.mixed":
    "Die Öffnungszeiten dieser Stationen sind Beispielzeiten (nicht verifiziert) oder nicht verifiziert: Bestätigen Sie sie vor dem Besuch auf der offiziellen Website.",
  "honesty.example": "Die Öffnungszeiten dieser Stationen sind Beispielzeiten (nicht verifiziert): Bestätigen Sie sie vor dem Besuch auf der offiziellen Website.",
  "honesty.unknown": "Die Öffnungszeiten dieser Stationen sind nicht verifiziert: Bestätigen Sie sie vor dem Besuch.",

  "plan.how.car": "als Kombination aus Besuch zu Fuß und Fahrt mit dem Auto",
  "plan.how.walk": "zu Fuß",
  "plan.intro": "Ich schlage Ihnen die Route „{route}“ vor: etwa {duration} {how}. Stationen: {stops}.",
  "plan.introFamily": "Für einen Familienausflug schlage ich Ihnen die Route „{route}“ vor: etwa {duration} {how}. Stationen: {stops}.",
  "plan.tight": "Sie könnte für die verfügbare Zeit ({available}) knapp werden; der Planer weist Sie darauf hin, wenn etwas nicht passt.",
  "plan.needsCar": "Diese Route erfordert ein Auto, Ihre Reise ist aber für Fußwege eingerichtet.",
  "plan.limitations": "Zu beachten: {limitations}.",
  "plan.stepFree": "Sie haben angegeben, dass Sie stufenlosen Zugang benötigen: Die Barrierefreiheit dieser Stationen ist nicht verifiziert.",
  "plan.slopes": "Sie möchten Steigungen vermeiden: Für diese Strecke zu Fuß liegen uns keine verifizierten Daten zu Steigungen vor.",
  "plan.relaxed": "Für ein entspanntes Tempo können Sie weniger Stationen behalten: Der Planer berechnet die Zeiten neu, wenn Sie eine entfernen.",
  "plan.otherNeeds": "Wir berücksichtigen außerdem: {needs}; dazu liegen für diese Stationen keine verifizierten Daten vor.",
  "plan.familyStory": "Mit Kindern gibt es in {place} eine kurze, für Familien gedachte Geschichte: „{title}“.",
  "plan.allIn": "Sie haben bereits alle diese Stationen in Ihrer Reise.",
  "plan.useRoute": "Wenn es passt, können Sie diese Route für Ihre Reise verwenden: Sie sehen das Vorher und Nachher, bevor Sie etwas bestätigen.",
  "need.low-vision": "Sehbehinderung",
  "need.hearing": "Gehörlosigkeit oder Schwerhörigkeit",
  "need.quiet": "ruhige Orte",

  "site.visit": "{place}: Besuch von etwa {duration}.",
  "site.approximate": "Die Position auf der Karte ist ungefähr.",
  "site.unsupported": "In den verfügbaren Daten gibt es keine Angaben zu {topics}; sehen Sie auf der offiziellen Website nach.",
  "site.inTrip": "Bereits in Ihrer Reise.",
  "site.add": "Wenn Sie möchten, können Sie es zu Ihrer Reise hinzufügen: Sie sehen den Zeitplan, bevor Sie bestätigen.",

  "travel.unsupported":
    "In den verfügbaren Daten gibt es keine Angaben zu {topics}; sehen Sie auf der offiziellen Website des jeweiligen Ortes nach.\n\nIch kann Ihnen dagegen Besuchsdauern, {hours} und die Routen ({routes}) nennen.",
  "travel.unsupportedWithRoute":
    "In den verfügbaren Daten gibt es keine Angaben zu {topics}; sehen Sie auf der offiziellen Website des jeweiligen Ortes nach.\n\nIch kann Ihnen dagegen Besuchsdauern, {hours} und die Routen ({routes}) nennen, zum Beispiel „{route}“.",
  "travel.hours.verified": "geprüfte Öffnungszeiten, wo vorhanden",
  "travel.hours.example": "Beispielzeiten (nicht verifiziert)",
  "travel.routes.demo": "Demo",
  "travel.routes.proposed.one": "vorgeschlagen",
  "travel.routes.proposed.other": "vorgeschlagen",
  "pending.mark": "Validierung ausstehend",
  "pending.note": "Ein Teil dieser Antwort stützt sich auf Einträge, deren Validierung noch aussteht: Sie sind in den Quellen gekennzeichnet.",
  "travel.option.car": "„{route}“ (mit dem Auto, etwa {duration})",
  "travel.option.walk": "„{route}“ (zu Fuß, etwa {duration})",
  "travel.overview.one":
    "Ich kann Ihnen helfen, den Besuch mit einer Route ({routes}) zu organisieren: {options}.\n\nIch kann Ihnen auch sagen, wie lange der Besuch jedes Ortes dauert, und nenne Ihnen dazu {hours}. Sagen Sie mir, wie viel Zeit Sie haben oder was Sie interessiert.",
  "travel.overview.other":
    "Ich kann Ihnen helfen, den Besuch mit {count} Routen ({routes}) zu organisieren: {options}.\n\nIch kann Ihnen auch sagen, wie lange der Besuch jedes Ortes dauert, und nenne Ihnen dazu {hours}. Sagen Sie mir, wie viel Zeit Sie haben oder was Sie interessiert.",

  "prompt.stopHours": "Welche Öffnungszeiten haben diese Stationen?",

  "day.1": "Mo",
  "day.2": "Di",
  "day.3": "Mi",
  "day.4": "Do",
  "day.5": "Fr",
  "day.6": "Sa",
  "day.7": "So",
  "hours.windowSeparator": " und ",
  "hours.closed": "geschlossen",
  "hours.unknown": "Öffnungszeiten: nicht verifiziert. Sehen Sie vor dem Besuch auf der offiziellen Website nach.",
  "hours.example": "Beispielzeiten (nicht verifiziert)",
  "hours.verified": "Verifizierte Öffnungszeiten",
  "hours.verifiedOn": "Öffnungszeiten verifiziert am {date}",
  "hours.alwaysOpen": "{prefix}: Außenbereich ohne feste Öffnungszeiten; die Zugangsbedingungen sind nicht verifiziert.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: keine Zeitfenster erfasst.",
  "access.unknown": "Barrierefreiheit: nicht verifiziert.",
  "access.stepFree": "Stufenloser Zugang (verifiziert).",
  "access.limited": "Eingeschränkter Zugang (verifiziert).",
  "access.limitedNote": "Eingeschränkter Zugang (verifiziert): {note}.",
  "duration.minutes": "{minutes} Min.",
  "duration.hours": "{hours} Std.",
  "duration.hoursMinutes": "{hours} Std. {minutes} Min.",
};

export default messages;
