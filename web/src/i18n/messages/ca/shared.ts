/** Namespace "shared" in Catalan. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(s'obre en una altra pestanya)",

  "carousel.previous": "{label}: mostra els anteriors",
  "carousel.next": "{label}: mostra'n més",

  "certainty.excavated": "Excavat",
  "certainty.restored": "Restituït",
  "certainty.hypothesis": "Hipòtesi",
  "certainty.geophysical": "Empremta geofísica",
  "certainty.excavated.description": "El que s'ha trobat a l'excavació, tal com és.",
  "certainty.restored.description": "Completat a partir de restes excavades i de paral·lels coneguts.",
  "certainty.hypothesis.description": "Una proposta de com podia ser; no hi ha restes que la confirmin.",
  "certainty.geophysical.description": "La planta que va detectar la prospecció sota terra, sense excavar.",
  "certainty.legend": "Què volen dir els segells?",

  "claim.source": "Font:",
  "claim.page": "p. {page}",
  "claim.basis": "En què es basa",

  "date.legend": "Data",
  "date.none": "Sense data",
  "date.today": "Avui",
  "date.tomorrow": "Demà",
  "date.other": "Una altra data",
  "date.otherButton": "Una altra data…",

  "demo.badge": "Demo",
  "demo.title": "Contingut de demostració pendent de validació",
  "demo.srSuffix": "· pendent de validació",
  nonVisigothic: "Patrimoni no visigot",

  "notice.undo": "Desfés",
  "notice.close": "Tanca l'avís",

  "piece.provenance": "Procedència:",
  "piece.foundHere": "Es va trobar aquí. Avui és a {museum}.",
  "piece.claims": "El que sabem de {name}",
  "piece.label": "Cartel·la del museu",

  "route.meta.one": "{transport} · Aprox. {duration} · {count} parada",
  "route.meta.other": "{transport} · Aprox. {duration} · {count} parades",
  "route.view": "Mostra la ruta",

  "site.interest": "T'interessa: {themes}",
  "site.inTrip": "Al teu viatge · {time}",
  "site.saved": "Desat",
  "site.visit": "Visita aprox. {duration}",

  "image.placeholder": "Imatge provisional de {name}",
  "image.photoCredit": "Foto: {author} · {license}",
  "image.provisional": "Imatge provisional",
  "image.provisionalCredit": "Imatge provisional · {credit}",

  "hours.verifiedOn": "Horari verificat el {date}",
  "hours.verified": "Horari verificat",
  "hours.example": "Horari d'exemple (no verificat)",
  "hours.unknown": "Consulteu-ho abans d’anar-hi",
  "hours.everyDay": "Cada dia",
  "hours.freeOutdoor": "Accés lliure (espai exterior)",
  "hours.free": "Accés lliure",
  "hours.closed": "Tancat",
  "hours.noData": "Sense dades",
  "hours.windowSeparator": " i ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "Consulteu-ho",
  "access.stepFree": "Accessible sense graons (verificat)",
  "access.barriers": "Amb graons o barreres (verificat)",
  "access.seeNote": "Verificat: consulta la nota",
  "certainty.interpretive": "Model d'interpretació",
  "certainty.interpretive.description": "Una peça de museu modelada a partir de fotografies. Només el davant és fidel; el relleu, el gruix, el revers i l'escala són aproximats.",
  "demo.full": "Demo · pendent de validació",
  "claim.pending": "Pendent de validació",
  downloaded: "Baixat en aquest dispositiu",
  "lightbox.count": "Foto {current} de {total}",
  "lightbox.single": "Foto ampliada",
  "lightbox.close": "Tanca",
  "lightbox.previous": "Foto anterior",
  "lightbox.next": "Foto següent",
  "lightbox.zoom": "Amplia la foto: {alt}",
};

export default messages;
