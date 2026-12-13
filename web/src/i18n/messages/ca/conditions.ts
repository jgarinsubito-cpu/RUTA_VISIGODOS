/** Namespace "conditions" in Catalan. Mirrors es/conditions.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"conditions"> = {
  // Traffic incident types (DGT DATEX II).
  "incident.accident": "Accident",
  "incident.works": "Obres",
  "incident.restriction": "Restricció de circulació",
  "incident.congestion": "Retencions",
  "incident.road": "Estat de la carretera",
  "incident.obstacle": "Obstacle a la via",
  "incident.other": "Incidència",

  "names.others": "{count} llocs més",
  between: "entre les {from} i les {to}",

  "rain.title": "Possible pluja a {where} ({value} %)",
  "rain.detail": "Probabilitat de pluja del {value} % {when}, mentre visites a l'aire lliure {names}.",
  "storm.title": "Possibles tempestes a {where} ({value} %)",
  "storm.detail": "Probabilitat de tempesta del {value} % {when}. Al camp i en llocs alts, busca refugi si sents trons. Afecta {names}.",
  "heat.title": "Calor a {where}: fins a {value} °C",
  "heat.detail": "Les hores centrals del dia a {names} seran caloroses. Porta aigua i gorra, i deixa l'ombra o els museus per a la tarda.",
  "frost.title": "Gelada a primera hora a {where} ({value} °C)",
  "frost.detail": "Mínima de {value} °C. Compte amb el terra gelat a {names}.",
  "wind.title": "Ratxes de vent a {where} ({value} km/h)",
  "wind.detail": "Ratxes de fins a {value} km/h. A {names}, allunya't de murs en ruïna i d'arbres.",
  "source.aemet": "Font: AEMET",
  "source.aemetIssued": "Font: AEMET, previsió de les {time}",

  "traffic.onRoad": "{label} a la {road}",
  "traffic.near": "a prop de {names}",
  "traffic.onTheWay": "pel camí entre dues parades del teu viatge",
  "traffic.detail": "{title}, {where}.",
  "traffic.until": "Previst fins al {date}.",
  "traffic.dateTime": "{day}/{month} a les {time}",
  "source.dgt": "Font: DGT",
  "source.dgtAt": "Font: DGT, consultat a les {time}",

  // Rain proposal.
  "why.outdoorFirst": "Els llocs a l'aire lliure passen abans, i els museus queden per a les hores amb més probabilitat de pluja.",
  "why.indoorFirst": "Els museus passen abans, i els llocs a l'aire lliure queden per a les hores més seques.",
  "why.swapDays": "S'intercanvien els dies {a} i {b}, per fer el camp el dia més sec.",
  "why.note": "Per evitar la pluja (previsió de l'AEMET): {why}",

  // "Tiempo y tráfico" in Mi viaje.
  "kind.rain": "Pluja",
  "kind.storm": "Tempesta",
  "kind.heat": "Calor",
  "kind.frost": "Gelada",
  "kind.wind": "Vent",
  "kind.traffic": "Trànsit",
  "severity.warning": "Avís",
  "severity.info": "A tenir en compte",
  dayDate: "Dia {day}, {date}",
  title: "Temps i trànsit",
  tooEarly: "La previsió del temps arriba una setmana abans. Torna-hi a mirar a partir del {date}.",
  loading: "S'està consultant el temps i el trànsit…",
  error: "No he pogut consultar el temps ni el trànsit. Ho tornaré a provar d'aquí a uns minuts.",
  "unavailable.both": "Ara no puc consultar el temps ni el trànsit.",
  "none.traffic": "Sense avisos de trànsit per al teu viatge.",
  "none.weather": "Sense avisos de temps per al teu viatge.",
  "none.all": "Sense avisos per al teu viatge: no hi ha previstes ni pluja ni incidències de trànsit a prop de les teves parades.",
  "unavailable.weather": "Ara no puc consultar el temps.",
  "unavailable.traffic": "Ara no puc consultar el trànsit.",
  "proposal.offer": "Puc reordenar el teu viatge perquè els llocs a l'aire lliure quedin a les hores més seques.",
  "proposal.see": "Mostra el canvi proposat",
  disclaimer: "Previsions, no certeses: revisa-les abans de sortir. Per al trànsit en temps real, fes servir la teva app de mapes.",

  // Assistant's alert, anywhere in the app.
  "alert.region": "Avís de la teva guia sobre el teu viatge",
  "alert.from": "La teva guia · avís per al teu viatge",
  "alert.close": "Tanca l'avís",
  "alert.seeChange": "Mostra el canvi que proposo",
  "alert.seeTrip": "Mostra-ho a El meu viatge",
};

export default messages;
