/** Namespace "shared" in Galician. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(ábrese noutra lapela)",

  "carousel.previous": "{label}: ver anteriores",
  "carousel.next": "{label}: ver máis",

  "certainty.excavated": "Escavado",
  "certainty.restored": "Restituído",
  "certainty.hypothesis": "Hipótese",
  "certainty.geophysical": "Pegada xeofísica",
  "certainty.excavated.description": "O que se atopou na escavación, tal como está.",
  "certainty.restored.description": "Completado a partir de restos escavados e de paralelos coñecidos.",
  "certainty.hypothesis.description": "Unha proposta de como puido ser; non hai restos que a confirmen.",
  "certainty.geophysical.description": "A planta que detectou a prospección baixo terra, sen escavar.",
  "certainty.legend": "Que significan os selos?",

  "claim.source": "Fonte:",
  "claim.page": "p. {page}",
  "claim.basis": "En que se basea",

  "date.legend": "Data",
  "date.none": "Sen data",
  "date.today": "Hoxe",
  "date.tomorrow": "Mañá",
  "date.other": "Outra data",
  "date.otherButton": "Outra data…",

  "demo.badge": "Demo",
  "demo.title": "Contido de demostración pendente de validación",
  "demo.srSuffix": "· pendente de validación",
  nonVisigothic: "Patrimonio non visigodo",

  "notice.undo": "Desfacer",
  "notice.close": "Pechar aviso",

  "piece.provenance": "Procedencia:",
  "piece.foundHere": "Atopouse aquí. Hoxe está en {museum}.",
  "piece.claims": "O que sabemos de {name}",
  "piece.label": "Cartela do museo",

  "route.meta.one": "{transport} · Aprox. {duration} · {count} parada",
  "route.meta.other": "{transport} · Aprox. {duration} · {count} paradas",
  "route.view": "Ver ruta",

  "site.interest": "Interésache: {themes}",
  "site.inTrip": "Na túa viaxe · {time}",
  "site.saved": "Gardado",
  "site.visit": "Visita aprox. {duration}",

  "image.placeholder": "Imaxe provisional de {name}",
  "image.photoCredit": "Foto: {author} · {license}",
  "image.provisional": "Imaxe provisional",
  "image.provisionalCredit": "Imaxe provisional · {credit}",

  "hours.verifiedOn": "Horario verificado o {date}",
  "hours.verified": "Horario verificado",
  "hours.example": "Horario de exemplo (non verificado)",
  "hours.unknown": "Consultar antes de ir",
  "hours.everyDay": "Todos os días",
  "hours.freeOutdoor": "Acceso libre (espazo exterior)",
  "hours.free": "Acceso libre",
  "hours.closed": "Pechado",
  "hours.noData": "Sen datos",
  "hours.windowSeparator": " e ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "Consultar",
  "access.stepFree": "Accesible sen chanzos (verificado)",
  "access.barriers": "Con chanzos ou barreiras (verificado)",
  "access.seeNote": "Verificado: consulta a nota",
  "certainty.interpretive": "Modelo de interpretación",
  "certainty.interpretive.description": "Unha peza de museo modelada a partir de fotografías. Só a fronte é fiel; o relevo, o grosor, o reverso e a escala son aproximados.",
  "demo.full": "Demo · pendente de validación",
  "claim.pending": "Pendente de validación",
  downloaded: "Descargado neste dispositivo",
  "lightbox.count": "Foto {current} de {total}",
  "lightbox.single": "Foto ampliada",
  "lightbox.close": "Pechar",
  "lightbox.previous": "Foto anterior",
  "lightbox.next": "Foto seguinte",
  "lightbox.zoom": "Ampliar a foto: {alt}",
};

export default messages;
