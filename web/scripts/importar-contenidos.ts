/**
 * Importa los contenidos definitivos de la Ruta Visigoda (recorridos, paradas, relatos, locuciones,
 * fotos, ilustraciones, modelos 3D y panorámicas 360°) al formato del gestor de contenidos (docs/ADMIN.md).
 *
 * Uso (desde web/):
 *   npx tsx scripts/importar-contenidos.ts --origen <carpeta con data.json, img/, audio/, 3d/, panoramas/, video/, podcast/>
 *     [--config ../contenidos/config-importacion.json] [--salida ../contenidos/salida]
 *     [--copiar-medios]   copia fotos, audios, pódcast, modelos, panorámicas y vídeos a web/public
 *     (piezas de museo: contenidos/piezas.json, junto a la configuración; sus fotos en contenidos/piezas/)
 *     [--videos360 <carpeta>]  vídeos 360° ya preparados con scripts/preparar-360.ts (con su manifiesto.json)
 *     [--subir]           sube los registros al gestor «en revisión» (necesita variables de entorno)
 *     [--actualizar]      con --subir: también reemplaza registros que ya existen (vuelven a revisión)
 *     [--subir-medios]    con --subir: sube antes fotos, audios, modelos 3D, panorámicas, vídeos y vídeos 360° al almacén
 *                         del gestor, y los registros llevan esas direcciones en vez de /media y /images
 *     [--incluir-borradores]  incluye afirmaciones aún no validadas (solo para previsualizar; nunca con --subir)
 *     [--pendientes-de-validacion]  incluye las afirmaciones aún no validadas marcadas como «Pendiente de
 *                         validación»: la app las muestra con esa etiqueta. Sí admite --subir.
 *
 * Nunca publica nada: los registros entran «en revisión» y solo un validador los publica en /admin.
 * Comprueba todo con las mismas reglas que el gestor (schema.ts y validate.ts) antes de escribir.
 *
 * Entradas opcionales del equipo de contenidos (en la carpeta de la configuración):
 *   creditos-imagenes.csv  autor y licencia de cada imagen (y URL de origen si la tiene); sin ellos, la imagen no se publica.
 *   afirmaciones.json      afirmaciones validadas por parada; sin ellas, los relatos no entran como
 *                          historias (el gestor exige que cada historia cite al menos una).
 *   ruta.json              textos de recorridos y paradas (la fuente de la web app); con --origen solo
 *                          se toman los medios del prototipo. Una parada con «audioPendiente» deja fuera
 *                          su locución antigua hasta que se regrabe.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { parseCatalog } from "@/domain/editorial/schema";
import { validateCatalog } from "@/domain/editorial/validate";
import { recordsFromCatalog } from "@/domain/editorial/records";
import { aplicarTraducciones } from "./traducciones-lib";
import { bundledMediaPaths, mediaTarget, publicMediaUrl, replaceMediaPaths, type MediaBucket } from "@/lib/media-store";
import type {
  Catalog,
  EvidenceLevel,
  PlaceImage,
  PlaceTone,
  Route,
  Showcase,
  Site,
  SiteKind,
  Piece,
  Stop,
  StopAudio,
  StopModel,
  StopPanorama,
  StopPodcast,
  StopVideo,
  StopVideo360,
  ModelCertainty,
  Story,
  TransportMode,
  ValidatedClaim,
} from "@/domain/types";

/* ---------- Tipos de la fuente (data.json del prototipo) ---------- */

interface Modelo3dFuente {
  file: string;
  name: string;
  status: string;
  cls?: string;
  text?: string;
  src?: string;
}
interface ParadaFuente {
  /** Posición en el mapa ilustrado de su recorrido, en % [x, y]. */
  px?: [number, number];
  id: string;
  route: string;
  k?: string | number;
  n?: string | number;
  name: string;
  sub?: string;
  zone?: string;
  title?: string;
  text?: string;
  guion?: string;
  audio?: string;
  audiolabel?: string;
  /** Crédito que se muestra bajo la locución de la parada (p. ej., quién propuso el recorrido). */
  audiocredit?: string;
  photos?: string[] | string;
  hero?: string;
  lat?: string | number;
  lon?: string | number;
  approx?: boolean;
  coordnote?: string;
  info?: string;
  /** El relato cambió y la locución está por regrabar. */
  audioPendiente?: boolean;
  models3d?: Modelo3dFuente[];
  /** Panorámicas 360° (imagen fija), con su archivo en `panoramas/` de --origen. */
  panoramas360?: { file: string; name: string; status?: string; text: string; src?: string; credit?: string; startYaw?: number; centreBearing?: number }[];
  /** Pódcast de la parada: `file` (y `image`) están en `podcast/` de --origen; `transcript`, el texto completo. */
  podcasts?: { file: string; name: string; text?: string; transcript: string; credit?: string; image?: string; imageAlt?: string }[];
  /**
   * Vídeos corrientes (entrevistas, piezas explicadas): `file` está en `video/` de --origen, o `url`
   * es su dirección https:// en un servidor de vídeo. `duration`, en segundos.
   */
  videos?: { file?: string; url?: string; poster?: string; name: string; text: string; duration: number; captions?: string; transcript?: string; credit?: string }[];
  fig3d?: { img: string; cap?: string; src?: string };
}
interface RecorridoFuente {
  id: string;
  name: string;
  sub?: string;
  place?: string;
  illus?: { img: string; w: number; h: number; cap?: string };
}
interface FichaImagen {
  title?: string;
  ref?: string;
  table?: [string, string][];
  body?: [string, string][];
}
interface Fuente {
  stops: ParadaFuente[];
  routes: RecorridoFuente[];
  fichas: Record<string, FichaImagen>;
}

/* ---------- Configuración ---------- */

/** «visita»: las paradas de un solo lugar. «ruta»: una ruta entre lugares. */
interface ConfigRecorrido {
  tipo: "visita" | "ruta";
  /** visita: clave del lugar en «lugares». */
  lugar?: string;
  /** visita: paradas en un interior (se eligen a mano). */
  interior?: boolean;
  /** ruta: */
  id?: string;
  nombre?: string;
  tema?: string;
  resumen?: string;
  transporte?: TransportMode;
  limitaciones?: string[];
  /** ruta: crédito y texto alternativo del mapa ilustrado (si el recorrido tiene uno). */
  mapaIlustrado?: { credito: string; alt: string };
  /** ruta: valores por defecto de los lugares que crea cada parada. */
  tipo_lugar?: SiteKind;
  visigodo?: boolean;
  tono?: PlaceTone;
  temas?: string[];
}
interface ConfigLugar {
  nombre: string;
  localidad: string;
  tipo: SiteKind;
  visigodo: boolean;
  tono: PlaceTone;
  temas: string[];
  lema: string;
  resumen: string;
  categoria: string;
  direccion?: string;
  info?: string;
  coordenadas?: Site["coordinates"];
  /** Otros nombres con los que preguntan los visitantes (minúsculas, sin tildes). */
  alias?: string[];
}
interface ConfigParada {
  visigodo?: boolean;
  tipo?: SiteKind;
  tono?: PlaceTone;
  localidad?: string;
  nombre?: string;
  categoria?: string;
  /** Clave de un lugar ya creado (de «lugares» o de otra parada) al que pertenece esta parada. */
  lugar?: string;
  /** Radio de la geocerca, en metros. */
  radio?: number;
  /** Otros nombres del lugar que crea esta parada (minúsculas, sin tildes). */
  alias?: string[];
  revisar?: string;
}
/** Un vídeo 360° de una parada (docs/VIDEO360.md). */
interface ConfigVideo360 {
  original: string;
  /** Nombre base de los archivos preparados: <archivo>-4k.mp4, <archivo>-movil.mp4, <archivo>.jpg. */
  archivo: string;
  nombre: string;
  /** Qué se ve, en palabras. Sin ella, el vídeo no se importa. */
  descripcion?: string;
  credito?: string;
  /** Dirección inicial de la vista, en grados desde el centro del vídeo. */
  orientacion?: number;
  revisar?: string;
}
interface Config {
  lugares: Record<string, ConfigLugar>;
  videos360?: {
    base: string;
    credito?: string;
    paradas: Record<string, ConfigVideo360[]>;
    sinParada?: { original: string; archivo: string; nota: string }[];
  };
  recorridos: Record<string, ConfigRecorrido>;
  paradas: Record<string, ConfigParada>;
  portada: {
    localidades: string[];
    zona: string;
    temas: string[];
    lugarPortada: string;
    tituloPortada: string;
    introPortada: string;
    /** «Antes de empezar»: contexto histórico (un párrafo por entrada), contenidos de la ruta y cómo leerla. */
    introduccion?: { titulo: string; tituloContexto: string; contexto: string[]; tituloContenidos: string; contenidos: string[]; comoLeerlo: string };
    comoLlegar: Record<string, string>;
    ayudaZonas: Record<string, string>;
    ayudaTransporte: { walk: string; car: string };
  };
}

