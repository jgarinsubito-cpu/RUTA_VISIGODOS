/** Namespace "shared" in European Portuguese. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(abre noutro separador)",

  "carousel.previous": "{label}: ver anteriores",
  "carousel.next": "{label}: ver mais",

  "certainty.excavated": "Escavado",
  "certainty.restored": "Restituído",
  "certainty.hypothesis": "Hipótese",
  "certainty.geophysical": "Vestígio geofísico",
  "certainty.excavated.description": "O que foi encontrado na escavação, tal como está.",
  "certainty.restored.description": "Completado a partir de vestígios escavados e de paralelos conhecidos.",
  "certainty.hypothesis.description": "Uma proposta de como poderá ter sido; não há vestígios que a confirmem.",
  "certainty.geophysical.description": "A planta detetada pela prospeção no subsolo, sem escavar.",
  "certainty.legend": "O que significam os selos?",

  "claim.source": "Fonte:",
  "claim.page": "p. {page}",
  "claim.basis": "Em que se baseia",

  "date.legend": "Data",
  "date.none": "Sem data",
  "date.today": "Hoje",
  "date.tomorrow": "Amanhã",
  "date.other": "Outra data",
  "date.otherButton": "Outra data…",

  "demo.badge": "Demo",
  "demo.title": "Conteúdo de demonstração pendente de validação",
  "demo.srSuffix": "· pendente de validação",
  nonVisigothic: "Património não visigodo",

  "notice.undo": "Anular",
  "notice.close": "Fechar aviso",

  "piece.provenance": "Proveniência:",
  "piece.foundHere": "Foi encontrada aqui. Hoje está em {museum}.",
  "piece.claims": "O que sabemos de {name}",
  "piece.label": "Tabela do museu",

  "route.meta.one": "{transport} · Aprox. {duration} · {count} paragem",
  "route.meta.other": "{transport} · Aprox. {duration} · {count} paragens",
  "route.view": "Ver rota",

  "site.interest": "Interessa-lhe: {themes}",
  "site.inTrip": "Na sua viagem · {time}",
  "site.saved": "Guardado",
  "site.visit": "Visita aprox. {duration}",

  "image.placeholder": "Imagem provisória de {name}",
  "image.photoCredit": "Foto: {author} · {license}",
  "image.provisional": "Imagem provisória",
  "image.provisionalCredit": "Imagem provisória · {credit}",

  "hours.verifiedOn": "Horário verificado em {date}",
  "hours.verified": "Horário verificado",
  "hours.example": "Horário de exemplo (não verificado)",
  "hours.unknown": "Consultar antes de ir",
  "hours.everyDay": "Todos os dias",
  "hours.freeOutdoor": "Acesso livre (espaço exterior)",
  "hours.free": "Acesso livre",
  "hours.closed": "Fechado",
  "hours.noData": "Sem dados",
  "hours.windowSeparator": " e ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "Consultar",
  "access.stepFree": "Acessível sem degraus (verificado)",
  "access.barriers": "Com degraus ou barreiras (verificado)",
  "access.seeNote": "Verificado: consulte a nota",
  "certainty.interpretive": "Modelo de interpretação",
  "certainty.interpretive.description": "Uma peça de museu modelada a partir de fotografias. Só a frente é fiel; o relevo, a espessura, o verso e a escala são aproximados.",
  "demo.full": "Demo · pendente de validação",
  "claim.pending": "Pendente de validação",
  downloaded: "Descarregado neste dispositivo",
  "lightbox.count": "Foto {current} de {total}",
  "lightbox.single": "Foto ampliada",
  "lightbox.close": "Fechar",
  "lightbox.previous": "Foto anterior",
  "lightbox.next": "Foto seguinte",
  "lightbox.zoom": "Ampliar a foto: {alt}",
};

export default messages;
