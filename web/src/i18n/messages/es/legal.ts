/**
 * Namespace "legal": chrome of the legal and credits pages and the site footer. The legal texts
 * themselves (data/legal.ts and the page bodies) are binding in Spanish and stay Spanish until a
 * lawyer reviews a translation; other languages show `spanishOnly` above them. Spanish reference.
 */
const messages = {
  // Links between the legal pages (footer, rail)
  "link.avisoLegal": "Aviso legal",
  "link.privacidad": "Privacidad",
  "link.cookies": "Cookies y almacenamiento",
  "link.accesibilidad": "Accesibilidad",
  "link.creditos": "Créditos",

  // Page frame (components/legal/LegalPage)
  pendingValue: "Dato pendiente",
  pendingConfirm: "Pendiente de confirmar",
  updated: "Actualizado el {date}",
  draft: "Borrador pendiente de revisión jurídica. Los datos marcados como {pending} o {confirm} faltan por completar.",
  spanishOnly: "Por ahora, este texto legal solo está disponible en español, que es la versión válida.",

  // Each legal page: eyebrow and heading
  "avisoLegal.eyebrow": "Aviso legal",
  "avisoLegal.heading": "Quién está detrás de la app y en qué condiciones se usa",
  "privacidad.eyebrow": "Privacidad",
  "privacidad.heading": "Qué datos tratamos y para qué",
  "cookies.eyebrow": "Cookies y almacenamiento",
  "cookies.heading": "Lo que la app guarda en tu dispositivo",
  "accesibilidad.eyebrow": "Accesibilidad",
  "accesibilidad.heading": "Una ruta para todo el mundo",

  // Footer (components/legal/SiteFooter)
  "footer.validation": "Validación científica",
  "footer.validatorSummary": "Asociación cultural sin ánimo de lucro, con sede en Toledo, dedicada a la investigación, la puesta en valor y la difusión del patrimonio visigodo de Toledo y su territorio. Promueve el itinerario cultural «Orígenes de Europa» y edita la revista Urbs Regia.",
  "footer.validatorRole": "Es el asesor científico de esta ruta: valida los relatos, las afirmaciones y las reconstrucciones antes de publicarlos.",
  "footer.newTab": " (se abre en otra pestaña)",
  "footer.funding": "Financiación",
  "footer.legalNav": "Información legal",
  "footer.logoPending": "[Logotipo oficial del Ministerio de Cultura]",

  // /creditos
  "credits.eyebrow": "Créditos",
  "credits.heading": "Quién hace esta ruta",
  "credits.intro": "Investigación, validación, imagen, voz y código: las personas, instituciones y fuentes detrás de cada parada.",
  "credits.funding": "Financiación",
  "credits.sources": "Fuentes",
  "credits.sourcesIntro": "Cada dato histórico de la app cita su fuente y su nivel de evidencia. Estas son las fuentes de las afirmaciones publicadas ({count}):",
  "credits.sourceCount.one": "{count} fuente",
  "credits.sourceCount.other": "{count} fuentes",
  "credits.claimCount.one": "{count} afirmación",
  "credits.claimCount.other": "{count} afirmaciones",
  "credits.noSources": "Todavía no hay afirmaciones publicadas.",
  "credits.images": "Fotografías e ilustraciones",
  "credits.imageCount.one": "{count} imagen",
  "credits.imageCount.other": "{count} imágenes",
  "credits.noImages": "Sin imágenes publicadas.",
  "credits.illustratedMap": "Mapa ilustrado de «{route}»: {credit}",
  "credits.audio": "Locuciones",
  "credits.audioCount.one": "{count} locución en los recorridos guiados.",
  "credits.audioCount.other": "{count} locuciones en los recorridos guiados.",
  "credits.audioMissing": "[Crédito de voz, guion y producción pendiente en {count} locuciones]",
  "credits.models": "Reconstrucciones 3D",
  "credits.modelsIntro":
    "Las reconstrucciones distinguen lo excavado de lo propuesto con un sello en cada modelo. Están basadas en las fuentes indicadas y las revisa el director del yacimiento.",
  "credits.basedOn": ". Basada en: {source}",
  "credits.videos360": "Vídeos 360°",
  "credits.videoPending": ". [Autoría de la grabación pendiente]",
  "credits.podcasts": "Pódcast",
  "credits.videosPlain": "Vídeos",
  "credits.panoramas": "Panorámicas 360°",
  "credits.panoramaPending": ". [Autoría pendiente]",
  "credits.pieces": "Fotografías de piezas de museo",
  "credits.piecesIntro": "Se publican con permiso de cada museo y, en su caso, del titular de la pieza.",
  "credits.maps": "Cartografía",
  "credits.osm": "Mapa base © {link}, con licencia ODbL.",
  "credits.osmLink": "colaboradores de OpenStreetMap",
  "credits.weather": "Tiempo y tráfico",
  "credits.weatherText": "Previsiones meteorológicas: información elaborada por la {aemet}. Incidencias de tráfico: Dirección General de Tráfico, a través del {nap}, con licencia CC BY.",
  "credits.aemet": "Agencia Estatal de Meteorología (AEMET)",
  "credits.nap": "Punto de Acceso Nacional de Tráfico y Movilidad",
  "credits.software": "Software",
  "credits.softwareIntro": "La app está hecha con software libre:",
  "credits.softwareNextReact": "Next.js y React",
} satisfies Record<string, string>;

export default messages;
