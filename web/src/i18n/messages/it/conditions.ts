/** Namespace "conditions" in Italian. Mirrors es/conditions.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"conditions"> = {
  // Traffic incident types (DGT DATEX II).
  "incident.accident": "Incidente",
  "incident.works": "Lavori",
  "incident.restriction": "Limitazione al traffico",
  "incident.congestion": "Code",
  "incident.road": "Condizioni della strada",
  "incident.obstacle": "Ostacolo sulla carreggiata",
  "incident.other": "Segnalazione",

  "names.others": "altri {count} luoghi",
  between: "tra le {from} e le {to}",

  "rain.title": "Possibile pioggia a {where} ({value} %)",
  "rain.detail": "Probabilità di pioggia del {value} % {when}, mentre visiti all'aperto {names}.",
  "storm.title": "Possibili temporali a {where} ({value} %)",
  "storm.detail": "Probabilità di temporale del {value} % {when}. In campagna e nei luoghi elevati, cerca riparo se senti tuoni. Riguarda {names}.",
  "heat.title": "Caldo a {where}: fino a {value} °C",
  "heat.detail": "Le ore centrali della giornata a {names} saranno calde. Porta acqua e un cappello, e lascia l'ombra o i musei per il pomeriggio.",
  "frost.title": "Gelata di primo mattino a {where} ({value} °C)",
  "frost.detail": "Minima di {value} °C. Attenzione al terreno ghiacciato a {names}.",
  "wind.title": "Raffiche di vento a {where} ({value} km/h)",
  "wind.detail": "Raffiche fino a {value} km/h. A {names}, stai lontano da muri in rovina e alberi.",
  "source.aemet": "Fonte: AEMET",
  "source.aemetIssued": "Fonte: AEMET, previsione delle {time}",

  "traffic.onRoad": "{label} sulla {road}",
  "traffic.near": "vicino a {names}",
  "traffic.onTheWay": "sul tragitto tra due tappe del tuo viaggio",
  "traffic.detail": "{title}, {where}.",
  "traffic.until": "Previsto fino al {date}.",
  "traffic.dateTime": "{day}/{month} alle {time}",
  "source.dgt": "Fonte: DGT",
  "source.dgtAt": "Fonte: DGT, consultata alle {time}",

  // Rain proposal.
  "why.outdoorFirst": "I luoghi all'aperto vengono prima, e i musei restano per le ore con più probabilità di pioggia.",
  "why.indoorFirst": "I musei vengono prima, e i luoghi all'aperto restano per le ore più asciutte.",
  "why.swapDays": "Si scambiano i giorni {a} e {b}, per visitare la campagna nel giorno più asciutto.",
  "why.note": "Per evitare la pioggia (previsione AEMET): {why}",

  // "Tiempo y tráfico" in Mi viaje.
  "kind.rain": "Pioggia",
  "kind.storm": "Temporale",
  "kind.heat": "Caldo",
  "kind.frost": "Gelata",
  "kind.wind": "Vento",
  "kind.traffic": "Traffico",
  "severity.warning": "Avviso",
  "severity.info": "Da tenere presente",
  dayDate: "Giorno {day}, {date}",
  title: "Meteo e traffico",
  tooEarly: "Le previsioni del tempo arrivano una settimana prima. Ricontrolla a partire dal {date}.",
  loading: "Consultazione di meteo e traffico…",
  error: "Non sono riuscito a consultare né il meteo né il traffico. Riproverò tra qualche minuto.",
  "unavailable.both": "Al momento non posso consultare né il meteo né il traffico.",
  "none.traffic": "Nessun avviso sul traffico per il tuo viaggio.",
  "none.weather": "Nessun avviso meteo per il tuo viaggio.",
  "none.all": "Nessun avviso per il tuo viaggio: né pioggia né problemi di traffico previsti vicino alle tue tappe.",
  "unavailable.weather": "Al momento non posso consultare il meteo.",
  "unavailable.traffic": "Al momento non posso consultare il traffico.",
  "proposal.offer": "Posso riordinare il tuo viaggio in modo che i luoghi all'aperto cadano nelle ore più asciutte.",
  "proposal.see": "Vedi la modifica proposta",
  disclaimer: "Previsioni, non certezze: controllale prima di partire. Per il traffico in tempo reale, usa la tua app di mappe.",

  // Assistant's alert, anywhere in the app.
  "alert.region": "Avviso della tua guida sul tuo viaggio",
  "alert.from": "La tua guida · avviso per il tuo viaggio",
  "alert.close": "Chiudi avviso",
  "alert.seeChange": "Vedi la modifica che propongo",
  "alert.seeTrip": "Vedi in Il mio viaggio",
};

export default messages;
