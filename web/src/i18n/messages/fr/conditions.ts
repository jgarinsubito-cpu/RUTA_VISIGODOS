/** Namespace "conditions" in French. Mirrors es/conditions.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"conditions"> = {
  // Traffic incident types (DGT DATEX II).
  "incident.accident": "Accident",
  "incident.works": "Travaux",
  "incident.restriction": "Restriction de circulation",
  "incident.congestion": "Bouchons",
  "incident.road": "État de la route",
  "incident.obstacle": "Obstacle sur la chaussée",
  "incident.other": "Incident",

  "names.others": "{count} autres lieux",
  between: "entre {from} et {to}",

  "rain.title": "Pluie possible à {where} ({value} %)",
  "rain.detail": "Probabilité de pluie de {value} % {when}, pendant que vous visitez en plein air {names}.",
  "storm.title": "Orages possibles à {where} ({value} %)",
  "storm.detail": "Probabilité d'orage de {value} % {when}. À la campagne et sur les hauteurs, mettez-vous à l'abri si vous entendez le tonnerre. Concerne {names}.",
  "heat.title": "Chaleur à {where} : jusqu'à {value} °C",
  "heat.detail": "Les heures centrales de la journée seront chaudes à {names}. Emportez de l'eau et une casquette, et gardez l'ombre ou les musées pour l'après-midi.",
  "frost.title": "Gel en début de matinée à {where} ({value} °C)",
  "frost.detail": "Minimale de {value} °C. Attention au sol gelé à {names}.",
  "wind.title": "Rafales de vent à {where} ({value} km/h)",
  "wind.detail": "Rafales jusqu'à {value} km/h. À {names}, éloignez-vous des murs en ruine et des arbres.",
  "source.aemet": "Source : AEMET",
  "source.aemetIssued": "Source : AEMET, prévision de {time}",

  "traffic.onRoad": "{label} sur la {road}",
  "traffic.near": "près de {names}",
  "traffic.onTheWay": "sur le trajet entre deux étapes de votre voyage",
  "traffic.detail": "{title}, {where}.",
  "traffic.until": "Prévu jusqu'au {date}.",
  "traffic.dateTime": "{day}/{month} à {time}",
  "source.dgt": "Source : DGT",
  "source.dgtAt": "Source : DGT, consultée à {time}",

  // Rain proposal.
  "why.outdoorFirst": "Les lieux en plein air passent en premier, et les musées sont gardés pour les heures où la pluie est la plus probable.",
  "why.indoorFirst": "Les musées passent en premier, et les lieux en plein air sont gardés pour les heures les plus sèches.",
  "why.swapDays": "Les jours {a} et {b} sont échangés, pour faire la campagne le jour le plus sec.",
  "why.note": "Pour éviter la pluie (prévision de l'AEMET) : {why}",

  // "Tiempo y tráfico" in Mi viaje.
  "kind.rain": "Pluie",
  "kind.storm": "Orage",
  "kind.heat": "Chaleur",
  "kind.frost": "Gel",
  "kind.wind": "Vent",
  "kind.traffic": "Circulation",
  "severity.warning": "Alerte",
  "severity.info": "À noter",
  dayDate: "Jour {day}, {date}",
  title: "Météo et circulation",
  tooEarly: "La prévision météo arrive une semaine avant. Revenez voir à partir du {date}.",
  loading: "Consultation de la météo et de la circulation…",
  error: "Je n'ai pas pu consulter la météo ni la circulation. Je réessaierai dans quelques minutes.",
  "unavailable.both": "Je ne peux pas consulter la météo ni la circulation pour le moment.",
  "none.traffic": "Aucune alerte de circulation pour votre voyage.",
  "none.weather": "Aucune alerte météo pour votre voyage.",
  "none.all": "Aucune alerte pour votre voyage : ni pluie ni incident de circulation prévus près de vos étapes.",
  "unavailable.weather": "Je ne peux pas consulter la météo pour le moment.",
  "unavailable.traffic": "Je ne peux pas consulter la circulation pour le moment.",
  "proposal.offer": "Je peux réorganiser votre voyage pour que les lieux en plein air tombent aux heures les plus sèches.",
  "proposal.see": "Voir la modification proposée",
  disclaimer: "Des prévisions, pas des certitudes : vérifiez-les avant de partir. Pour la circulation en temps réel, utilisez votre appli de cartes.",

  // Assistant's alert, anywhere in the app.
  "alert.region": "Alerte de votre guide sur votre voyage",
  "alert.from": "Votre guide · alerte pour votre voyage",
  "alert.close": "Fermer l'alerte",
  "alert.seeChange": "Voir la modification que je propose",
  "alert.seeTrip": "Voir dans Mon voyage",
};

export default messages;
