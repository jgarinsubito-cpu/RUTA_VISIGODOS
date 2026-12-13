/** Namespace "conditions" in English. Mirrors es/conditions.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"conditions"> = {
  // Traffic incident types (DGT DATEX II).
  "incident.accident": "Accident",
  "incident.works": "Roadworks",
  "incident.restriction": "Traffic restriction",
  "incident.congestion": "Tailbacks",
  "incident.road": "Road conditions",
  "incident.obstacle": "Obstruction on the road",
  "incident.other": "Incident",

  "names.others": "{count} more places",
  between: "between {from} and {to}",

  "rain.title": "Possible rain in {where} ({value}%)",
  "rain.detail": "{value}% chance of rain {when}, while you visit {names} outdoors.",
  "storm.title": "Possible storms in {where} ({value}%)",
  "storm.detail": "{value}% chance of storms {when}. In the countryside and on high ground, take shelter if you hear thunder. Affects {names}.",
  "heat.title": "Heat in {where}: up to {value} °C",
  "heat.detail": "The middle of the day at {names} will be hot. Bring water and a hat, and save shade or museums for the afternoon.",
  "frost.title": "Early-morning frost in {where} ({value} °C)",
  "frost.detail": "Low of {value} °C. Watch out for icy ground at {names}.",
  "wind.title": "Wind gusts in {where} ({value} km/h)",
  "wind.detail": "Gusts of up to {value} km/h. At {names}, keep away from ruined walls and trees.",
  "source.aemet": "Source: AEMET",
  "source.aemetIssued": "Source: AEMET, forecast issued at {time}",

  "traffic.onRoad": "{label} on the {road}",
  "traffic.near": "near {names}",
  "traffic.onTheWay": "on the way between two stops of your trip",
  "traffic.detail": "{title}, {where}.",
  "traffic.until": "Expected until {date}.",
  "traffic.dateTime": "{day}/{month} at {time}",
  "source.dgt": "Source: DGT",
  "source.dgtAt": "Source: DGT, checked at {time}",

  // Rain proposal.
  "why.outdoorFirst": "Outdoor places come first, and museums are left for the hours most likely to see rain.",
  "why.indoorFirst": "Museums come first, and outdoor places are left for the driest hours.",
  "why.swapDays": "Days {a} and {b} are swapped, so the countryside falls on the driest day.",
  "why.note": "To avoid the rain (AEMET forecast): {why}",

  // "Tiempo y tráfico" in Mi viaje.
  "kind.rain": "Rain",
  "kind.storm": "Storm",
  "kind.heat": "Heat",
  "kind.frost": "Frost",
  "kind.wind": "Wind",
  "kind.traffic": "Traffic",
  "severity.warning": "Warning",
  "severity.info": "Worth knowing",
  dayDate: "Day {day}, {date}",
  title: "Weather and traffic",
  tooEarly: "The weather forecast becomes available a week ahead. Check again from {date}.",
  loading: "Checking the weather and traffic…",
  error: "I couldn't check the weather or traffic. I'll try again in a few minutes.",
  "unavailable.both": "I can't check the weather or traffic right now.",
  "none.traffic": "No traffic alerts for your trip.",
  "none.weather": "No weather alerts for your trip.",
  "none.all": "No alerts for your trip: no rain or traffic incidents expected near your stops.",
  "unavailable.weather": "I can't check the weather right now.",
  "unavailable.traffic": "I can't check the traffic right now.",
  "proposal.offer": "I can reorder your trip so outdoor places fall in the driest hours.",
  "proposal.see": "See the proposed change",
  disclaimer: "Forecasts, not certainties: check them before you set off. For real-time traffic, use your maps app.",

  // Assistant's alert, anywhere in the app.
  "alert.region": "Alert from your guide about your trip",
  "alert.from": "Your guide · alert for your trip",
  "alert.close": "Close alert",
  "alert.seeChange": "See the change I suggest",
  "alert.seeTrip": "View in My trip",
};

export default messages;
