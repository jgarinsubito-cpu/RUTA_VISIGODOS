/** Namespace "nearby" in Galician. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "Estou preto de {name}. Que podo ver alí?",

  "alert.region": "Aviso de proximidade",
  "alert.here": "A túa guía · estás aquí",
  "alert.here.approximate": "A túa guía · estás aquí · posición do lugar aproximada",
  "alert.distance": "A túa guía · a {distance}",
  "alert.distance.approximate": "A túa guía · a {distance} · posición do lugar aproximada",
  "alert.title": "Estás preto de {name}",
  "alert.close": "Pechar aviso de proximidade",
  "alert.museums": "O que se atopou aquí exponse hoxe en {museums}.",
  "alert.others.one": "Hai outro lugar da ruta preto.",
  "alert.others.other": "Hai {count} lugares máis da ruta preto.",
  "alert.map": "Velos no mapa",
  "alert.ask": "Cóntame que hai",
  "alert.view": "Ver a ficha",
  "alert.mute": "Non avisar deste lugar",

  "status.off": "Desactivados.",
  "status.paused": "En pausa ata que os retomes neste dispositivo.",
  "status.denied": "O navegador non deixa usar a túa localización. Permítea para este sitio nos axustes do navegador.",
  "status.unavailable": "Este dispositivo non nos pode dar a túa localización agora.",
  "status.locating": "Buscando a túa localización…",
  "status.on": "Activados. Avisareite cando pases preto.",
  "status.tour": "En pausa durante o percorrido guiado: o percorrido avísate de cada parada.",

  "control.label.on": "Avisos de proximidade: activados",
  "control.label.paused": "Avisos de proximidade: en pausa",
  "control.label.off": "Avisos de proximidade: desactivados",
  "control.pill.on": "Avisos de proximidade: si",
  "control.pill.off": "Avisarme preto",
  "control.title": "Avisos de proximidade",
  "control.intro": "Coa app aberta, aviso cando pases preto dun lugar da ruta.",
  "control.switch": "Avisarme preto de lugares",
  "control.resume": "Retomar os avisos",
  "control.legend": "De que lugares avisar",
  "control.visigothic": "Lugares visigodos",
  "control.other": "Outro patrimonio da ruta",
  "control.otherHint": "Marcado como «Patrimonio non visigodo».",
  "control.muted.one": "Silenciaches {count} lugar.",
  "control.muted.other": "Silenciaches {count} lugares.",
  "control.unmute": "Volver avisar",
  "control.privacy": "A túa localización úsase só neste dispositivo e non se garda. Coa pantalla bloqueada ou a app pechada non hai avisos.",
  "control.privacyLink": "Privacidade",
};

export default messages;