/** Afirmación validada, tal como la entrega el equipo de contenidos (afirmaciones.json). */
interface AfirmacionEntrada {
  id: string;
  /** borrador · validada · pendiente-fuente. Solo las validadas llegan al gestor. */
  estado?: string;
  parada: string;
  texto: string;
  nivel: EvidenceLevel;
  atribucion?: string;
  fuente: { titulo: string; pagina?: string; url?: string };
  palabrasClave: string[];
}

interface Credito {
  archivo: string;
  paradas: string;
  alt: string;
  pie: string;
  autor: string;
  licencia: string;
  url_fuente: string;
}

/* ---------- Utilidades ---------- */

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string, fallback?: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};

const webDir = path.resolve(__dirname, "..");
const origen = option("origen");
if (!origen) {
  console.error("Falta --origen <carpeta con data.json>");
  process.exit(1);
}
const configPath = path.resolve(option("config", path.join(webDir, "../contenidos/config-importacion.json"))!);
const configDir = path.dirname(configPath);
const salida = path.resolve(option("salida", path.join(configDir, "salida"))!);

/** Identificador válido para el gestor: minúsculas sin tildes, números y guiones. */
function idFrom(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/, "");
}

/** Corta un texto en el último final de frase que quepa en `max` caracteres. */
function cutAtSentence(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const end = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("? "), slice.lastIndexOf("! "));
  return end > max / 3 ? slice.slice(0, end + 1) : `${slice.slice(0, max - 1).trimEnd()}…`;
}

function paragraphs(text: string): string[] {
  return text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Reparte los párrafos en bloques de como máximo `max` caracteres, sin partir párrafos si se puede. */
function chunkParagraphs(paras: string[], max: number): string[] {
  const chunks: string[] = [];
  let current = "";
  for (const p of paras) {
    const piece = p.length > max ? cutAtSentence(p, max) : p;
    if (current && current.length + 2 + piece.length > max) {
      chunks.push(current);
      current = piece;
    } else current = current ? `${current}\n\n${piece}` : piece;
  }
  if (current) chunks.push(current);
  return chunks;
}

function probe(file: string): { duration?: number; width?: number; height?: number } {
  try {
    const out = execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration:stream=width,height", "-of", "json", file],
      { encoding: "utf8" },
    );
    const json = JSON.parse(out) as { format?: { duration?: string }; streams?: { width?: number; height?: number }[] };
    const stream = json.streams?.find((s) => s.width);
    return { duration: json.format?.duration ? Number(json.format.duration) : undefined, width: stream?.width, height: stream?.height };
  } catch {
    return {};
  }
}

function readCsv(file: string): Record<string, string>[] {
  const text = fs.readFileSync(file, "utf8").replace(/^﻿/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  const [header, ...body] = rows.filter((r) => r.some((f) => f.trim()));
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}

const csvField = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

/* ---------- Lectura ---------- */

/* Textos de la ruta: contenidos/ruta.json, que es la fuente de la web app (los textos se corrigen ahí).
 * El prototipo solo aporta los medios (img/, audio/, 3d/, panoramas/) en --origen. Sin ruta.json se lee el
 * data.json del prototipo, como antes. */
const rutaPath = path.join(configDir, "ruta.json");
const fuentePath = fs.existsSync(rutaPath) ? rutaPath : path.join(origen, "data.json");
const fuente = JSON.parse(fs.readFileSync(fuentePath, "utf8")) as Fuente;
const config = JSON.parse(fs.readFileSync(configPath, "utf8")) as Config;

/* Paradas con «audioPendiente»: su relato cambió y la locución antigua ya no coincide; no se importa
 * hasta que se regrabe (se pone el archivo nuevo en audio/ y se quita la marca). */
const audiosPorRegrabar: string[] = [];
for (const parada of fuente.stops) {
  if (parada.audioPendiente && parada.audio) {
    audiosPorRegrabar.push(`${parada.id} (${parada.audio})`);
    parada.audio = undefined;
  }
}

const creditosPath = path.join(configDir, "creditos-imagenes.csv");
const creditos = new Map<string, Credito>();
if (fs.existsSync(creditosPath)) {
  for (const row of readCsv(creditosPath)) creditos.set(row.archivo, row as unknown as Credito);
}

const afirmacionesPath = path.join(configDir, "afirmaciones.json");
const todasLasAfirmaciones: AfirmacionEntrada[] = fs.existsSync(afirmacionesPath)
  ? (JSON.parse(fs.readFileSync(afirmacionesPath, "utf8")) as AfirmacionEntrada[])
  : [];
if (flag("incluir-borradores") && flag("subir")) {
  console.error("--incluir-borradores es solo para previsualizar: no se puede combinar con --subir.");
  process.exit(1);
}
if (flag("subir-medios") && !flag("subir")) {
  console.error("--subir-medios va con --subir: los medios se suben junto con los registros que los enlazan.");
  process.exit(1);
}
// Solo las afirmaciones validadas por Rojas / Urbs Regia entran en el gestor.
// Con --pendientes-de-validacion entran también las demás, marcadas para que la app las rotule.
const conPendientes = flag("pendientes-de-validacion");
const sinValidar = (a: { estado?: string }) => a.estado !== "validada";
const afirmaciones = flag("incluir-borradores") || conPendientes ? todasLasAfirmaciones : todasLasAfirmaciones.filter((a) => a.estado === "validada");
const afirmacionesSinValidar = todasLasAfirmaciones.length - afirmaciones.length;

/* ---------- Piezas de museo (contenidos/piezas.json) ---------- */

interface PiezasEntrada {
  museos: Record<string, ConfigLugar & { coordenadas: Site["coordinates"]; revisar?: string }>;
  piezas: {
    id: string;
    nombre: string;
    museo: string;
    sala?: string;
    origen?: { lugar: string; parada?: string };
    procedencia: string;
    material: string;
    fecha: string;
    inventario?: string;
    titular?: string;
    descripcion: string;
    cartela?: string;
    revisar?: string;
    imagenes: { archivo: string; alt: string; credito: string; permiso: "concedido" | "pendiente" }[];
    afirmaciones: { id: string; texto: string; nivel: EvidenceLevel; atribucion?: string; claves: string[]; estado?: string; fuente?: { titulo: string; pagina?: string; url?: string } }[];
  }[];
  /** Fuente de las afirmaciones: la suya («fuente» de la afirmación), la de su museo en «fuentes» o, si no hay, la general. */
  fuente: { titulo: string; pagina?: string; url?: string };
  fuentes?: Record<string, { titulo: string; pagina?: string; url?: string }>;
}
const piezasPath = path.join(configDir, "piezas.json");
const piezasEntrada: PiezasEntrada | null = fs.existsSync(piezasPath) ? JSON.parse(fs.readFileSync(piezasPath, "utf8")) : null;

/* ---------- Informe ---------- */

const avisos = {
  coordenadas: [] as string[],
  revisar: [] as string[],
  historiasPartidas: [] as string[],
  historiasSinAfirmaciones: [] as string[],
  imagenesSinCredito: new Set<string>(),
  mediosQueFaltan: [] as string[],
  videos360: [] as string[],
  videos: [] as string[],
  podcasts: [] as string[],
  piezas: [] as string[],
  otros: [] as string[],
};

/* ---------- Vídeos 360° ---------- */

const videosDir = option("videos360");
const manifiesto360: Record<string, { durationSeconds: number; aviso?: string }> =
  videosDir && fs.existsSync(path.join(videosDir, "manifiesto.json")) ? JSON.parse(fs.readFileSync(path.join(videosDir, "manifiesto.json"), "utf8")) : {};
if (videosDir && !Object.keys(manifiesto360).length) avisos.videos360.push(`No hay manifiesto.json en ${videosDir}: prepara los vídeos con scripts/preparar-360.ts.`);
const videosUsados = new Set<string>();
/** Créditos con huecos («[autoría]») no se publican. */
const sinHuecos = (t?: string) => (t && !/\[[^\]]+\]/.test(t) ? t.trim() : undefined);

