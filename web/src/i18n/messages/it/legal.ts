/** Namespace "legal" in Italian. Mirrors es/legal.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"legal"> = {
  // Links between the legal pages (footer, rail)
  "link.avisoLegal": "Note legali",
  "link.privacidad": "Privacy",
  "link.cookies": "Cookie e archiviazione",
  "link.accesibilidad": "Accessibilità",
  "link.creditos": "Crediti",

  // Page frame (components/legal/LegalPage)
  pendingValue: "Dato da completare",
  pendingConfirm: "Da confermare",
  updated: "Aggiornato il {date}",
  draft: "Bozza in attesa di revisione legale. I dati contrassegnati come {pending} o {confirm} devono ancora essere completati.",
  spanishOnly: "Per ora questo testo legale è disponibile solo in spagnolo, che è la versione valida.",

  // Each legal page: eyebrow and heading
  "avisoLegal.eyebrow": "Note legali",
  "avisoLegal.heading": "Chi c'è dietro l'app e a quali condizioni si usa",
  "privacidad.eyebrow": "Privacy",
  "privacidad.heading": "Quali dati trattiamo e per quale scopo",
  "cookies.eyebrow": "Cookie e archiviazione",
  "cookies.heading": "Ciò che l'app salva sul tuo dispositivo",
  "accesibilidad.eyebrow": "Accessibilità",
  "accesibilidad.heading": "Un itinerario per tutti",

  // Footer (components/legal/SiteFooter)
  "footer.validation": "Validazione scientifica",
  "footer.validatorSummary": "Associazione culturale senza scopo di lucro, con sede a Toledo, dedicata alla ricerca, alla valorizzazione e alla divulgazione del patrimonio visigoto di Toledo e del suo territorio. Promuove l'itinerario culturale «Orígenes de Europa» e pubblica la rivista Urbs Regia.",
  "footer.validatorRole": "È il consulente scientifico di questo itinerario: convalida i racconti, le affermazioni e le ricostruzioni prima della pubblicazione.",
  "footer.newTab": " (si apre in un'altra scheda)",
  "footer.funding": "Finanziamento",
  "footer.legalNav": "Informazioni legali",
  "footer.logoPending": "[Logo ufficiale del Ministerio de Cultura]",

  // /creditos
  "credits.eyebrow": "Crediti",
  "credits.heading": "Chi realizza questo itinerario",
  "credits.intro": "Ricerca, validazione, immagini, voce e codice: le persone, le istituzioni e le fonti dietro ogni tappa.",
  "credits.funding": "Finanziamento",
  "credits.sources": "Fonti",
  "credits.sourcesIntro": "Ogni dato storico dell'app cita la sua fonte e il suo livello di evidenza. Queste sono le fonti delle affermazioni pubblicate ({count}):",
  "credits.sourceCount.one": "{count} fonte",
  "credits.sourceCount.other": "{count} fonti",
  "credits.claimCount.one": "{count} affermazione",
  "credits.claimCount.other": "{count} affermazioni",
  "credits.noSources": "Non ci sono ancora affermazioni pubblicate.",
  "credits.images": "Fotografie e illustrazioni",
  "credits.imageCount.one": "{count} immagine",
  "credits.imageCount.other": "{count} immagini",
  "credits.noImages": "Nessuna immagine pubblicata.",
  "credits.illustratedMap": "Mappa illustrata di «{route}»: {credit}",
  "credits.audio": "Voci narranti",
  "credits.audioCount.one": "{count} narrazione audio nei percorsi guidati.",
  "credits.audioCount.other": "{count} narrazioni audio nei percorsi guidati.",
  "credits.audioMissing": "[Crediti di voce, testo e produzione da completare per {count} narrazioni audio]",
  "credits.models": "Ricostruzioni 3D",
  "credits.modelsIntro":
    "Le ricostruzioni distinguono ciò che è stato scavato da ciò che è proposto con un sigillo su ogni modello. Si basano sulle fonti indicate e sono riviste dal direttore dello scavo.",
  "credits.basedOn": ". Basata su: {source}",
  "credits.videos360": "Video 360°",
  "credits.videoPending": ". [Autore della ripresa da completare]",
  "credits.podcasts": "Podcast",
  "credits.videosPlain": "Video",
  "credits.panoramas": "Panoramiche 360°",
  "credits.panoramaPending": ". [Autore da completare]",
  "credits.pieces": "Fotografie di reperti museali",
  "credits.piecesIntro": "Sono pubblicate con il permesso di ciascun museo e, se del caso, del proprietario del reperto.",
  "credits.maps": "Cartografia",
  "credits.osm": "Mappa di base © {link}, con licenza ODbL.",
  "credits.osmLink": "collaboratori di OpenStreetMap",
  "credits.weather": "Meteo e traffico",
  "credits.weatherText": "Previsioni meteorologiche: informazioni elaborate dalla {aemet}. Segnalazioni sul traffico: Dirección General de Tráfico, tramite il {nap}, con licenza CC BY.",
  "credits.aemet": "Agencia Estatal de Meteorología (AEMET)",
  "credits.nap": "Punto di accesso nazionale per il traffico e la mobilità",
  "credits.software": "Software",
  "credits.softwareIntro": "L'app è realizzata con software libero:",
  "credits.softwareNextReact": "Next.js e React",
};

export default messages;
