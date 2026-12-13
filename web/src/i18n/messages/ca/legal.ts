/** Namespace "legal" in Catalan. Mirrors es/legal.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"legal"> = {
  // Links between the legal pages (footer, rail)
  "link.avisoLegal": "Avís legal",
  "link.privacidad": "Privadesa",
  "link.cookies": "Galetes i emmagatzematge",
  "link.accesibilidad": "Accessibilitat",
  "link.creditos": "Crèdits",

  // Page frame (components/legal/LegalPage)
  pendingValue: "Dada pendent",
  pendingConfirm: "Pendent de confirmar",
  updated: "Actualitzat el {date}",
  draft: "Esborrany pendent de revisió jurídica. Les dades marcades com a {pending} o {confirm} encara s'han de completar.",
  spanishOnly: "De moment, aquest text legal només està disponible en castellà, que és la versió vàlida.",

  // Each legal page: eyebrow and heading
  "avisoLegal.eyebrow": "Avís legal",
  "avisoLegal.heading": "Qui hi ha darrere de l'app i en quines condicions s'utilitza",
  "privacidad.eyebrow": "Privadesa",
  "privacidad.heading": "Quines dades tractem i per a què",
  "cookies.eyebrow": "Galetes i emmagatzematge",
  "cookies.heading": "El que l'app desa al teu dispositiu",
  "accesibilidad.eyebrow": "Accessibilitat",
  "accesibilidad.heading": "Una ruta per a tothom",

  // Footer (components/legal/SiteFooter)
  "footer.validation": "Validació científica",
  "footer.validatorSummary": "Associació cultural sense ànim de lucre, amb seu a Toledo, dedicada a la recerca, la posada en valor i la difusió del patrimoni visigot de Toledo i el seu territori. Promou l'itinerari cultural «Orígenes de Europa» i edita la revista Urbs Regia.",
  "footer.validatorRole": "És l'assessor científic d'aquesta ruta: valida els relats, les afirmacions i les reconstruccions abans de publicar-los.",
  "footer.newTab": " (s'obre en una altra pestanya)",
  "footer.funding": "Finançament",
  "footer.legalNav": "Informació legal",
  "footer.logoPending": "[Logotip oficial del Ministerio de Cultura]",

  // /creditos
  "credits.eyebrow": "Crèdits",
  "credits.heading": "Qui fa aquesta ruta",
  "credits.intro": "Recerca, validació, imatge, veu i codi: les persones, institucions i fonts que hi ha darrere de cada parada.",
  "credits.funding": "Finançament",
  "credits.sources": "Fonts",
  "credits.sourcesIntro": "Cada dada històrica de l'app cita la seva font i el seu nivell d'evidència. Aquestes són les fonts de les afirmacions publicades ({count}):",
  "credits.sourceCount.one": "{count} font",
  "credits.sourceCount.other": "{count} fonts",
  "credits.claimCount.one": "{count} afirmació",
  "credits.claimCount.other": "{count} afirmacions",
  "credits.noSources": "Encara no hi ha afirmacions publicades.",
  "credits.images": "Fotografies i il·lustracions",
  "credits.imageCount.one": "{count} imatge",
  "credits.imageCount.other": "{count} imatges",
  "credits.noImages": "Sense imatges publicades.",
  "credits.illustratedMap": "Mapa il·lustrat de «{route}»: {credit}",
  "credits.audio": "Locucions",
  "credits.audioCount.one": "{count} locució als recorreguts guiats.",
  "credits.audioCount.other": "{count} locucions als recorreguts guiats.",
  "credits.audioMissing": "[Crèdit de veu, guió i producció pendent en {count} locucions]",
  "credits.models": "Reconstruccions 3D",
  "credits.modelsIntro":
    "Les reconstruccions distingeixen allò excavat d'allò proposat amb un segell a cada model. Es basen en les fonts indicades i les revisa el director del jaciment.",
  "credits.basedOn": ". Basada en: {source}",
  "credits.videos360": "Vídeos 360°",
  "credits.videoPending": ". [Autoria de l'enregistrament pendent]",
  "credits.podcasts": "Pòdcasts",
  "credits.videosPlain": "Vídeos",
  "credits.panoramas": "Panoràmiques 360°",
  "credits.panoramaPending": ". [Autoria pendent]",
  "credits.pieces": "Fotografies de peces de museu",
  "credits.piecesIntro": "Es publiquen amb el permís de cada museu i, si escau, del titular de la peça.",
  "credits.maps": "Cartografia",
  "credits.osm": "Mapa base © {link}, amb llicència ODbL.",
  "credits.osmLink": "col·laboradors d'OpenStreetMap",
  "credits.weather": "Temps i trànsit",
  "credits.weatherText": "Previsions meteorològiques: informació elaborada per l'{aemet}. Incidències de trànsit: Dirección General de Tráfico, a través del {nap}, amb llicència CC BY.",
  "credits.aemet": "Agència Estatal de Meteorologia (AEMET)",
  "credits.nap": "Punt d'Accés Nacional de Trànsit i Mobilitat",
  "credits.software": "Programari",
  "credits.softwareIntro": "L'app està feta amb programari lliure:",
  "credits.softwareNextReact": "Next.js i React",
};

export default messages;
