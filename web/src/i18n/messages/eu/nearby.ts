/** Namespace "nearby" in Basque. Mirrors es/nearby.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"nearby"> = {
  question: "{name} ondoan nago. Zer ikus dezaket bertan?",

  "alert.region": "Hurbiltasun-abisua",
  "alert.here": "Zure gida · hemen zaude",
  "alert.here.approximate": "Zure gida · hemen zaude · lekuaren posizioa gutxi gorabeherakoa da",
  "alert.distance": "Zure gida · {distance}ra",
  "alert.distance.approximate": "Zure gida · {distance}ra · lekuaren posizioa gutxi gorabeherakoa da",
  "alert.title": "{name} ondoan zaude",
  "alert.close": "Itxi hurbiltasun-abisua",
  "alert.museums": "Hemen aurkitutakoa gaur {museums}(e)n erakusten da.",
  "alert.others.one": "Ibilbideko beste leku bat dago hurbil.",
  "alert.others.other": "Ibilbideko beste {count} leku daude hurbil.",
  "alert.map": "Ikusi mapan",
  "alert.ask": "Kontatu zer dagoen",
  "alert.view": "Ikusi fitxa",
  "alert.mute": "Ez abisatu leku honetaz",

  "status.off": "Desaktibatuta.",
  "status.paused": "Pausatuta, gailu honetan berrabiarazten dituzun arte.",
  "status.denied": "Nabigatzaileak ez du zure kokapena erabiltzen uzten. Baimendu ezazu gune honetarako nabigatzailearen ezarpenetan.",
  "status.unavailable": "Gailu honek ezin digu orain zure kokapena eman.",
  "status.locating": "Zure kokapena bilatzen…",
  "status.on": "Aktibatuta. Hurbiletik pasatzen zarenean abisatuko dizut.",
  "status.tour": "Pausatuta ibilbide gidatuan zehar: ibilbideak geldiune bakoitzaz abisatzen dizu.",

  "control.label.on": "Hurbiltasun-abisuak: aktibatuta",
  "control.label.paused": "Hurbiltasun-abisuak: pausatuta",
  "control.label.off": "Hurbiltasun-abisuak: desaktibatuta",
  "control.pill.on": "Hurbiltasun-abisuak: bai",
  "control.pill.off": "Abisatu hurbil nagoenean",
  "control.title": "Hurbiltasun-abisuak",
  "control.intro": "Aplikazioa irekita dagoela, ibilbideko leku baten ondotik pasatzen zarenean abisatuko dizut.",
  "control.switch": "Abisatu lekuen ondoan nagoenean",
  "control.resume": "Berrabiarazi abisuak",
  "control.legend": "Zein lekutaz abisatu",
  "control.visigothic": "Leku bisigodoak",
  "control.other": "Ibilbideko beste ondare bat",
  "control.otherHint": "«Ondare ez-bisigodoa» gisa markatuta.",
  "control.muted.one": "Leku {count} isilarazi duzu.",
  "control.muted.other": "{count} leku isilarazi dituzu.",
  "control.unmute": "Abisatu berriro",
  "control.privacy": "Zure kokapena gailu honetan bakarrik erabiltzen da eta ez da gordetzen. Pantaila blokeatuta dagoenean edo aplikazioa itxita dagoenean, ez dago abisurik.",
  "control.privacyLink": "Pribatutasuna",
};

export default messages;
