/** Namespace "conditions" in German. Mirrors es/conditions.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"conditions"> = {
  // Traffic incident types (DGT DATEX II).
  "incident.accident": "Unfall",
  "incident.works": "Baustelle",
  "incident.restriction": "Verkehrsbeschränkung",
  "incident.congestion": "Stau",
  "incident.road": "Straßenzustand",
  "incident.obstacle": "Hindernis auf der Fahrbahn",
  "incident.other": "Verkehrsstörung",

  "names.others": "{count} weitere Orte",
  between: "zwischen {from} und {to} Uhr",

  "rain.title": "Möglicher Regen in {where} ({value} %)",
  "rain.detail": "Regenwahrscheinlichkeit {value} % {when}, während Sie {names} im Freien besichtigen.",
  "storm.title": "Mögliche Gewitter in {where} ({value} %)",
  "storm.detail": "Gewitterwahrscheinlichkeit {value} % {when}. Suchen Sie auf dem Land und an hoch gelegenen Orten Schutz, wenn Sie Donner hören. Betrifft {names}.",
  "heat.title": "Hitze in {where}: bis zu {value} °C",
  "heat.detail": "Die Mittagsstunden in {names} werden heiß. Nehmen Sie Wasser und eine Kopfbedeckung mit und heben Sie sich Schatten oder Museen für den Nachmittag auf.",
  "frost.title": "Frost am frühen Morgen in {where} ({value} °C)",
  "frost.detail": "Tiefstwert {value} °C. Vorsicht vor gefrorenem Boden in {names}.",
  "wind.title": "Windböen in {where} ({value} km/h)",
  "wind.detail": "Böen bis zu {value} km/h. Halten Sie in {names} Abstand zu verfallenen Mauern und zu Bäumen.",
  "source.aemet": "Quelle: AEMET",
  "source.aemetIssued": "Quelle: AEMET, Vorhersage von {time} Uhr",

  "traffic.onRoad": "{label} auf der {road}",
  "traffic.near": "in der Nähe von {names}",
  "traffic.onTheWay": "auf dem Weg zwischen zwei Stationen Ihrer Reise",
  "traffic.detail": "{title}, {where}.",
  "traffic.until": "Voraussichtlich bis {date}.",
  "traffic.dateTime": "{day}.{month}. um {time} Uhr",
  "source.dgt": "Quelle: DGT",
  "source.dgtAt": "Quelle: DGT, abgerufen um {time} Uhr",

  // Rain proposal.
  "why.outdoorFirst": "Die Orte im Freien kommen zuerst, die Museen bleiben für die Stunden mit höherer Regenwahrscheinlichkeit.",
  "why.indoorFirst": "Die Museen kommen zuerst, die Orte im Freien bleiben für die trockensten Stunden.",
  "why.swapDays": "Die Tage {a} und {b} werden getauscht, damit Sie die Ausflüge ins Gelände am trockensten Tag machen.",
  "why.note": "Um dem Regen auszuweichen (Vorhersage der AEMET): {why}",

  // "Tiempo y tráfico" in Mi viaje.
  "kind.rain": "Regen",
  "kind.storm": "Gewitter",
  "kind.heat": "Hitze",
  "kind.frost": "Frost",
  "kind.wind": "Wind",
  "kind.traffic": "Verkehr",
  "severity.warning": "Warnung",
  "severity.info": "Gut zu wissen",
  dayDate: "Tag {day}, {date}",
  title: "Wetter und Verkehr",
  tooEarly: "Die Wettervorhersage gibt es eine Woche im Voraus. Schauen Sie ab dem {date} wieder vorbei.",
  loading: "Wetter und Verkehr werden abgefragt…",
  error: "Ich konnte Wetter und Verkehr nicht abfragen. Ich versuche es in einigen Minuten erneut.",
  "unavailable.both": "Wetter und Verkehr kann ich gerade nicht abfragen.",
  "none.traffic": "Keine Verkehrshinweise für Ihre Reise.",
  "none.weather": "Keine Wetterhinweise für Ihre Reise.",
  "none.all": "Keine Hinweise für Ihre Reise: weder Regen noch Verkehrsstörungen in der Nähe Ihrer Stationen vorhergesagt.",
  "unavailable.weather": "Das Wetter kann ich gerade nicht abfragen.",
  "unavailable.traffic": "Den Verkehr kann ich gerade nicht abfragen.",
  "proposal.offer": "Ich kann Ihre Reise so umstellen, dass die Orte im Freien in den trockensten Stunden liegen.",
  "proposal.see": "Vorgeschlagene Änderung ansehen",
  disclaimer: "Vorhersagen, keine Gewissheiten: Prüfen Sie sie vor dem Aufbruch. Für den Verkehr in Echtzeit nutzen Sie Ihre Karten-App.",

  // Assistant's alert, anywhere in the app.
  "alert.region": "Hinweis Ihres Guides zu Ihrer Reise",
  "alert.from": "Ihr Guide · Hinweis zu Ihrer Reise",
  "alert.close": "Hinweis schließen",
  "alert.seeChange": "Meinen Änderungsvorschlag ansehen",
  "alert.seeTrip": "In Meine Reise ansehen",
};

export default messages;
