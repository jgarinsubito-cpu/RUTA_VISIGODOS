/**
 * Facts the legal pages (aviso legal, privacidad, cookies, accesibilidad, créditos) are built from.
 * One place, so the texts never disagree with each other.
 *
 * Values in square brackets are still unknown: the pages show them highlighted as "pendiente" and
 * the app must not be published as v1.0 while any is left (see `pendingLegalFields`). Do not
 * invent them. The texts are a draft until a lawyer has reviewed them (`reviewedByLawyer`).
 */
import { INTL_TAG, type Locale } from "@/i18n/locales";

export interface LegalOwner {
  /** Company name (razón social). */
  name: string;
  nif: string;
  address: string;
  /** Registro Mercantil entry: tomo, folio, hoja, inscripción. */
  registry: string;
  email: string;
  /** Address for data protection requests (may be the same as `email`). */
  privacyEmail: string;
  /** Data protection officer, if appointed (not mandatory for this processing). */
  dpo?: string;
}

/** A service that receives visitor data, as the privacy page explains it. */
export interface DataRecipient {
  id: string;
  name: string;
  /** What it does for the app. */
  role: string;
  /** What it receives. */
  data: string;
  /** Where it processes the data, and the safeguard if it is outside the EEA. */
  location: string;
  /** "encargado": processes on our behalf; "responsable": its own controller (the visitor deals with it directly). */
  kind: "encargado" | "responsable";
  policyUrl?: string;
}

export const LEGAL = {
  /** Date of the texts, shown on every page (update it whenever a text changes). */
  updated: "2026-12-13",
  /** false while the texts are a draft. The pages say so at the top. */
  reviewedByLawyer: false,
  product: "Ruta Visigoda de Toledo",
  domain: "[dominio de la app, p. ej. rutavisigoda.es]",
  /**
   * The company that runs the app and decides on the visitor data. The project documents name
   * Súbito Red Desarrollos (operates the platform) and SNEO Mestizaje Projects (grant applicant,
   * receives rights assignments): which one is the titular is a decision still to take.
   */
  owner: {
    name: "[Razón social del titular]",
    nif: "[NIF]",
    address: "[Domicilio social]",
    registry: "[Datos de inscripción en el Registro Mercantil]",
    email: "[correo de contacto]",
    privacyEmail: "[correo para protección de datos]",
  } satisfies LegalOwner as LegalOwner,
  /** Months an account with no sign-in is kept before it is deleted. */
  inactiveAccountMonths: 24,
  /** Who reads the accessibility feedback, and how soon it is answered. */
  accessibilityReplyDays: 20,
  /** Supervisory authority. */
  authority: { name: "Agencia Española de Protección de Datos (AEPD)", url: "https://www.aepd.es" },
} as const;

/** Every service that can receive visitor data. Which assistant provider applies is decided at run time. */
export const RECIPIENTS: Record<string, DataRecipient> = {
  hosting: {
    id: "hosting",
    name: "[Proveedor de alojamiento de la app]",
    role: "Sirve la app y ejecuta tu guía (la inteligencia artificial de la app).",
    data: "Dirección IP y datos técnicos de cada petición, y el texto de las preguntas a tu guía mientras se responden.",
    location: "[Ubicación de los servidores y garantía si está fuera del Espacio Económico Europeo]",
    kind: "encargado",
  },
  supabase: {
    id: "supabase",
    name: "Supabase",
    role: "Base de datos de las cuentas y de los contenidos publicados.",
    data: "Solo si creas una cuenta: correo, nombre, país si lo indicas, preferencias de visita y, con tu permiso expreso, necesidades de accesibilidad.",
    location: "[Región del proyecto de Supabase, p. ej. UE (Fráncfort)]",
    kind: "encargado",
    policyUrl: "https://supabase.com/privacy",
  },
  anthropic: {
    id: "anthropic",
    name: "Anthropic (modelo Claude)",
    role: "Redacta las respuestas de tu guía a partir de las fuentes validadas.",
    data: "Tu pregunta, los últimos mensajes de la conversación, el contexto del viaje (zona, fecha, horario, transporte) y tus preferencias, incluidas las necesidades de accesibilidad que hayas indicado. No recibe tu nombre, tu correo ni tu IP.",
    location: "Estados Unidos, con cláusulas contractuales tipo de la Comisión Europea [confirmar en el contrato con el proveedor].",
    kind: "encargado",
    policyUrl: "https://www.anthropic.com/legal/privacy",
  },
  deepseek: {
    id: "deepseek",
    name: "DeepSeek",
    role: "Redacta las respuestas de tu guía a partir de las fuentes validadas.",
    data: "Tu pregunta, los últimos mensajes de la conversación, el contexto del viaje y tus preferencias, incluidas las necesidades de accesibilidad que hayas indicado. No recibe tu nombre, tu correo ni tu IP.",
    location: "República Popular China, país sin decisión de adecuación de la Comisión Europea [requiere garantías del art. 46 RGPD; no recomendado en producción].",
    kind: "encargado",
    policyUrl: "https://platform.deepseek.com/downloads/DeepSeek%20Privacy%20Policy.html",
  },
  google: {
    id: "google",
    name: "Google",
    role: "Inicio de sesión con Google (si lo eliges), el enlace «Cómo llegar», que abre Google Maps, y «Servicios cercanos», que muestra datos de Google Maps en la ficha de cada lugar y en la página Servicios (/servicios).",
    data: "tu nombre y tu correo cuando entras con Google; el destino y tus datos de navegación cuando abres «Cómo llegar»; y, cuando abres «Servicios cercanos» o buscas en él desde la página Servicios, tu dirección IP, datos técnicos del navegador y la zona del lugar, no tu ubicación.",
    location: "Según la política de Google.",
    kind: "responsable",
    policyUrl: "https://policies.google.com/privacy",
  },
  tiles: {
    id: "tiles",
    name: "[Proveedor de mapas base] (hoy, servidores de teselas de OpenStreetMap)",
    role: "Dibuja el mapa de fondo.",
    data: "Tu dirección IP y la zona del mapa que miras, al cargar cada tesela. No recibe tu ubicación.",
    location: "[Ubicación del proveedor de mapas elegido para producción]",
    kind: "responsable",
    policyUrl: "https://osmfoundation.org/wiki/Privacy_Policy",
  },
};

