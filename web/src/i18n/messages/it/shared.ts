/** Namespace "shared" in Italian. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(si apre in un'altra scheda)",

  "carousel.previous": "{label}: vedi i precedenti",
  "carousel.next": "{label}: vedi altri",

  "certainty.excavated": "Scavato",
  "certainty.restored": "Ricostruito",
  "certainty.hypothesis": "Ipotesi",
  "certainty.geophysical": "Traccia geofisica",
  "certainty.excavated.description": "Ciò che è stato trovato nello scavo, così com'è.",
  "certainty.restored.description": "Completato a partire da resti scavati e da paralleli noti.",
  "certainty.hypothesis.description": "Una proposta di come poteva essere; non ci sono resti che la confermino.",
  "certainty.geophysical.description": "La pianta rilevata dalla prospezione nel sottosuolo, non scavata.",
  "certainty.legend": "Che cosa significano i sigilli?",

  "claim.source": "Fonte:",
  "claim.page": "p. {page}",
  "claim.basis": "Su cosa si basa",

  "date.legend": "Data",
  "date.none": "Senza data",
  "date.today": "Oggi",
  "date.tomorrow": "Domani",
  "date.other": "Altra data",
  "date.otherButton": "Altra data…",

  "demo.badge": "Demo",
  "demo.title": "Contenuto dimostrativo in attesa di convalida",
  "demo.srSuffix": "· in attesa di convalida",
  nonVisigothic: "Patrimonio non visigoto",

  "notice.undo": "Annulla",
  "notice.close": "Chiudi avviso",

  "piece.provenance": "Provenienza:",
  "piece.foundHere": "È stato trovato qui. Oggi si trova in {museum}.",
  "piece.claims": "Ciò che sappiamo di {name}",
  "piece.label": "Didascalia del museo",

  "route.meta.one": "{transport} · Circa {duration} · {count} tappa",
  "route.meta.other": "{transport} · Circa {duration} · {count} tappe",
  "route.view": "Vedi itinerario",

  "site.interest": "Ti interessa: {themes}",
  "site.inTrip": "Nel tuo viaggio · {time}",
  "site.saved": "Salvato",
  "site.visit": "Visita circa {duration}",

  "image.placeholder": "Immagine provvisoria di {name}",
  "image.photoCredit": "Foto: {author} · {license}",
  "image.provisional": "Immagine provvisoria",
  "image.provisionalCredit": "Immagine provvisoria · {credit}",

  "hours.verifiedOn": "Orari verificati il {date}",
  "hours.verified": "Orari verificati",
  "hours.example": "Orari di esempio (non verificati)",
  "hours.unknown": "Da controllare prima della visita",
  "hours.everyDay": "Tutti i giorni",
  "hours.freeOutdoor": "Accesso libero (spazio all'aperto)",
  "hours.free": "Accesso libero",
  "hours.closed": "Chiuso",
  "hours.noData": "Nessun dato",
  "hours.windowSeparator": " e ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "Da chiedere",
  "access.stepFree": "Accessibile senza gradini (verificato)",
  "access.barriers": "Con gradini o barriere (verificato)",
  "access.seeNote": "Verificato: consulta la nota",
  "certainty.interpretive": "Modello interpretativo",
  "certainty.interpretive.description": "Un pezzo di museo modellato a partire da fotografie. Solo il fronte è fedele; il rilievo, lo spessore, il retro e la scala sono approssimativi.",
  "demo.full": "Demo · in attesa di convalida",
  "claim.pending": "In attesa di convalida",
  downloaded: "Scaricato su questo dispositivo",
  "lightbox.count": "Foto {current} di {total}",
  "lightbox.single": "Foto ingrandita",
  "lightbox.close": "Chiudi",
  "lightbox.previous": "Foto precedente",
  "lightbox.next": "Foto successiva",
  "lightbox.zoom": "Ingrandisci la foto: {alt}",
};

export default messages;