function videos360Of(paradaId: string, stopName: string): StopVideo360[] {
  const cfg = config.videos360;
  return (cfg?.paradas[paradaId] ?? []).flatMap((v) => {
    const where = `${paradaId} (${stopName}) · ${v.original}`;
    if (v.revisar) avisos.revisar.push(`${where}: ${v.revisar}`);
    const info = manifiesto360[v.archivo];
    if (!info) {
      avisos.videos360.push(`${where}: sin preparar (no está en el manifiesto).`);
      return [];
    }
    if (info.aviso) avisos.videos360.push(`${where}: ${info.aviso}`);
    const description = v.descripcion?.trim() ?? "";
    if (description.length < 40) {
      avisos.videos360.push(`${where}: falta la descripción de lo que se ve; no se importa.`);
      return [];
    }
    const credit = sinHuecos(v.credito) ?? sinHuecos(cfg?.credito);
    if (!credit) avisos.videos360.push(`${where}: falta la autoría de la grabación.`);
    videosUsados.add(v.archivo);
    return [
      {
        src: `${cfg!.base}${v.archivo}-4k.mp4`,
        srcMobile: `${cfg!.base}${v.archivo}-movil.mp4`,
        poster: `${cfg!.base}${v.archivo}.jpg`,
        name: v.nombre.slice(0, 120),
        description: description.slice(0, 1200),
        durationSeconds: info.durationSeconds,
        ...(v.orientacion ? { startYaw: v.orientacion } : {}),
        ...(credit ? { credit: credit.slice(0, 200) } : {}),
      },
    ];
  });
}
for (const v of config.videos360?.sinParada ?? []) avisos.videos360.push(`${v.original}: ${v.nota}`);

/* ---------- Conversión ---------- */
/*
 * Estructura que se genera:
 *  - Un recorrido de tipo «visita» (Guarrazar, Vega Baja, Concilios) es UN lugar con varias paradas.
 *  - Un recorrido de tipo «ruta» (urbana, Ruta 1) es una ruta entre lugares: cada parada es un lugar
 *    con una sola parada, salvo que la configuración la asigne a un lugar existente («lugar»).
 *  - Cada parada lleva su locución (con transcripción) y su galería; cada relato, su historia.
 */

const paradaKey = (p: ParadaFuente) => idFrom(p.id);
const stopIdOf = (p: ParadaFuente) => `stop-${paradaKey(p)}`;
const photosOf = (p: ParadaFuente): string[] =>
  Array.isArray(p.photos) ? p.photos : typeof p.photos === "string" && p.photos.trim().startsWith("[") ? (JSON.parse(p.photos) as string[]) : [];