/**
 * Google's own terms for end users of Google Maps content («Servicios cercanos»): the aviso legal and
 * the privacy page link both, as the Google Maps Platform terms require.
 */
export const GOOGLE_MAPS_TERMS_URL = "https://maps.google.com/help/terms_maps/";
export const GOOGLE_PRIVACY_URL = "https://policies.google.com/privacy";

/** Which model provider answers, as the assistant chooses it (domain/assistant/index.ts): Claude first, then DeepSeek. Server only. */
export function assistantRecipient(env: Record<string, string | undefined> = process.env): DataRecipient | null {
  if (env.ANTHROPIC_API_KEY) return RECIPIENTS.anthropic;
  if (env.DEEPSEEK_API_KEY) return RECIPIENTS.deepseek;
  return null;
}

/** A value still to be filled in (written as "[…]"). */
export function isPending(value: string): boolean {
  return /\[[^\]]+\]/.test(value);
}

/** Every pending value, by where it is: the checklist before publishing v1.0. */
export function pendingLegalFields(): string[] {
  const out: string[] = [];
  if (isPending(LEGAL.domain)) out.push("domain");
  for (const [k, v] of Object.entries(LEGAL.owner)) if (typeof v === "string" && isPending(v)) out.push(`owner.${k}`);
  for (const r of Object.values(RECIPIENTS)) {
    for (const [k, v] of Object.entries(r)) if (typeof v === "string" && isPending(v)) out.push(`${r.id}.${k}`);
  }
  if (!LEGAL.reviewedByLawyer) out.push("reviewedByLawyer");
  return out;
}

/** "5 de noviembre de 2026", in the page's language. */
export function legalDate(iso: string = LEGAL.updated, locale: Locale = "es"): string {
  return new Intl.DateTimeFormat(INTL_TAG[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));
}

/** A "[…]" placeholder: a value still to be filled in or confirmed. Never shown to visitors as is. */
export const PENDING_PART = /\[[^\]]+\]/;

/**
 * People and organisations credited on /creditos besides what the catalog credits item by item.
 * Roles marked "[confirmar]" must be confirmed by each person before publishing: until then the
 * entry is not shown (`confirmedProjectCredits`).
 */
export const PROJECT_CREDITS: { heading: string; entries: { name: string; role: string }[] }[] = [
  {
    heading: "Un proyecto de",
    entries: [
      { name: "SNEO Mestizaje Projects", role: "Socio estratégico del proyecto «Del tesoro al territorio»" },
      { name: "Súbito Red Desarrollos", role: "Desarrollo y operación de la plataforma Destino Plus" },
      { name: "Inma Guiu", role: "Idea original" },
    ],
  },
  {
    heading: "Validación científica",
    entries: [
      { name: "Asociación Urbs Regia", role: "Asesoría científica y validación de los contenidos" },
      { name: "Pilar Tormo", role: "Presidenta de la Asociación Urbs Regia" },
      { name: "Juan Manuel Rojas Rodríguez-Malo", role: "Director del yacimiento de Guarrazar; validación de los contenidos y de las reconstrucciones 3D" },
    ],
  },
  {
    heading: "Colaboran",
    entries: [
      { name: "Amador Cuartero", role: "Reconstrucciones 3D de la basílica de Guarrazar" },
      { name: "Federico García Alva", role: "Fotografía [confirmar]" },
      { name: "arqueotravel", role: "[confirmar función]" },
    ],
  },
  {
    heading: "Desarrollo de la app",
    entries: [{ name: "Luis Fleitas", role: "Arquitectura y desarrollo de la aplicación [confirmar]" }],
  },
];

/**
 * Logos of the organisations of the project, shown on /creditos under the project credits, each as
 * its owner supplies it (unaltered).
 */
