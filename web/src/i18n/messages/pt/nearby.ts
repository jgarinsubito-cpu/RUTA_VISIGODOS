/** Namespace "nearby" in European Portuguese. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "Estou perto de {name}. O que posso ver lá?",

  "alert.region": "Aviso de proximidade",
  "alert.here": "O seu guia · está aqui",
  "alert.here.approximate": "O seu guia · está aqui · posição do local aproximada",
  "alert.distance": "O seu guia · a {distance}",
  "alert.distance.approximate": "O seu guia · a {distance} · posição do local aproximada",
  "alert.title": "Está perto de {name}",
  "alert.close": "Fechar aviso de proximidade",
  "alert.museums": "O que aqui se encontrou expõe-se hoje em {museums}.",
  "alert.others.one": "Há outro local da rota perto.",
  "alert.others.other": "Há mais {count} locais da rota perto.",
  "alert.map": "Vê-los no mapa",
  "alert.ask": "Conte-me o que há",
  "alert.view": "Ver a ficha",
  "alert.mute": "Não avisar sobre este local",

  "status.off": "Desativados.",
  "status.paused": "Em pausa até os retomar neste dispositivo.",
  "status.denied": "O navegador não permite usar a sua localização. Autorize-a para este site nas definições do navegador.",
  "status.unavailable": "Este dispositivo não nos consegue dar a sua localização agora.",
  "status.locating": "A procurar a sua localização…",
  "status.on": "Ativados. Aviso quando passar perto.",
  "status.tour": "Em pausa durante o percurso guiado: o percurso avisa de cada paragem.",

  "control.label.on": "Avisos de proximidade: ativados",
  "control.label.paused": "Avisos de proximidade: em pausa",
  "control.label.off": "Avisos de proximidade: desativados",
  "control.pill.on": "Avisos de proximidade: sim",
  "control.pill.off": "Avisar-me por perto",
  "control.title": "Avisos de proximidade",
  "control.intro": "Com a app aberta, aviso quando passar perto de um local da rota.",
  "control.switch": "Avisar-me perto de locais",
  "control.resume": "Retomar os avisos",
  "control.legend": "De que locais avisar",
  "control.visigothic": "Locais visigodos",
  "control.other": "Outro património da rota",
  "control.otherHint": "Assinalado como «Património não visigodo».",
  "control.muted.one": "Silenciou {count} local.",
  "control.muted.other": "Silenciou {count} locais.",
  "control.unmute": "Voltar a avisar",
  "control.privacy": "A sua localização é usada só neste dispositivo e não é guardada. Com o ecrã bloqueado ou a app fechada não há avisos.",
  "control.privacyLink": "Privacidade",
};

export default messages;