/** Coordenadas propias de la parada, o null si no tiene. */
function ownCoordinates(p: ParadaFuente): Site["coordinates"] | null {
  const lat = Number(p.lat);
  const lng = Number(p.lon);
  if (p.lat === undefined || p.lat === "" || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  const note = p.coordnote ?? "";
  const field = /toma de campo/i.test(note) && !/provisional|pendiente|aproximad/i.test(note);
  return { lat, lng, approximate: Boolean(p.approx) || !field };
}

function centroid(list: Site["coordinates"][]): Site["coordinates"] {
  return {
    lat: Number((list.reduce((s, c) => s + c.lat, 0) / list.length).toFixed(6)),
    lng: Number((list.reduce((s, c) => s + c.lng, 0) / list.length).toFixed(6)),
    approximate: true,
  };
}

function imageFor(file: string, stopName: string): PlaceImage | undefined {
  const credit = creditos.get(file);
  const full = path.join(origen!, "img", `${file}.jpg`);
  if (!fs.existsSync(full)) {
    avisos.mediosQueFaltan.push(`img/${file}.jpg`);
    return undefined;
  }
  // Una imagen propia o cedida al proyecto no tiene página de origen: bastan autor y licencia.
  // Si se indica una dirección, tiene que ser https://.
  const fuente = (credit?.url_fuente ?? "").trim();
  if (!credit?.autor || !credit.licencia || (fuente !== "" && !/^https:\/\/[^\s"'<>]+$/.test(fuente))) {
    avisos.imagenesSinCredito.add(file);
    return undefined;
  }
  const { width, height } = probe(full);
  if (!width || !height) {
    avisos.otros.push(`No se pudo leer el tamaño de img/${file}.jpg.`);
    return undefined;
  }
  return {
    src: `/images/ruta/${file}.jpg`,
    width,
    height,
    alt: (credit.alt || stopName).slice(0, 300),
    author: credit.autor.slice(0, 200),
    license: credit.licencia.slice(0, 80),
    ...(fuente ? { sourceUrl: fuente.slice(0, 500) } : {}),
    ...(credit.pie ? { caption: credit.pie.slice(0, 600) } : {}),
  };
}

const sites: Site[] = [];
const stops: Stop[] = [];
const stories: Story[] = [];
const claims: ValidatedClaim[] = [];
const routes: Route[] = [];
const extensiones: Record<string, unknown>[] = [];
const imagenesUsadas = new Map<string, Set<string>>();
const modelosUsados = new Set<string>();
const panoramasUsadas = new Set<string>();
const videosDeParadaUsados = new Set<string>();
const podcastsUsados = new Set<string>();
/** El sello de certeza que corresponde al estado escrito en la fuente. */
function certaintyOf(status: string, cls?: string): ModelCertainty {
  if (/interpretaci/i.test(status) || cls === "int") return "interpretive";
  if (/excavad/i.test(status)) return "excavated";
  if (/restitu/i.test(status)) return "restored";
  if (/huella|geof/i.test(status) || cls === "geo") return "geophysical";
  return "hypothesis";
}
/** Lugar de cada clave: la de un lugar de la configuración o la de la parada que lo creó. */
const siteByKey = new Map<string, Site>();

const recorridos = fuente.routes.filter((r) => config.recorridos[r.id]);
for (const r of fuente.routes) if (!config.recorridos[r.id]) avisos.otros.push(`El recorrido «${r.id}» no está en la configuración: no se importa.`);

const paradasDe = (routeId: string) =>
  fuente.stops.filter((p) => p.route === routeId).sort((a, b) => Number(a.k ?? a.n ?? 0) - Number(b.k ?? b.n ?? 0));

const note = (info?: string) =>
  [info ? cutAtSentence(info, 300) : "", "Horario y condiciones de visita pendientes de verificar."].filter(Boolean).join(" ").slice(0, 400);

function newSite(key: string, fields: Omit<Site, "id" | "slug" | "claimIds" | "storyIds" | "hours" | "access" | "demo"> & { info?: string }): Site {
  const { info, ...rest } = fields;
  const site: Site = {
    ...rest,
    id: `site-${key}`,
    slug: idFrom(fields.name),
    hours: { status: "unknown", note: note(info) },
    access: { status: "unknown" },
    claimIds: [],
    storyIds: [],
    demo: false,
  };
  if (sites.some((s) => s.slug === site.slug)) site.slug = `${site.slug}-${idFrom(fields.locality)}`;
  sites.push(site);
  siteByKey.set(key, site);
  return site;
}

// 1. Lugares de los recorridos de tipo «visita».
for (const recorrido of recorridos) {
  const cfg = config.recorridos[recorrido.id];
  if (cfg.tipo !== "visita") continue;
  const lugar = config.lugares[cfg.lugar!];
  if (!lugar) throw new Error(`El recorrido ${recorrido.id} apunta a un lugar que no está en «lugares» (${cfg.lugar}).`);
  const located = paradasDe(recorrido.id).map(ownCoordinates).filter((c): c is Site["coordinates"] => c !== null);
  const coordinates = lugar.coordenadas ?? (located.length ? centroid(located) : null);
  if (!coordinates) throw new Error(`El lugar ${cfg.lugar} no tiene coordenadas.`);
  if (!lugar.coordenadas) avisos.coordenadas.push(`${lugar.nombre}: coordenada del lugar calculada como centro de sus paradas; conviene fijar la de la entrada.`);
  newSite(cfg.lugar!, {
    name: lugar.nombre,
    locality: lugar.localidad,
    kind: lugar.tipo,
    visigothic: lugar.visigodo,
    tagline: lugar.lema,
    summary: lugar.resumen,
    coordinates,
    visitMinutes: 5,
    themes: lugar.temas,
    imageTone: lugar.tono,
    category: lugar.categoria,
    ...(lugar.direccion ? { address: lugar.direccion } : {}),
    ...(lugar.alias?.length ? { aliases: lugar.alias } : {}),
    info: lugar.info,
  });
}

// 1b. Museos donde están las piezas (piezas.json).
for (const [key, museo] of Object.entries(piezasEntrada?.museos ?? {})) {
  newSite(key, {
    name: museo.nombre,
    locality: museo.localidad,
    kind: museo.tipo,
    visigothic: museo.visigodo,
    tagline: museo.lema,
    summary: museo.resumen,
    coordinates: museo.coordenadas,
    visitMinutes: 60,
    themes: museo.temas,
    imageTone: museo.tono,
    category: museo.categoria,
    ...(museo.direccion ? { address: museo.direccion } : {}),
    ...(museo.alias?.length ? { aliases: museo.alias } : {}),
    info: museo.info,
  });
  if (museo.revisar) avisos.revisar.push(`${museo.nombre}: ${museo.revisar}`);
}

// 2. Paradas de todos los recorridos.
for (const recorrido of recorridos) {
  const cfg = config.recorridos[recorrido.id];
  const paradas = paradasDe(recorrido.id);
  const tourStopIds: string[] = [];
  const routeSiteIds: string[] = [];

  paradas.forEach((p, index) => {
    const over = config.paradas[p.id] ?? {};
    if (over.revisar) avisos.revisar.push(`${p.id} (${p.name}): ${over.revisar}`);
    const name = (over.nombre ?? p.name).slice(0, 120);
    const relato = paragraphs(p.text ?? "");
    const own = ownCoordinates(p);

    // Lugar de la parada.
    const siteKey = cfg.tipo === "visita" ? cfg.lugar! : (over.lugar ?? paradaKey(p));
    let site = siteByKey.get(siteKey);
    if (!site) {
      if (over.lugar) throw new Error(`La parada ${p.id} apunta a un lugar que aún no existe («${over.lugar}»): revisa el orden de los recorridos.`);
      let coordinates = own;
      if (!coordinates) {
        const located = paradas.map(ownCoordinates).filter((c): c is Site["coordinates"] => c !== null);
        coordinates = centroid(located);
        avisos.coordenadas.push(`${p.id} (${name}): sin coordenada; se usa provisionalmente el centro de su recorrido.`);
      }
      site = newSite(siteKey, {
        name,
        locality: over.localidad ?? p.zone ?? "",
        kind: over.tipo ?? cfg.tipo_lugar ?? "monument",
        visigothic: over.visigodo ?? cfg.visigodo ?? true,
        tagline: (p.sub || p.title || name).slice(0, 200),
        summary: relato.length ? cutAtSentence(relato[0], 1200) : (p.sub || name),
        coordinates,
        visitMinutes: 5,
        themes: cfg.temas ?? [],
        imageTone: over.tono ?? cfg.tono ?? "stone",
        category: (over.categoria ?? `${cfg.nombre} · parada ${index + 1}`).slice(0, 80),
        ...(over.alias?.length ? { aliases: over.alias } : {}),
        info: p.info,
      });
    }
    if (!routeSiteIds.includes(site.id)) routeSiteIds.push(site.id);
    if (cfg.tipo === "visita" && !own && !cfg.interior) {
      avisos.coordenadas.push(`${p.id} (${name}): sin coordenada propia; la llegada no se detectará sola hasta tomarla en campo.`);
    }

    // Audio.
    let audio: StopAudio | undefined;
    if (p.audio) {
      const file = path.join(origen!, "audio", p.audio);
      const seconds = fs.existsSync(file) ? probe(file).duration : undefined;
      if (!fs.existsSync(file)) avisos.mediosQueFaltan.push(`audio/${p.audio}`);
      const transcript = (p.guion || p.text || "").trim();
      if (seconds && transcript) {
        audio = {
          src: `/media/audio/${p.audio}`,
          durationSeconds: Math.max(1, Math.round(seconds)),
          // Sin guion aparte, el audio es el relato leído (decisión del 04/11/2026).
          label: p.guion ? (p.audiolabel ?? "Locución") : "Relato en audio",
          transcript,
          ...(p.audiocredit ? { credit: p.audiocredit.slice(0, 200) } : {}),
        };
      }
    }
    site.visitMinutes = Math.min(600, site.visitMinutes + Math.round((audio?.durationSeconds ?? 0) / 60) + (cfg.tipo === "visita" ? 3 : 0));

    // Galería: solo imágenes con créditos completos.
    const photos = photosOf(p);
    const heroFile = p.hero && fs.existsSync(path.join(origen!, "img", `${p.hero}.jpg`)) ? p.hero : photos[0];
    const files = [...new Set([heroFile, ...photos].filter(Boolean) as string[])];
    for (const f of files) imagenesUsadas.set(f, (imagenesUsadas.get(f) ?? new Set()).add(p.id));
    const gallery = files.map((f) => imageFor(f, name)).filter((i): i is PlaceImage => i !== undefined);
    if (!site.image && gallery[0]) site.image = gallery[0];

    // Modelos 3D, con el sello de certeza del prototipo.
    const models: StopModel[] = (p.models3d ?? []).flatMap((m) => {
      const base = m.file.replace(/\.(glb|json)$/, "");
      const file = fs.existsSync(path.join(origen!, "3d", `${base}.glb`)) ? `${base}.glb` : `${base}.json`;
      if (!fs.existsSync(path.join(origen!, "3d", file))) {
        avisos.mediosQueFaltan.push(`3d/${file}`);
        return [];
      }
      modelosUsados.add(file);
      const certainty = certaintyOf(m.status, m.cls);
      return [{ src: `/media/3d/${file}`, name: m.name.slice(0, 120), certainty, description: (m.text ?? m.name).slice(0, 1200), ...(m.src ? { source: m.src.slice(0, 300) } : {}) }];
    });
    if (models.length) avisos.revisar.push(`${p.id} (${name}): ${models.length} modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).`);

    // Panorámicas 360°: con sello de certeza si son una reconstrucción (`status`). Su prefijo no es
    // /media/360/, que es de los vídeos 360°: una imagen ahí no tendría almacén (lib/media-store.ts).
    const panoramas: StopPanorama[] = (p.panoramas360 ?? []).flatMap((m) => {
      if (!fs.existsSync(path.join(origen!, "panoramas", m.file))) {
        avisos.mediosQueFaltan.push(`panoramas/${m.file}`);
        return [];
      }
      panoramasUsadas.add(m.file);
      return [
        {
          src: `/media/panoramas/${m.file}`,
          name: m.name.slice(0, 120),
          description: m.text.slice(0, 1200),
          ...(m.status ? { certainty: certaintyOf(m.status) } : {}),
          ...(m.src ? { source: m.src.slice(0, 300) } : {}),
          ...(m.startYaw ? { startYaw: m.startYaw } : {}),
          ...(m.centreBearing !== undefined ? { centreBearing: m.centreBearing } : {}),
          ...(m.credit ? { credit: m.credit.slice(0, 200) } : {}),
        },
      ];
    });
    if (panoramas.some((x) => x.certainty)) avisos.revisar.push(`${p.id} (${name}): ${panoramas.length} panorámica(s) 360° de reconstrucción pendientes de validar por Rojas.`);

    const videos360 = videos360Of(p.id, name);

    // Pódcast: archivos de `podcast/` de --origen, cada uno con su transcripción completa.
    const podcasts: StopPodcast[] = (p.podcasts ?? []).flatMap((m) => {
      const where = `${p.id} (${name}) · pódcast «${m.name}»`;
      const file = path.join(origen!, "podcast", m.file);
      if (!fs.existsSync(file)) {
        avisos.mediosQueFaltan.push(`podcast/${m.file}`);
        return [];
      }
      if ((m.transcript ?? "").trim().length < 40) {
        avisos.podcasts.push(`${where}: falta la transcripción completa; no se importa.`);
        return [];
      }
      const seconds = probe(file).duration;
      if (!seconds) {
        avisos.podcasts.push(`${where}: no se pudo medir la duración del audio; no se importa.`);
        return [];
      }
      if (!m.credit) avisos.podcasts.push(`${where}: falta el crédito.`);
      podcastsUsados.add(m.file);
      // Foto de quien habla: un archivo de `podcast/` de --origen, con su texto alternativo.
      let image: StopPodcast["image"];
      if (m.image) {
        if (!fs.existsSync(path.join(origen!, "podcast", m.image))) avisos.mediosQueFaltan.push(`podcast/${m.image}`);
        else if (!m.imageAlt?.trim()) avisos.podcasts.push(`${where}: la foto no tiene texto alternativo (imageAlt); no se importa la foto.`);
        else {
          podcastsUsados.add(m.image);
          image = { src: `/media/podcast/${m.image}`, alt: m.imageAlt.trim().slice(0, 300) };
        }
      }
      return [
        {
          src: `/media/podcast/${m.file}`,
          name: m.name.slice(0, 120),
          ...(m.text ? { description: m.text.slice(0, 600) } : {}),
          durationSeconds: Math.max(1, Math.round(seconds)),
          transcript: m.transcript.trim().slice(0, 20000),
          ...(m.credit ? { credit: m.credit.slice(0, 200) } : {}),
          ...(image ? { image } : {}),
        },
      ];
    });

    // Vídeos corrientes: un archivo de `video/` de --origen (con su portada y sus subtítulos) o una dirección https://.
    const videos: StopVideo[] = (p.videos ?? []).flatMap((v) => {
      const where = `${p.id} (${name}) · vídeo «${v.name}»`;
      const local = (f: string) => {
        if (!fs.existsSync(path.join(origen!, "video", f))) {
          avisos.mediosQueFaltan.push(`video/${f}`);
          return undefined;
        }
        videosDeParadaUsados.add(f);
        return `/media/video/${f}`;
      };
      const src = v.url?.startsWith("https://") ? v.url : v.file ? local(v.file) : undefined;
      if (!src) {
        if (!v.file && !v.url) avisos.videos.push(`${where}: falta el archivo (file) o la dirección (url); no se importa.`);
        return [];
      }
      if (v.text.trim().length < 40) {
        avisos.videos.push(`${where}: falta la descripción de lo que se ve y de quién habla; no se importa.`);
        return [];
      }
      if (!Number.isInteger(v.duration) || v.duration < 1) {
        avisos.videos.push(`${where}: falta la duración en segundos (duration); no se importa.`);
        return [];
      }
      const poster = v.poster ? (v.poster.startsWith("https://") ? v.poster : local(v.poster)) : undefined;
      const captions = v.captions ? (v.captions.startsWith("https://") ? v.captions : local(v.captions)) : undefined;
      if (!v.credit) avisos.videos.push(`${where}: falta la autoría de la grabación.`);
      if (!captions && !v.transcript) avisos.videos.push(`${where}: sin subtítulos ni transcripción.`);
      return [
        {
          src,
          ...(poster ? { poster } : {}),
          name: v.name.slice(0, 120),
          description: v.text.slice(0, 1200),
          durationSeconds: v.duration,
          ...(captions ? { captions } : {}),
          ...(v.transcript ? { transcript: v.transcript.slice(0, 20000) } : {}),
          ...(v.credit ? { credit: v.credit.slice(0, 200) } : {}),
        },
      ];
    });

    const stop: Stop = {
      id: stopIdOf(p),
      siteId: site.id,
      order: cfg.tipo === "visita" ? index + 1 : stops.filter((s) => s.siteId === site!.id).length + 1,
      name,
      ...(p.title && p.title !== name ? { tagline: p.title.slice(0, 200) } : p.sub ? { tagline: p.sub.slice(0, 200) } : {}),
      ...(own && !cfg.interior ? { coordinates: own } : {}),
      ...(over.radio ? { radiusMeters: over.radio } : {}),
      ...(cfg.interior ? { indoor: true } : {}),
      // Asignada a un lugar de otro recorrido: se cuenta en la ruta, no en la visita de ese lugar.
      ...(over.lugar ? { routeOnly: true } : {}),
      ...(audio ? { audio } : {}),
      ...(podcasts.length ? { podcasts } : {}),
      gallery,
      ...(models.length ? { models } : {}),
      ...(videos.length ? { videos } : {}),
      ...(videos360.length ? { videos360 } : {}),
      ...(panoramas.length ? { panoramas } : {}),
      storyIds: [],
    };
    stops.push(stop);
    tourStopIds.push(stop.id);

    // Relato → historias de la parada, solo con afirmaciones validadas.
    const ownClaims = afirmaciones.filter((a) => a.parada === p.id);
    for (const a of ownClaims) {
      claims.push({
        id: a.id,
        siteId: site.id,
        text: a.texto,
        evidence: a.nivel,
        ...(a.atribucion ? { attribution: a.atribucion } : {}),
        source: { title: a.fuente.titulo, ...(a.fuente.pagina ? { page: a.fuente.pagina } : {}), ...(a.fuente.url ? { url: a.fuente.url } : {}) },
        status: "published",
        version: 1,
        keywords: a.palabrasClave,
        ...(conPendientes && sinValidar(a) ? { validation: "pending" as const } : {}),
      });
    }
    const partes = chunkParagraphs(relato, 1500);
    if (partes.length > 1) avisos.historiasPartidas.push(`${p.id} (${name}): el relato pasa de 1.500 caracteres y se divide en ${partes.length} historias.`);
    if (ownClaims.length === 0 && relato.length) {
      avisos.historiasSinAfirmaciones.push(p.id);
    } else if (ownClaims.length) {
      if (ownClaims.length > 10) avisos.otros.push(`${p.id}: tiene ${ownClaims.length} afirmaciones; cada historia cita solo las 10 primeras.`);
      partes.forEach((body, i) => {
        stories.push({
          id: `story-${paradaKey(p)}${partes.length > 1 ? `-${i + 1}` : ""}`,
          siteId: site!.id,
          stopId: stop.id,
          title: `${p.title || name}${partes.length > 1 ? ` (${i + 1}/${partes.length})` : ""}`.slice(0, 120),
          body,
          claimIds: ownClaims.slice(0, 10).map((a) => a.id),
          audience: "general",
          minutes: Math.min(30, Math.max(1, Math.round(body.split(/\s+/).length / 180))),
        });
      });
    }

    // Lo que el modelo aún no admite (3D, figuras) y la galería completa, con o sin créditos.
    extensiones.push({
      stopId: stop.id,
      siteId: site.id,
      paradaOrigen: p.id,
      galeriaCompleta: files.map((f) => {
        const c = creditos.get(f);
        return { archivo: f, src: `/images/ruta/${f}.jpg`, alt: c?.alt || fuente.fichas[f]?.title || name, conCreditos: gallery.some((g) => g.src.endsWith(`/${f}.jpg`)) };
      }),
      figura: p.fig3d ?? null,
      notaCoordenadas: p.coordnote ?? null,
    });
  });

  if (cfg.tipo === "ruta") {
    if (routeSiteIds.length < 2) throw new Error(`La ruta ${recorrido.id} necesita al menos dos lugares.`);
    // Mapa ilustrado: la imagen del recorrido y la posición de cada parada.
    let illustratedMap: Route["illustratedMap"];
    if (recorrido.illus && fs.existsSync(path.join(origen!, recorrido.illus.img))) {
      const pins = paradas.flatMap((p) => (Array.isArray(p.px) && p.px.length === 2 ? [{ stopId: stopIdOf(p), x: Number(p.px[0]), y: Number(p.px[1]) }] : []));
      if (pins.length < paradas.length) avisos.otros.push(`${recorrido.id}: ${paradas.length - pins.length} paradas sin posición en el mapa ilustrado.`);
      if (!cfg.mapaIlustrado) avisos.revisar.push(`${recorrido.id}: el mapa ilustrado necesita crédito y texto alternativo («mapaIlustrado» en la configuración).`);
      illustratedMap = {
        src: `/images/ruta/${path.basename(recorrido.illus.img)}`,
        width: recorrido.illus.w,
        height: recorrido.illus.h,
        alt: cfg.mapaIlustrado?.alt ?? `Mapa ilustrado de ${cfg.nombre}`,
        caption: (recorrido.illus.cap ?? "Ilustración sin escala.").slice(0, 400),
        credit: cfg.mapaIlustrado?.credito ?? "Crédito pendiente.",
        pins,
      };
    }
    routes.push({
      id: cfg.id!,
      slug: idFrom(cfg.nombre!),
      name: cfg.nombre!,
      theme: cfg.tema!,
      summary: cfg.resumen!,
      stopIds: routeSiteIds,
      transport: cfg.transporte ?? "car",
      limitations: cfg.limitaciones ?? [],
      tourStopIds,
      ...(illustratedMap ? { illustratedMap } : {}),
      demo: false,
    });
  }
}

for (const a of afirmaciones) {
  if (!fuente.stops.some((p) => p.id === a.parada)) avisos.otros.push(`La afirmación ${a.id} apunta a una parada que no existe («${a.parada}»).`);
}

// Piezas: sus afirmaciones (solo validadas, salvo --incluir-borradores) y sus fotos.
const pieces: Piece[] = [];
const fotosDePiezas: string[] = [];
/** Width and height of a JPEG or PNG, read from its header (synchronous, no dependencies). */
function imageSize(file: string): { width: number; height: number } {
  const b = fs.readFileSync(file);
  if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  for (let i = 2; i < b.length - 9; ) {
    if (b[i] !== 0xff) break;
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
    i += 2 + len;
  }
  throw new Error(`No se puede leer el tamaño de ${file}`);
}
for (const pz of piezasEntrada?.piezas ?? []) {
  const museo = siteByKey.get(pz.museo);
  const origenSite = pz.origen ? siteByKey.get(pz.origen.lugar) : undefined;
  if (pz.origen && !origenSite) avisos.piezas.push(`${pz.nombre}: el lugar de origen «${pz.origen.lugar}» no existe.`);
  const originStopId = pz.origen?.parada ? `stop-${pz.origen.parada}` : undefined;
  if (originStopId && !stops.some((st) => st.id === originStopId)) avisos.piezas.push(`${pz.nombre}: la parada «${pz.origen!.parada}» no existe.`);
  if (pz.revisar) avisos.revisar.push(`${pz.nombre}: ${pz.revisar}`);
  const claimSite = origenSite ?? museo;
  const fuentePieza = piezasEntrada!.fuentes?.[pz.museo] ?? piezasEntrada!.fuente;
  const propias = pz.afirmaciones.filter((a) => flag("incluir-borradores") || conPendientes || a.estado === "validada");
  if (propias.length < pz.afirmaciones.length) avisos.piezas.push(`${pz.nombre}: ${pz.afirmaciones.length - propias.length} afirmación(es) sin validar; no se importan.`);
  for (const a of claimSite ? propias : []) {
    const fuente = a.fuente ?? fuentePieza;
    claims.push({
      id: a.id,
      siteId: claimSite!.id,
      text: a.texto,
      evidence: a.nivel,
      ...(a.atribucion ? { attribution: a.atribucion } : {}),
      source: { title: fuente.titulo, ...(fuente.pagina ? { page: fuente.pagina } : {}), ...(fuente.url ? { url: fuente.url } : {}) },
      status: "published",
      version: 1,
      keywords: a.claves,
      ...(conPendientes && sinValidar(a) ? { validation: "pending" as const } : {}),
    });
  }
  const images: Piece["images"] = [];
  for (const im of pz.imagenes) {
    const file = path.join(configDir, "piezas", im.archivo);
    if (!fs.existsSync(file)) {
      avisos.mediosQueFaltan.push(`contenidos/piezas/${im.archivo}`);
      continue;
    }
    const meta = imageSize(file);
    fotosDePiezas.push(im.archivo);
    images.push({ src: `/media/piezas/${im.archivo}`, width: meta.width, height: meta.height, alt: im.alt, credit: im.credito, permission: im.permiso === "concedido" ? "granted" : "pending" });
    if (im.permiso !== "concedido") avisos.piezas.push(`${pz.nombre}: la foto ${im.archivo} no tiene permiso del museo; no se mostrará.`);
  }
  pieces.push({
    id: pz.id,
    slug: idFrom(pz.nombre),
    name: pz.nombre,
    museum: { name: museo?.name ?? pz.museo, ...(museo ? { siteId: museo.id } : {}), ...(pz.sala ? { room: pz.sala } : {}) },
    ...(origenSite ? { originSiteId: origenSite.id } : {}),
    ...(originStopId && origenSite ? { originStopId } : {}),
    provenance: pz.procedencia,
    material: pz.material,
    date: pz.fecha,
    ...(pz.inventario ? { inventory: pz.inventario } : {}),
    ...(pz.titular ? { owner: pz.titular } : {}),
    description: pz.descripcion,
    ...(pz.cartela ? { labelText: pz.cartela } : {}),
    images,
    claimIds: propias.map((a) => a.id),
    demo: false,
  });
}

// Listas derivadas, como hace el gestor al publicar.
for (const site of sites) {
  site.claimIds = claims.filter((c) => c.siteId === site.id).map((c) => c.id);
  site.storyIds = stories.filter((s) => s.siteId === site.id).map((s) => s.id);
}
for (const stop of stops) stop.storyIds = stories.filter((s) => s.stopId === stop.id).map((s) => s.id);

const heroSite = siteByKey.get(config.portada.lugarPortada) ?? sites[0];
const showcase: Showcase = {
  localities: config.portada.localidades,
  regionName: config.portada.zona,
  themes: config.portada.temas,
  heroSiteId: heroSite.id,
  heroTitle: config.portada.tituloPortada,
  heroIntro: config.portada.introPortada,
  ...(config.portada.introduccion
    ? {
        introTitle: config.portada.introduccion.titulo,
        introContextTitle: config.portada.introduccion.tituloContexto,
        introContext: config.portada.introduccion.contexto.join("\n"),
        introContentsTitle: config.portada.introduccion.tituloContenidos,
        introContents: config.portada.introduccion.contenidos,
        introReading: config.portada.introduccion.comoLeerlo,
      }
    : {}),
  placeGroups: {
    visigothic: { title: "Huella visigoda", intro: "Los lugares donde se conserva o se estudia la Toledo visigoda." },
    other: { title: "Para completar la visita", intro: "Patrimonio de otras épocas a lo largo de la ruta." },
  },
  assistantIntro: "Pregúntame por la ruta o pídeme que organice tu visita a Toledo, Guadamur y el territorio de Guarrazar.",
  starterPrompts: ["¿Qué es el Tesoro de Guarrazar?", "¿Qué era la Vega Baja?", "Medio día en Toledo a pie", "La ruta del territorio en coche"],
  generalPrompts: [
    "¿Qué es el Tesoro de Guarrazar?",
    "¿Por qué Toledo fue la capital del reino visigodo?",
    "¿Qué se ve hoy en el yacimiento de Guarrazar?",
    "Planifica la ruta del territorio en coche",
  ],
  assistantExamples: [{ siteId: heroSite.id, topic: "qué se ha excavado en el santuario de Guarrazar" }],
  heritageKeywords: [
    "visigod*", "rey", "reyes", "reina", "corona*", "concilio*", "tesoro*", "recesvinto", "recaredo", "leovigildo",
    "wamba", "suintila", "rodrigo", "palacio*", "palatino", "capital", "corte", "reino", "votiva*", "capitel*",
    "reaprovecha*", "obispo*", "iglesia", "basilica*", "santuario", "xenodochium", "peregrino*", "manantial",
    "necropolis", "suburbio", "credo", "plomo", "mina*", "molino*",
  ],
  gettingThere: config.portada.comoLlegar,
  areaHints: config.portada.ayudaZonas,
  transportHints: config.portada.ayudaTransporte,
  familyPrompt: "Plan con niños por Toledo y Guarrazar",
};
avisos.otros.push("Los textos de portada y del asistente (preguntas de inicio, ejemplos, vocabulario) son provisionales: revísalos en «Portada y asistente».");

// Translations kept in src/data/translations/<idioma>.json enter as machine translations (docs/TRADUCCIONES.md).
const catalog: Catalog = aplicarTraducciones({ sites, stops, ...(pieces.length ? { pieces } : {}), claims, stories, routes, showcase });

/* ---------- Comprobaciones con las reglas del gestor ---------- */

const parsed = parseCatalog(catalog);
const schemaErrors = parsed.ok ? [] : parsed.errors.map((e) => `${e.path}: ${e.message}`);
const issues = parsed.ok ? validateCatalog(parsed.value) : [];
const errores = [...schemaErrors, ...issues.filter((i) => i.severity === "error").map((i) => `${i.kind} ${i.id}: ${i.message}`)];
// Advertencias agrupadas por mensaje: la misma advertencia en 30 paradas se lee como una línea.
const advertencias = [
  ...issues
    .filter((i) => i.severity === "warning")
    .reduce((groups, i) => groups.set(i.message, [...(groups.get(i.message) ?? []), i.id]), new Map<string, string[]>()),
].map(([message, ids]) => `${message} (${ids.length}: ${ids.map((id) => id.replace(/^(site|stop)-/, "")).join(", ")})`);

/* ---------- Salida ---------- */

fs.mkdirSync(salida, { recursive: true });
const registros = recordsFromCatalog(catalog).map((r) => ({ ...r, status: "review" as const }));
fs.writeFileSync(path.join(salida, "catalogo.json"), JSON.stringify(catalog, null, 2));
fs.writeFileSync(path.join(salida, "registros.json"), JSON.stringify(registros, null, 2));
fs.writeFileSync(path.join(salida, "extensiones.json"), JSON.stringify(extensiones, null, 2));

// Plantilla de créditos: todas las imágenes usadas, con lo que ya se sabe de cada una.
const plantilla = ["archivo,paradas,alt,pie,autor,licencia,url_fuente"];
for (const [file, stops] of [...imagenesUsadas].sort(([a], [b]) => a.localeCompare(b))) {
  const prev = creditos.get(file);
  const ficha = fuente.fichas[file];
  const creditoFicha = ficha?.table?.find(([k]) => /cr[eé]dito/i.test(k))?.[1] ?? "";
  const tipoFicha = ficha?.table?.find(([k]) => /^tipo$/i.test(k))?.[1] ?? "";
  // El texto de las fichas de foto es descriptivo; solo el de las ilustraciones sirve de pie.
  const pieFicha = ficha?.ref ? (ficha.body?.find(([t]) => t === "p")?.[1] ?? "") : "";
  plantilla.push(
    [
      file,
      [...stops].join(" "),
      prev?.alt || ficha?.title || "",
      prev?.pie || [tipoFicha, pieFicha].filter(Boolean).join(". "),
      prev?.autor || creditoFicha,
      prev?.licencia || "",
      prev?.url_fuente || "",
    ]
      .map((v) => csvField(v.slice(0, 600)))
      .join(","),
  );
}
fs.writeFileSync(path.join(salida, "creditos-imagenes.plantilla.csv"), `﻿${plantilla.join("\n")}\n`);

const lista = (items: string[]) => (items.length ? items.map((i) => `- ${i}`).join("\n") : "- Nada.");
const informe = `# Informe de importación

Generado el ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC con los textos de \`${path.relative(path.join(webDir, ".."), fuentePath)}\` y los medios de \`${origen}\`.

## Resultado

| Qué | Cantidad |
| --- | --- |
| Rutas | ${routes.length} |
| Lugares | ${sites.length} |
| Paradas | ${stops.length} (${stops.filter((x) => x.audio).length} con audio) |
| Afirmaciones | ${claims.length}${afirmacionesSinValidar ? ` (${afirmacionesSinValidar} más sin validar, fuera de la importación)` : ""}${flag("incluir-borradores") ? " (incluye borradores: solo previsualización)" : ""}${conPendientes ? ` (${claims.filter((c) => c.validation === "pending").length} con la etiqueta «Pendiente de validación»)` : ""} |
| Historias | ${stories.length} |
| Imágenes publicables (con créditos) | ${stops.reduce((n, x) => n + x.gallery.length, 0)} |
| Pódcast | ${stops.reduce((n, x) => n + (x.podcasts?.length ?? 0), 0)} |
| Registros para el gestor (en revisión) | ${registros.length} |

**Comprobación con las reglas del gestor:** ${errores.length === 0 ? "sin errores; se puede importar." : `${errores.length} errores; corrígelos antes de importar.`}

## Errores que bloquean la publicación

${lista(errores)}

## Advertencias del gestor

${lista(advertencias)}

## Locuciones por regrabar

Su relato se ha corregido en \`ruta.json\` y la locución antigua ya no coincide: no se importan hasta que se regraben.

${lista(audiosPorRegrabar)}

## Relatos que aún no entran como historias

El gestor exige que cada historia cite al menos una afirmación validada de su parada. Estas paradas tienen relato pero ninguna afirmación validada en \`afirmaciones.json\`; su relato está completo en \`extensiones.json\` y en la ficha se ve el primer párrafo como descripción.

${lista(avisos.historiasSinAfirmaciones)}

## Relatos divididos

${lista(avisos.historiasPartidas)}

## Imágenes sin créditos completos (no se publican)

Faltan autor o licencia en \`creditos-imagenes.csv\`, o la URL de origen no empieza por https:// (puede ir vacía si la imagen es propia o cedida al proyecto). Plantilla con todas las imágenes: \`creditos-imagenes.plantilla.csv\`.

${lista([...avisos.imagenesSinCredito].sort())}

## Coordenadas provisionales

${lista(avisos.coordenadas)}

## Decisiones a confirmar

${lista(avisos.revisar)}

## Vídeos 360°

${lista(avisos.videos360)}

## Pódcast

${lista(avisos.podcasts)}

## Vídeos de parada

${lista(avisos.videos)}

## Piezas de museo

${lista(avisos.piezas)}

## Medios que faltan en el origen

${lista(avisos.mediosQueFaltan)}

## Otros avisos

${lista(avisos.otros)}

## Pendiente del modelo

Las paradas llevan su locución con transcripción, su galería y sus modelos 3D; las rutas, su mapa ilustrado. Solo las figuras (imagen aérea de la reconstrucción) quedan en \`extensiones.json\`.
`;
fs.writeFileSync(path.join(salida, "informe.md"), informe);

/* ---------- Medios ---------- */

if (flag("copiar-medios")) {
  const copy = (from: string, to: string) => {
    if (!fs.existsSync(from)) return;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
  };
  for (const file of imagenesUsadas.keys()) copy(path.join(origen, "img", `${file}.jpg`), path.join(webDir, "public/images/ruta", `${file}.jpg`));
  for (const r of recorridos) if (r.illus) copy(path.join(origen, r.illus.img), path.join(webDir, "public/images/ruta", path.basename(r.illus.img)));
  for (const p of fuente.stops) {
    if (p.audio) copy(path.join(origen, "audio", p.audio), path.join(webDir, "public/media/audio", p.audio));
  }
  for (const file of modelosUsados) copy(path.join(origen, "3d", file), path.join(webDir, "public/media/3d", file));
  for (const file of panoramasUsadas) copy(path.join(origen, "panoramas", file), path.join(webDir, "public/media/panoramas", file));
  for (const file of podcastsUsados) copy(path.join(origen, "podcast", file), path.join(webDir, "public/media/podcast", file));
  for (const file of videosDeParadaUsados) copy(path.join(origen, "video", file), path.join(webDir, "public/media/video", file));
  if (videosDir && config.videos360?.base.startsWith("/media/")) {
    const dest = path.join(webDir, "public", config.videos360.base);
    for (const a of videosUsados) for (const f of [`${a}-4k.mp4`, `${a}-movil.mp4`, `${a}.jpg`]) copy(path.join(videosDir, f), path.join(dest, f));
  }
  for (const file of fotosDePiezas) copy(path.join(configDir, "piezas", file), path.join(webDir, "public/media/piezas", file));
  console.log("Medios copiados a web/public/images/ruta y web/public/media.");
}

/* ---------- Medios al almacén del gestor ---------- */

/** El archivo local de un medio de la app (/images/…, /media/…), si existe. */
function archivoLocal(src: string): string | undefined {
  const tras = (prefix: string) => (src.startsWith(prefix) ? src.slice(prefix.length) : undefined);
  let name: string | undefined;
  const candidatos: string[] = [];
  if ((name = tras("/images/ruta/"))) {
    candidatos.push(path.join(origen!, "img", name));
    // El mapa ilustrado de un recorrido vive donde diga el prototipo.
    for (const r of recorridos) if (r.illus && path.basename(r.illus.img) === name) candidatos.push(path.join(origen!, r.illus.img));
  } else if ((name = tras("/media/audio/"))) candidatos.push(path.join(origen!, "audio", name));
  else if ((name = tras("/media/podcast/"))) candidatos.push(path.join(origen!, "podcast", name));
  else if ((name = tras("/media/3d/"))) candidatos.push(path.join(origen!, "3d", name));
  else if ((name = tras("/media/video/"))) candidatos.push(path.join(origen!, "video", name));
  else if ((name = tras("/media/panoramas/"))) candidatos.push(path.join(origen!, "panoramas", name));
  else if ((name = tras("/media/piezas/"))) candidatos.push(path.join(configDir, "piezas", name));
  else if (videosDir && config.videos360?.base.startsWith("/media/") && (name = tras(config.videos360.base))) candidatos.push(path.join(videosDir, name));
  return candidatos.find((f) => fs.existsSync(f));
}

type Almacen = {
  storage: {
    from(bucket: string): {
      list(folder: string, options: { limit: number; offset: number }): Promise<{ data: { name: string; metadata?: { size?: number } | null }[] | null; error: { message: string } | null }>;
      upload(key: string, body: Buffer, options: { contentType: string; upsert: boolean }): Promise<{ error: { message: string } | null }>;
      remove(keys: string[]): Promise<{ error: { message: string } | null }>;
    };
  };
};

/**
 * Sube al almacén los medios que enlazan los registros y devuelve los registros con sus
 * direcciones públicas. No repite lo que ya está subido con el mismo tamaño. Si algún medio no
 * se puede subir, falla antes de tocar ningún registro: una parada no debe enlazar un archivo
 * que no existe.
 */
async function subirMedios(db: Almacen, storeUrl: string): Promise<typeof registros> {
  // Las fotos de piezas sin permiso del museo no salen del repositorio: el almacén es público.
  const sinPermiso = new Set(pieces.flatMap((p) => p.images.filter((i) => i.permission !== "granted").map((i) => i.src)));
  const videoBase = config.videos360?.base ?? "/media/360/";
  const problemas: string[] = [];
  const plan: { src: string; file: string; bucket: MediaBucket; key: string; contentType: string; bytes: number }[] = [];
  for (const src of [...bundledMediaPaths(registros.map((r) => r.data))].sort()) {
    if (sinPermiso.has(src)) continue;
    const target = mediaTarget(src, videoBase);
    if (!target) {
      // Fuera de /images/ruta/, las imágenes van con la app (iconos, demostración). /media/ no va en
      // git (web/public/media/ está ignorada): sin almacén, en producción el archivo no existiría.
      if (src.startsWith("/media/")) {
        problemas.push(`${src}: no tiene almacén (falta su prefijo en mediaTarget(), src/lib/media-store.ts); en producción daría 404.`);
      }
      continue;
    }
    const file = archivoLocal(src);
    if (!file) {
      problemas.push(`${src}: no está en la carpeta de origen.`);
      continue;
    }
    const bytes = fs.statSync(file).size;
    if (target.maxBytes && bytes > target.maxBytes) {
      problemas.push(`${src}: pesa ${(bytes / 1048576).toFixed(1)} MB y el almacén «${target.bucket}» admite ${target.maxBytes / 1048576} MB; redúcelo.`);
      continue;
    }
    plan.push({ src, file, bucket: target.bucket, key: target.key, contentType: target.contentType, bytes });
  }
  const claves = new Map<string, string>();
  for (const m of plan) {
    const id = `${m.bucket}/${m.key}`;
    if (claves.has(id)) problemas.push(`${m.src} y ${claves.get(id)} quedarían con el mismo nombre en el almacén (${id}); renombra uno.`);
    claves.set(id, m.src);
  }
  if (problemas.length) throw new Error(`Medios que no se pueden subir (no se ha subido nada):\n- ${problemas.join("\n- ")}`);

  // Lo que ya hay en cada carpeta del almacén, con su tamaño.
  const subido = new Map<string, number>();
  for (const carpeta of new Set(plan.map((m) => `${m.bucket}/${path.posix.dirname(m.key)}`))) {
    const [bucket, ...resto] = carpeta.split("/");
    for (let offset = 0; ; offset += 1000) {
      const { data, error } = await db.storage.from(bucket).list(resto.join("/"), { limit: 1000, offset });
      if (error) throw new Error(`No se pudo leer el almacén «${bucket}»: ${error.message}. ¿Están aplicadas las migraciones (supabase/instalar-todo.sql)?`);
      for (const o of data ?? []) subido.set(`${carpeta}/${o.name}`, o.metadata?.size ?? -1);
      if ((data ?? []).length < 1000) break;
    }
  }

  let nuevos = 0;
  let reemplazados = 0;
  let iguales = 0;
  const urls = new Map<string, string>();
  for (const m of plan) {
    const id = `${m.bucket}/${m.key}`;
    const antes = subido.get(id);
    if (antes === m.bytes) iguales++;
    else {
      const bucket = db.storage.from(m.bucket);
      if (antes !== undefined) {
        const quitar = await bucket.remove([m.key]);
        if (quitar.error) throw new Error(`No se pudo reemplazar ${id}: ${quitar.error.message}`);
      }
      const { error } = await bucket.upload(m.key, fs.readFileSync(m.file), { contentType: m.contentType, upsert: false });
      if (error) {
        throw new Error(
          `No se pudo subir ${m.src} (${(m.bytes / 1048576).toFixed(1)} MB) a «${m.bucket}»: ${error.message}. ` +
            "Lo ya subido se conserva: al repetir la orden no se vuelve a subir. No se ha tocado ningún registro.",
        );
      }
      if (antes === undefined) nuevos++;
      else reemplazados++;
    }
    urls.set(m.src, publicMediaUrl(storeUrl, m));
  }
  const total = plan.reduce((n, m) => n + m.bytes, 0);
  console.log(
    `Almacén: ${nuevos} medios subidos, ${reemplazados} reemplazados, ${iguales} ya estaban (${(total / 1048576).toFixed(0)} MB en total).` +
      (sinPermiso.size ? ` ${sinPermiso.size} fotos de piezas sin permiso del museo no se han subido.` : ""),
  );
  return registros.map((r) => ({ ...r, data: replaceMediaPaths(r.data, urls) }));
}

/* ---------- Subida al gestor ---------- */

async function subir() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const email = process.env.GESTOR_EMAIL;
  const password = process.env.GESTOR_PASSWORD;
  if (!url || !key || !email || !password) {
    throw new Error("Para --subir hacen falta NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, GESTOR_EMAIL y GESTOR_PASSWORD.");
  }
  const { createClient } = await import("@supabase/supabase-js");
  const db = createClient(url, key, { auth: { persistSession: false } });
  const login = await db.auth.signInWithPassword({ email, password });
  if (login.error) throw new Error(`No se pudo iniciar sesión: ${login.error.message}`);
  const paraSubir = flag("subir-medios") ? await subirMedios(db, url) : registros;
  const existing = await db.from("content_records").select("kind,id");
  if (existing.error) throw new Error(`No se pudieron leer los registros: ${existing.error.message}`);
  const taken = new Set((existing.data ?? []).map((r: { kind: string; id: string }) => `${r.kind}:${r.id}`));
  const nuevos = paraSubir.filter((r) => !taken.has(`${r.kind}:${r.id}`));
  const repetidos = paraSubir.filter((r) => taken.has(`${r.kind}:${r.id}`));
  if (nuevos.length) {
    const { error } = await db.from("content_records").insert(nuevos);
    if (error) throw new Error(`No se pudieron crear los registros: ${error.message}`);
  }
  let actualizados = 0;
  if (flag("actualizar")) {
    for (const r of repetidos) {
      const { error } = await db.from("content_records").update({ data: r.data, status: "review" }).eq("kind", r.kind).eq("id", r.id);
      if (error) throw new Error(`No se pudo actualizar ${r.kind} ${r.id}: ${error.message}`);
      actualizados++;
    }
  }
  console.log(
    `Gestor: ${nuevos.length} registros nuevos en revisión` +
      (flag("actualizar") ? `, ${actualizados} actualizados.` : `, ${repetidos.length} ya existían y no se han tocado (usa --actualizar).`),
  );
}

console.log(`Importación: ${routes.length} rutas, ${sites.length} lugares, ${stops.length} paradas (${stops.filter((x) => x.audio).length} con audio), ${claims.length} afirmaciones${conPendientes ? ` (${claims.filter((c) => c.validation === "pending").length} pendientes de validación)` : ""}, ${stories.length} historias, ${stops.reduce((n, x) => n + x.gallery.length, 0)} imágenes publicables, ${stops.reduce((n, x) => n + (x.podcasts?.length ?? 0), 0)} pódcast.`);
console.log(avisos.mediosQueFaltan.length ? `Medios que faltan: ${avisos.mediosQueFaltan.length} (ver el informe).` : "Ningún medio faltante.");
console.log(errores.length ? `${errores.length} errores: ver ${path.join(salida, "informe.md")}` : "Sin errores con las reglas del gestor.");
console.log(`Salida en ${salida}`);

if (flag("subir")) {
  if (errores.length) {
    console.error("No se sube nada mientras haya errores.");
    process.exit(1);
  }
  subir().catch((e: Error) => {
    console.error(e.message);
    process.exit(1);
  });
} else if (errores.length) {
  process.exitCode = 1;
}