export const PARTNER_LOGOS: { src: string; width: number; height: number; alt: string; plate?: "dark" }[] = [
  // Urbs Regia's lettering is white: it needs the dark plate.
  { src: "/logos/urbs-regia.png", width: 1153, height: 1347, alt: "Logotipo de la Asociación Urbs Regia", plate: "dark" },
  { src: "/logos/yacimiento-guarrazar.png", width: 468, height: 150, alt: "Logotipo del yacimiento de Guarrazar, «Tierra de reyes»" },
];

/** The project credits visitors see: entries with a "[…]" placeholder wait, and an empty group goes. */
export function confirmedProjectCredits(): typeof PROJECT_CREDITS {
  return PROJECT_CREDITS.map((g) => ({ ...g, entries: g.entries.filter((e) => !PENDING_PART.test(e.name) && !PENDING_PART.test(e.role)) })).filter(
    (g) => g.entries.length > 0,
  );
}

/**
 * Grant publicity. Rule 5 of the Ministry's 2026 call for innovation in the cultural and creative
 * industries: every funded activity carries the exact text "Actividad subvencionada por el
 * Ministerio de Cultura" with the Ministry's current logo, as the Centro de Coordinación de
 * Industrias Culturales supplies it. Do not reword the text or redraw the logo.
 */
export const FUNDING = {
  /** Required wording: exactly this. */
  text: "Actividad subvencionada por el Ministerio de Cultura",
  project:
    "Proyecto «Del tesoro al territorio: plataforma inteligente de interpretación del legado visigodo en Toledo», de SNEO Mestizaje Projects. Ayudas a proyectos profesionales y empresariales para el fomento de la innovación en las industrias culturales y creativas, 2026.",
  /**
   * The official logo file in /public: the colour lock-up of the Ministerio de Cultura and
   * Industrias Culturales (CCIC), unaltered, transparent and with no margin of its own (the plate
   * around it gives the clear space), with the file's own size in pixels to keep its proportions.
   * If it were null, the grant mark (logo and sentence) would not be shown, in the footer or on
   * /creditos, so no placeholder reaches visitors.
   */
  logo: { src: "/logos/ministerio-de-cultura-ccic.png", width: 513, height: 134 } as { src: string; width: number; height: number } | null,
  logoAlt: "Logotipos del Ministerio de Cultura y de Industrias Culturales",
};

/**
 * The scientific validator, presented in the footer. Its own description; keep it approved by the
 * association. The footer shows it from the "legal" catalog (footer.validatorSummary/Role), in each
 * language: keep the Spanish there identical to these texts.
 */
export const VALIDATOR = {
  name: "Asociación Urbs Regia",
  url: "https://urbsregia.eu",
  summary:
    "Asociación cultural sin ánimo de lucro, con sede en Toledo, dedicada a la investigación, la puesta en valor y la difusión del patrimonio visigodo de Toledo y su territorio. Promueve el itinerario cultural «Orígenes de Europa» y edita la revista Urbs Regia.",
  role: "Es el asesor científico de esta ruta: valida los relatos, las afirmaciones y las reconstrucciones antes de publicarlos.",
};

/** What the app keeps in the browser. Keep this table in step with the storage keys in the code. */
export const DEVICE_STORAGE: { name: string; kind: string; what: string; lasts: string }[] = [
  {
    name: "ruta-visigoda:v2",
    kind: "Almacenamiento local",
    what: "Tu viaje, lugares guardados, conversaciones con el asistente, contexto de la visita y avance de los recorridos guiados.",
    lasts: "Hasta que lo borres",
  },
  {
    name: "ruta-visigoda:display",
    kind: "Almacenamiento local",
    what: "Ajustes de lectura: tamaño del texto y reducción de movimiento.",
    lasts: "Hasta que lo borres",
  },
  {
    name: "ruta-visigoda:signup-prompt",
    kind: "Almacenamiento local",
    what: "Que ya cerraste la invitación a crear una cuenta, para no repetirla.",
    lasts: "Hasta que lo borres",
  },
  {
    name: "ruta-visigoda:auth",
    kind: "Almacenamiento local",
    what: "Solo con cuenta: la sesión iniciada, para no pedirte la contraseña en cada visita.",
    lasts: "Hasta que cierres la sesión",
  },
  {
    name: "NEXT_LOCALE",
    kind: "Cookie de preferencia",
    what: "El idioma que eliges en el selector de idioma, para mostrarte la app en ese idioma. No sirve para seguirte ni se comparte.",
    lasts: "1 año",
  },
  {
    name: "Pregunta pendiente",
    kind: "Almacenamiento de sesión",
    what: "La pregunta que lanzas desde una ficha mientras se abre el chat.",
    lasts: "Se borra al leerla o al cerrar la pestaña",
  },
  {
    name: "rv-shell-…",
    kind: "Caché de la app",
    what: "Páginas y archivos ya vistos, para que la app abra rápido y funcione con mala cobertura.",
    lasts: "Se renueva con cada versión",
  },
  {
    name: "rv-packs-v1",
    kind: "Caché de la app",
    what: "Los recorridos que descargas para usar sin conexión (textos, audios, imágenes y modelos 3D).",
    lasts: "Hasta que borres la descarga",
  },
];
