/** Namespace "nearby" in Catalan. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "Soc a prop de {name}. Què hi puc veure?",

  "alert.region": "Avís de proximitat",
  "alert.here": "La teva guia · ets aquí",
  "alert.here.approximate": "La teva guia · ets aquí · posició del lloc aproximada",
  "alert.distance": "La teva guia · a {distance}",
  "alert.distance.approximate": "La teva guia · a {distance} · posició del lloc aproximada",
  "alert.title": "Ets a prop de {name}",
  "alert.close": "Tanca l'avís de proximitat",
  "alert.museums": "El que es va trobar aquí s'exposa avui a {museums}.",
  "alert.others.one": "Hi ha un altre lloc de la ruta a prop.",
  "alert.others.other": "Hi ha {count} llocs més de la ruta a prop.",
  "alert.map": "Mostra'ls al mapa",
  "alert.ask": "Explica'm què hi ha",
  "alert.view": "Mostra la fitxa",
  "alert.mute": "No m'avisis d'aquest lloc",

  "status.off": "Desactivats.",
  "status.paused": "En pausa fins que els reprenguis en aquest dispositiu.",
  "status.denied": "El navegador no permet fer servir la teva ubicació. Permet-la per a aquest lloc web a la configuració del navegador.",
  "status.unavailable": "Aquest dispositiu no ens pot donar la teva ubicació ara.",
  "status.locating": "S'està cercant la teva ubicació…",
  "status.on": "Activats. T'avisaré quan passis a prop.",
  "status.tour": "En pausa durant el recorregut guiat: el recorregut t'avisa de cada parada.",

  "control.label.on": "Avisos de proximitat: activats",
  "control.label.paused": "Avisos de proximitat: en pausa",
  "control.label.off": "Avisos de proximitat: desactivats",
  "control.pill.on": "Avisos de proximitat: sí",
  "control.pill.off": "Avisa'm a prop",
  "control.title": "Avisos de proximitat",
  "control.intro": "Amb l'app oberta, t'aviso quan passis a prop d'un lloc de la ruta.",
  "control.switch": "Avisa'm a prop de llocs",
  "control.resume": "Reprèn els avisos",
  "control.legend": "De quins llocs cal avisar",
  "control.visigothic": "Llocs visigots",
  "control.other": "Altre patrimoni de la ruta",
  "control.otherHint": "Marcat com a «Patrimoni no visigot».",
  "control.muted.one": "Has silenciat {count} lloc.",
  "control.muted.other": "Has silenciat {count} llocs.",
  "control.unmute": "Torna a avisar",
  "control.privacy": "La teva ubicació només s'utilitza en aquest dispositiu i no es desa. Amb la pantalla bloquejada o l'app tancada no hi ha avisos.",
  "control.privacyLink": "Privadesa",
};

export default messages;
