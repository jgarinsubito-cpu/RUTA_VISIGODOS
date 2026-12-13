"use client";
/**
 * Stop form: where the stop is inside its place, how arrival is detected, its recorded narration
 * (with the full transcript, required) and its image gallery (each image with its credits).
 */
import { useEffect, useRef, useState } from "react";
import type { ModelCertainty, PlaceImage, StopAudio, StopModel, StopPanorama, StopPodcast, StopVideo, StopVideo360 } from "@/domain/types";
import { CERTAINTY_DESCRIPTION, CERTAINTY_LABEL } from "@/components/shared/CertaintyBadge";
import { adminActions } from "@/state/admin";
import { AudioPlayer } from "@/components/tour/AudioPlayer";
import { SiteImage } from "@/components/shared/SiteImage";
import { IconChevronDown, IconClose } from "@/components/shell/icons";
import { CheckField, FileButton, NumberField, Section, SelectField, TextField, btnSecondary } from "../ui";
import type { FormProps } from "./shared";

const iconButton = "grid size-12 place-items-center rounded-full text-ink-muted hover:bg-surface-muted disabled:opacity-30";

/** Upload and describe one recording. `path` is where its fields sit in the record ("audio", "legs.0.audio"). */
export function AudioEditor({
  audio,
  onChange,
  path = "audio",
  defaultLabel = "Locución",
}: {
  audio: StopAudio | undefined;
  onChange: (audio: StopAudio | undefined) => void;
  path?: string;
  defaultLabel?: string;
}) {
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const patch = (p: Partial<StopAudio>) => onChange({ ...(audio as StopAudio), ...p });

  async function upload(file: File) {
    setBusy(true);
    setMessage("Subiendo el audio…");
    const result = await adminActions.uploadAudio(file);
    setBusy(false);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    onChange({
      label: audio?.label ?? defaultLabel,
      transcript: audio?.transcript ?? "",
      ...(audio?.credit ? { credit: audio.credit } : {}),
      src: result.src,
      durationSeconds: result.durationSeconds,
    });
    setMessage("Audio subido. Pega la transcripción completa.");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <FileButton
          label={audio ? "Cambiar el audio" : "Subir el audio"}
          accept="audio/mpeg,audio/mp4,audio/aac,audio/ogg"
          disabled={busy}
          hint="MP3, M4A, AAC u OGG de hasta 30 MB. Para el móvil basta MP3 mono a 64-96 kbps."
          onFile={(file) => void upload(file)}
        />
        <p aria-live="polite" className="min-h-5 text-caption text-ink-muted">
          {message ?? ""}
        </p>
      </div>
      {audio && (
        <>
          {audio.src && audio.transcript && <AudioPlayer audio={audio} title="vista previa" />}
          <div className="grid gap-4 md:grid-cols-2">
            <TextField label="Etiqueta del reproductor" value={audio.label} path={`${path}.label`} hint="Por ejemplo «Locución» o «Relato en audio»." onChange={(label) => patch({ label: label ?? "" })} />
            <NumberField
              label="Duración (segundos)"
              value={audio.durationSeconds}
              path={`${path}.durationSeconds`}
              hint="Se rellena al subir el audio."
              onChange={(durationSeconds) => patch({ durationSeconds })}
            />
          </div>
          <TextField
            label="Transcripción"
            multiline
            rows={8}
            value={audio.transcript}
            path={`${path}.transcript`}
            hint="El texto completo de la grabación: lo leen quienes no pueden oírla. Obligatorio."
            onChange={(transcript) => patch({ transcript: transcript ?? "" })}
          />
          <TextField label="Créditos" optional value={audio.credit} path={`${path}.credit`} placeholder="Voz: … · Guion: …" onChange={(credit) => patch({ credit })} />
          <button type="button" onClick={() => onChange(undefined)} className={`${btnSecondary} self-start`}>
            Quitar el audio
          </button>
        </>
      )}
    </div>
  );
}

/** Credits an image still needs before it can be published (they are required). */
export function missingCredits(img: PlaceImage): string[] {
  return [
    !img.alt.trim() ? "texto alternativo" : null,
    !img.author.trim() ? "autoría" : null,
    !img.license.trim() ? "licencia o permiso" : null,
  ].filter((x): x is string => x !== null);
}

function GalleryEditor({ gallery, onChange, name }: { gallery: PlaceImage[]; onChange: (g: PlaceImage[]) => void; name: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // The image just uploaded: brought into view with its fields to fill in.
  const [added, setAdded] = useState<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (added === null) return;
    const item = listRef.current?.querySelector<HTMLElement>(`[data-image="${added}"]`);
    item?.scrollIntoView({ block: "center" });
    item?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }, [added]);
  const patch = (i: number, p: Partial<PlaceImage>) => onChange(gallery.map((g, j) => (j === i ? { ...g, ...p } : g)));
  const move = (i: number, d: -1 | 1) => {
    const next = [...gallery];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };

  async function upload(file: File) {
    setBusy(true);
    setMessage("Subiendo la imagen…");
    const result = await adminActions.uploadImage(file);
    setBusy(false);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    onChange([...gallery, { src: result.src, width: result.width, height: result.height, alt: "", author: "", license: "" }]);
    setAdded(gallery.length);
    setMessage("Imagen añadida. Completa el texto alternativo y los créditos.");
  }

  return (
    <div className="flex flex-col gap-4">
      <ol ref={listRef} className="flex flex-col gap-4">
        {gallery.map((img, i) => {
          const missing = missingCredits(img);
          return (
          <li key={`${img.src}-${i}`} data-image={i} className={`flex flex-col gap-3 rounded-card border p-3 md:p-4 ${added === i ? "border-ink" : "border-stone"}`}>
            <div className="flex items-center gap-1">
              <p className="min-w-0 flex-1 text-caption font-semibold text-ink">{i === 0 ? "Imagen principal de la parada" : `Imagen ${i + 1}`}</p>
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Subir imagen ${i + 1}`} className={iconButton}>
                <IconChevronDown width={18} className="rotate-180" />
              </button>
              <button type="button" disabled={i === gallery.length - 1} onClick={() => move(i, 1)} aria-label={`Bajar imagen ${i + 1}`} className={iconButton}>
                <IconChevronDown width={18} />
              </button>
              <button type="button" onClick={() => onChange(gallery.filter((_, j) => j !== i))} aria-label={`Quitar imagen ${i + 1}`} className={iconButton}>
                <IconClose width={18} />
              </button>
            </div>
            <div className="flex flex-wrap items-start gap-3">
              <SiteImage site={{ name, imageTone: "stone", image: img }} aspect="aspect-[4/3]" width="w-28 md:w-32" sizes="8rem" />
              {missing.length > 0 ? (
                <p className="min-w-[9rem] flex-1 text-caption text-warn">
                  <span aria-hidden="true">! </span>Falta: {missing.join(", ")}
                </p>
              ) : (
                <p className="min-w-[9rem] flex-1 text-caption text-ok">
                  <span aria-hidden="true">✓ </span>Créditos completos
                </p>
              )}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <TextField label="Texto alternativo" hint="Qué se ve, para quien no puede ver la imagen." value={img.alt} path={`gallery.${i}.alt`} onChange={(alt) => patch(i, { alt: alt ?? "" })} />
              <TextField label="Pie" optional value={img.caption} path={`gallery.${i}.caption`} hint="Obligatorio si es una ilustración o una reconstrucción: dilo." onChange={(caption) => patch(i, { caption })} />
              <TextField label="Autoría" value={img.author} path={`gallery.${i}.author`} onChange={(author) => patch(i, { author: author ?? "" })} />
              <TextField label="Licencia o permiso" value={img.license} path={`gallery.${i}.license`} placeholder="CC BY 4.0 · Cedida por…" onChange={(license) => patch(i, { license: license ?? "" })} />
              <TextField label="Página de origen" optional type="url" value={img.sourceUrl} path={`gallery.${i}.sourceUrl`} hint="Vacía si la imagen es propia o cedida al proyecto." onChange={(sourceUrl) => patch(i, { sourceUrl })} />
            </div>
          </li>
          );
        })}
      </ol>
      <div className="flex flex-col gap-1">
        <FileButton
          label="Añadir una imagen"
          accept="image/jpeg,image/png,image/webp"
          disabled={busy}
          hint="JPG, PNG o WebP de hasta 5 MB. Después, completa el texto alternativo, la autoría y la licencia."
          onFile={(file) => void upload(file)}
        />
        <p aria-live="polite" className="min-h-5 text-caption text-ink-muted">
          {message ?? ""}
        </p>
      </div>
    </div>
  );
}

function ModelsEditor({ models, onChange }: { models: StopModel[]; onChange: (m: StopModel[] | undefined) => void }) {
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const patch = (i: number, p: Partial<StopModel>) => onChange(models.map((m, j) => (j === i ? { ...m, ...p } : m)));

  async function upload(file: File) {
    setBusy(true);
    setMessage("Subiendo el modelo…");
    const result = await adminActions.uploadModel(file);
    setBusy(false);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    onChange([...models, { src: result.src, name: file.name.replace(/\.[^.]+$/, ""), certainty: "hypothesis", description: "" }]);
    setMessage("Modelo añadido. Elige su sello de certeza y explica qué se ha encontrado y qué se propone.");
  }

  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-4">
        {models.map((m, i) => (
          <li key={`${m.src}-${i}`} className="flex flex-col gap-3 rounded-card border border-stone p-3 md:p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="min-w-0 break-all text-2xs text-ink-muted">{m.src}</p>
              <button type="button" onClick={() => onChange(models.length > 1 ? models.filter((_, j) => j !== i) : undefined)} aria-label={`Quitar modelo ${i + 1}`} className={iconButton}>
                <IconClose width={18} />
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <TextField label="Nombre" value={m.name} path={`models.${i}.name`} onChange={(name) => patch(i, { name: name ?? "" })} />
              <SelectField<ModelCertainty>
                label="Sello de certeza"
                value={m.certainty}
                path={`models.${i}.certainty`}
                options={(Object.keys(CERTAINTY_LABEL) as ModelCertainty[]).map((c) => ({ value: c, label: CERTAINTY_LABEL[c] }))}
                onChange={(certainty) => patch(i, { certainty })}
              />
            </div>
            <p className="text-caption text-ink-muted">{CERTAINTY_DESCRIPTION[m.certainty]}</p>
            <TextField
              label="Explicación"
              multiline
              rows={4}
              value={m.description}
              path={`models.${i}.description`}
              hint="Qué se ha encontrado y qué se propone. Lo valida el arqueólogo responsable."
              onChange={(description) => patch(i, { description: description ?? "" })}
            />
            <TextField label="En qué se basa" optional value={m.source} path={`models.${i}.source`} placeholder="Panel del yacimiento, memoria de excavación…" onChange={(source) => patch(i, { source })} />
            <TextField label="Versión USDZ para iPhone" optional value={m.iosSrc} path={`models.${i}.iosSrc`} hint="Para verlo en realidad aumentada en iPhone." onChange={(iosSrc) => patch(i, { iosSrc })} />
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-1">
        <FileButton
          label="Añadir un modelo 3D"
          accept=".glb,.gltf,.usdz,model/gltf-binary,model/gltf+json"
          disabled={busy}
          hint="GLB o glTF; para el móvil, mejor menos de 10 MB."
          onFile={(file) => void upload(file)}
        />
        <p aria-live="polite" className="min-h-5 text-caption text-ink-muted">
          {message ?? ""}
        </p>
      </div>
    </div>
  );
}

/** 360° still images (photographs or rendered reconstructions), linked by address like the videos. */
function PanoramasEditor({ panoramas, onChange }: { panoramas: StopPanorama[]; onChange: (p: StopPanorama[] | undefined) => void }) {
  const patch = (i: number, p: Partial<StopPanorama>) => onChange(panoramas.map((v, j) => (j === i ? { ...v, ...p } : v)));
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-4">
        {panoramas.map((p, i) => (
          <li key={i} className="flex flex-col gap-3 rounded-card border border-stone p-3 md:p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-caption font-semibold text-ink">Panorámica 360° {i + 1}</p>
              <button type="button" onClick={() => onChange(panoramas.length > 1 ? panoramas.filter((_, j) => j !== i) : undefined)} aria-label={`Quitar panorámica 360° ${i + 1}`} className={iconButton}>
                <IconClose width={18} />
              </button>
            </div>
            <TextField label="Nombre" value={p.name} path={`panoramas.${i}.name`} onChange={(name) => patch(i, { name: name ?? "" })} />
            <TextField
              label="Imagen"
              value={p.src}
              path={`panoramas.${i}.src`}
              placeholder="/media/panoramas/basilica-interior.webp"
              hint="Imagen equirrectangular (2:1), de 4096 × 2048 px como máximo."
              onChange={(src) => patch(i, { src: src ?? "" })}
            />
            <TextField
              label="Descripción"
              multiline
              rows={4}
              value={p.description}
              path={`panoramas.${i}.description`}
              hint="Qué se ve, en palabras: la leen quienes no pueden ver la panorámica. Si es una reconstrucción, qué se ha encontrado y qué se propone."
              onChange={(description) => patch(i, { description: description ?? "" })}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <SelectField<ModelCertainty | "none">
                label="Sello de certeza"
                value={p.certainty ?? "none"}
                path={`panoramas.${i}.certainty`}
                options={[
                  { value: "none", label: "Sin sello (fotografía del lugar)" },
                  ...(Object.keys(CERTAINTY_LABEL) as ModelCertainty[]).map((c) => ({ value: c, label: CERTAINTY_LABEL[c] })),
                ]}
                onChange={(certainty) => patch(i, { certainty: certainty === "none" ? undefined : certainty })}
              />
              <TextField label="En qué se basa" optional value={p.source} path={`panoramas.${i}.source`} placeholder="Panel del yacimiento, memoria de excavación…" onChange={(source) => patch(i, { source })} />
              <TextField label="Crédito" optional value={p.credit} path={`panoramas.${i}.credit`} placeholder="Render: … / Fotografía: …" onChange={(credit) => patch(i, { credit })} />
              <NumberField
                label="Dirección inicial (grados)"
                value={p.startYaw ?? 0}
                path={`panoramas.${i}.startYaw`}
                hint="Hacia dónde mira al abrirse: 0 es el centro de la imagen; 90, a la derecha."
                onChange={(startYaw) => patch(i, { startYaw: startYaw || undefined })}
              />
              <NumberField
                label="Rumbo del centro de la imagen (grados)"
                value={p.centreBearing ?? 0}
                path={`panoramas.${i}.centreBearing`}
                hint="Rumbo de brújula (0 norte, 90 este) hacia el que mira el centro de la imagen en el lugar real. Con él, «Mover con el móvil» orienta la vista como el sitio. 0 = sin dato."
                onChange={(centreBearing) => patch(i, { centreBearing: centreBearing || undefined })}
              />
            </div>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => onChange([...panoramas, { src: "", name: "", description: "" }])} className={`${btnSecondary} self-start`}>
        Añadir una panorámica 360°
      </button>
    </div>
  );
}

/** Podcasts of the stop (interviews, longer pieces): several per stop, each with its transcript. */
function PodcastsEditor({ podcasts, onChange }: { podcasts: StopPodcast[]; onChange: (p: StopPodcast[] | undefined) => void }) {
  const patch = (i: number, p: Partial<StopPodcast>) => onChange(podcasts.map((v, j) => (j === i ? { ...v, ...p } : v)));
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-4">
        {podcasts.map((p, i) => (
          <li key={i} className="flex flex-col gap-3 rounded-card border border-stone p-3 md:p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-caption font-semibold text-ink">Pódcast {i + 1}</p>
              <button type="button" onClick={() => onChange(podcasts.length > 1 ? podcasts.filter((_, j) => j !== i) : undefined)} aria-label={`Quitar pódcast ${i + 1}`} className={iconButton}>
                <IconClose width={18} />
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <TextField label="Nombre" value={p.name} path={`podcasts.${i}.name`} onChange={(name) => patch(i, { name: name ?? "" })} />
              <NumberField label="Duración (segundos)" value={p.durationSeconds} path={`podcasts.${i}.durationSeconds`} onChange={(durationSeconds) => patch(i, { durationSeconds })} />
            </div>
            <TextField label="Audio" value={p.src} path={`podcasts.${i}.src`} placeholder="/media/podcast/podcast-concilios-rojas.mp3" onChange={(src) => patch(i, { src: src ?? "" })} />
            <TextField
              label="Descripción"
              optional
              multiline
              rows={2}
              value={p.description}
              path={`podcasts.${i}.description`}
              hint="Quién habla y de qué, en una o dos líneas."
              onChange={(description) => patch(i, { description })}
            />
            <TextField
              label="Transcripción"
              multiline
              rows={8}
              value={p.transcript}
              path={`podcasts.${i}.transcript`}
              hint="El texto completo de lo que se dice: lo leen quienes no pueden oírlo."
              onChange={(transcript) => patch(i, { transcript: transcript ?? "" })}
            />
            <TextField label="Crédito" optional value={p.credit} path={`podcasts.${i}.credit`} placeholder="Entrevista a … · Grabación: …" onChange={(credit) => patch(i, { credit })} />
            <div className="grid gap-3 md:grid-cols-2">
              <TextField
                label="Foto"
                optional
                value={p.image?.src}
                path={`podcasts.${i}.image.src`}
                placeholder="/media/podcast/podcast-concilios-rojas.jpg"
                hint="Quien habla, en el lugar donde lo cuenta. Apaisada (16:9)."
                onChange={(src) => patch(i, { image: src ? { src, alt: p.image?.alt ?? "" } : undefined })}
              />
              {p.image && (
                <TextField
                  label="Texto alternativo de la foto"
                  value={p.image.alt}
                  path={`podcasts.${i}.image.alt`}
                  hint="Quién aparece y dónde, para quien no puede verla."
                  onChange={(alt) => patch(i, { image: { src: p.image!.src, alt: alt ?? "" } })}
                />
              )}
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => onChange([...podcasts, { src: "", name: "", durationSeconds: 60, transcript: "" }])}
        className={`${btnSecondary} self-start`}
      >
        Añadir un pódcast
      </button>
    </div>
  );
}

/**
 * Ordinary videos (interviews, pieces explained, footage): linked by address, like the 360° ones.
 * They are served from /media/video or a video host, never stored in an offline download.
 */
function VideosEditor({ videos, onChange }: { videos: StopVideo[]; onChange: (v: StopVideo[] | undefined) => void }) {
  const patch = (i: number, p: Partial<StopVideo>) => onChange(videos.map((v, j) => (j === i ? { ...v, ...p } : v)));
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-4">
        {videos.map((v, i) => (
          <li key={i} className="flex flex-col gap-3 rounded-card border border-stone p-3 md:p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-caption font-semibold text-ink">Vídeo {i + 1}</p>
              <button type="button" onClick={() => onChange(videos.length > 1 ? videos.filter((_, j) => j !== i) : undefined)} aria-label={`Quitar vídeo ${i + 1}`} className={iconButton}>
                <IconClose width={18} />
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <TextField label="Nombre" value={v.name} path={`videos.${i}.name`} onChange={(name) => patch(i, { name: name ?? "" })} />
              <NumberField label="Duración (segundos)" value={v.durationSeconds} path={`videos.${i}.durationSeconds`} onChange={(durationSeconds) => patch(i, { durationSeconds })} />
            </div>
            <TextField
              label="Vídeo"
              value={v.src}
              path={`videos.${i}.src`}
              placeholder="/media/video/rojas-hallazgo.mp4"
              hint="MP4 (H.264 y AAC), mejor a 1280×720 y unos 2 Mb/s: un minuto pesa unos 15 MB."
              onChange={(src) => patch(i, { src: src ?? "" })}
            />
            <TextField label="Imagen de portada" optional value={v.poster} path={`videos.${i}.poster`} placeholder="/media/video/rojas-hallazgo.jpg" onChange={(poster) => patch(i, { poster })} />
            <TextField
              label="Descripción"
              multiline
              rows={3}
              value={v.description}
              path={`videos.${i}.description`}
              hint="Qué se ve y quién habla, en palabras: la leen quienes no pueden ver el vídeo."
              onChange={(description) => patch(i, { description: description ?? "" })}
            />
            <TextField
              label="Subtítulos (WebVTT)"
              optional
              value={v.captions}
              path={`videos.${i}.captions`}
              placeholder="/media/video/rojas-hallazgo.vtt"
              onChange={(captions) => patch(i, { captions })}
            />
            <TextField
              label="Transcripción"
              optional
              multiline
              rows={6}
              value={v.transcript}
              path={`videos.${i}.transcript`}
              hint="El texto completo de lo que se dice. Hace falta al menos la transcripción o los subtítulos."
              onChange={(transcript) => patch(i, { transcript })}
            />
            <TextField label="Crédito" optional value={v.credit} path={`videos.${i}.credit`} placeholder="Grabación: … · Entrevista a …" onChange={(credit) => patch(i, { credit })} />
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => onChange([...videos, { src: "", name: "", description: "", durationSeconds: 60 }])}
        className={`${btnSecondary} self-start`}
      >
        Añadir un vídeo
      </button>
    </div>
  );
}

/**
 * 360° videos are too large for the content store: they are prepared with scripts/preparar-360.ts
 * and served from /media/360 or a video host; here they are linked by address (docs/VIDEO360.md).
 */
function Videos360Editor({ videos, onChange }: { videos: StopVideo360[]; onChange: (v: StopVideo360[] | undefined) => void }) {
  const patch = (i: number, p: Partial<StopVideo360>) => onChange(videos.map((v, j) => (j === i ? { ...v, ...p } : v)));
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col gap-4">
        {videos.map((v, i) => (
          <li key={i} className="flex flex-col gap-3 rounded-card border border-stone p-3 md:p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-caption font-semibold text-ink">Vídeo 360° {i + 1}</p>
              <button type="button" onClick={() => onChange(videos.length > 1 ? videos.filter((_, j) => j !== i) : undefined)} aria-label={`Quitar vídeo 360° ${i + 1}`} className={iconButton}>
                <IconClose width={18} />
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <TextField label="Nombre" value={v.name} path={`videos360.${i}.name`} onChange={(name) => patch(i, { name: name ?? "" })} />
              <NumberField label="Duración (segundos)" value={v.durationSeconds} path={`videos360.${i}.durationSeconds`} onChange={(durationSeconds) => patch(i, { durationSeconds })} />
            </div>
            <TextField label="Vídeo (versión 4K)" value={v.src} path={`videos360.${i}.src`} placeholder="/media/360/castillo-patio-4k.mp4" onChange={(src) => patch(i, { src: src ?? "" })} />
            <TextField
              label="Vídeo (versión para móvil)"
              optional
              value={v.srcMobile}
              path={`videos360.${i}.srcMobile`}
              placeholder="/media/360/castillo-patio-movil.mp4"
              hint="La versión ligera que reciben los móviles y las conexiones con ahorro de datos."
              onChange={(srcMobile) => patch(i, { srcMobile })}
            />
            <TextField label="Imagen de portada" optional value={v.poster} path={`videos360.${i}.poster`} placeholder="/media/360/castillo-patio.jpg" onChange={(poster) => patch(i, { poster })} />
            <TextField
              label="Descripción"
              multiline
              rows={4}
              value={v.description}
              path={`videos360.${i}.description`}
              hint="Qué se ve, en palabras: la leen quienes no pueden ver el vídeo."
              onChange={(description) => patch(i, { description: description ?? "" })}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <TextField label="Crédito" optional value={v.credit} path={`videos360.${i}.credit`} placeholder="Grabación: …" onChange={(credit) => patch(i, { credit })} />
              <NumberField
                label="Dirección inicial (grados)"
                value={v.startYaw ?? 0}
                path={`videos360.${i}.startYaw`}
                hint="Hacia dónde mira al abrirse: 0 es el centro del vídeo; 90, a la derecha."
                onChange={(startYaw) => patch(i, { startYaw: startYaw || undefined })}
              />
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => onChange([...videos, { src: "", name: "", description: "", durationSeconds: 60 }])}
        className={`${btnSecondary} self-start`}
      >
        Añadir un vídeo 360°
      </button>
    </div>
  );
}

const count = (n: number, one: string, many: string) => (n === 0 ? "Ninguno" : `${n} ${n === 1 ? one : many}`);

export function StopForm({ data, set, catalog }: FormProps<"stop">) {
  const site = catalog.sites.find((s) => s.id === data.siteId);
  const hasPoint = data.coordinates !== undefined;
  const uncredited = data.gallery.filter((g) => missingCredits(g).length > 0).length;
  const models = data.models?.length ?? 0;
  const podcasts = data.podcasts?.length ?? 0;
  const videos = data.videos?.length ?? 0;
  const panoramas = data.panoramas?.length ?? 0;
  const videos360 = data.videos360?.length ?? 0;
  return (
    <>
      <Section
        title="Parada"
        description="Un punto del lugar donde se detiene la visita guiada: un área del yacimiento, una sala, un mirador."
        summary={[site?.name, `parada ${data.order}`, data.routeOnly ? "solo en rutas" : null].filter(Boolean).join(" · ")}
        paths={["siteId", "name", "order", "tagline", "routeOnly"]}
      >
        <SelectField
          label="Lugar"
          value={data.siteId}
          path="siteId"
          options={catalog.sites.map((s) => ({ value: s.id, label: `${s.name} · ${s.locality}` }))}
          onChange={(siteId) => set({ siteId })}
        />
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_10rem]">
          <TextField label="Nombre" value={data.name} path="name" onChange={(name) => set({ name: name ?? "" })} />
          <NumberField label="Orden en el lugar" value={data.order} path="order" onChange={(order) => set({ order })} />
        </div>
        <TextField label="Entradilla" optional value={data.tagline} path="tagline" onChange={(tagline) => set({ tagline })} />
        <CheckField
          label="Solo en rutas"
          checked={Boolean(data.routeOnly)}
          onChange={(routeOnly) => set({ routeOnly: routeOnly || undefined })}
          hint="Se cuenta en las rutas que pasan por el lugar, pero no en la visita guiada del propio lugar."
        />
      </Section>

      <Section
        title="Llegada"
        description="Cómo sabe la app que el visitante ha llegado."
        summary={data.indoor ? "En interior: se avanza a mano" : hasPoint ? `Coordenadas propias${data.coordinates?.approximate ? " (aproximadas)" : ""}` : "Usa el punto del lugar"}
        paths={["indoor", "coordinates", "radiusMeters"]}
      >
        <CheckField
          label="En interior"
          checked={Boolean(data.indoor)}
          onChange={(indoor) => set({ indoor: indoor || undefined })}
          hint="En un museo o una sala el GPS no es fiable: el visitante avanza a mano."
        />
        <CheckField
          label="Tiene coordenadas propias"
          checked={hasPoint}
          onChange={(on) =>
            set({ coordinates: on ? { lat: site?.coordinates.lat ?? Number.NaN, lng: site?.coordinates.lng ?? Number.NaN, approximate: true } : undefined })
          }
          hint="Sin ellas se usa el punto del lugar y, si el lugar tiene varias paradas, se avanza a mano."
        />
        {data.coordinates && (
          <>
            <div className="grid gap-4 md:grid-cols-3">
              <NumberField label="Latitud" step="any" value={data.coordinates.lat} path="coordinates.lat" onChange={(lat) => set({ coordinates: { ...data.coordinates!, lat } })} />
              <NumberField label="Longitud" step="any" value={data.coordinates.lng} path="coordinates.lng" onChange={(lng) => set({ coordinates: { ...data.coordinates!, lng } })} />
              <NumberField
                label="Radio de llegada (m)"
                value={data.radiusMeters}
                path="radiusMeters"
                hint="Vacío: el de su tipo de lugar."
                onChange={(radiusMeters) => set({ radiusMeters: Number.isNaN(radiusMeters) ? undefined : radiusMeters })}
              />
            </div>
            <CheckField
              label="Ubicación aproximada"
              checked={data.coordinates.approximate}
              onChange={(approximate) => set({ coordinates: { ...data.coordinates!, approximate } })}
              hint="Déjala marcada hasta tomarla en campo con el protocolo de POI."
            />
          </>
        )}
      </Section>

      <Section
        title="Locución"
        description="La grabación que se escucha en la parada, con su transcripción completa."
        summary={data.audio ? `Con audio · ${Math.max(1, Math.round(data.audio.durationSeconds / 60))} min${data.audio.transcript.trim() ? "" : " · falta la transcripción"}` : "Sin locución"}
        paths={["audio"]}
      >
        <AudioEditor audio={data.audio} onChange={(audio) => set({ audio })} />
      </Section>

      <Section
        title="Pódcast"
        description="Piezas más largas que la locución, como una entrevista. Una parada puede tener varios; entran en las descargas sin conexión."
        summary={count(podcasts, "pódcast", "pódcast")}
        paths={["podcasts"]}
        defaultOpen={podcasts > 0}
      >
        <PodcastsEditor podcasts={data.podcasts ?? []} onChange={(podcasts) => set({ podcasts })} />
      </Section>

      <Section
        title="Imágenes"
        description="Fotos, ilustraciones y reconstrucciones de la parada. Solo con autoría, licencia y página de origen."
        summary={`${count(data.gallery.length, "imagen", "imágenes").replace("Ninguno", "Ninguna")}${uncredited ? ` · ${uncredited} sin créditos completos` : ""}`}
        paths={["gallery"]}
      >
        <GalleryEditor gallery={data.gallery} name={data.name || "esta parada"} onChange={(gallery) => set({ gallery })} />
      </Section>

      <Section
        title="Modelos 3D"
        description="Cada modelo lleva un sello de certeza: lo excavado, lo restituido, la hipótesis o la huella de la prospección."
        summary={count(models, "modelo", "modelos")}
        paths={["models"]}
        defaultOpen={models > 0}
      >
        <ModelsEditor models={data.models ?? []} onChange={(models) => set({ models })} />
      </Section>

      <Section
        title="Vídeos"
        description="Entrevistas, piezas explicadas ante su vitrina o imágenes del lugar. Se enlazan por su dirección; no se guardan en las descargas sin conexión."
        summary={count(videos, "vídeo", "vídeos")}
        paths={["videos"]}
        defaultOpen={videos > 0}
      >
        <VideosEditor videos={data.videos ?? []} onChange={(videos) => set({ videos })} />
      </Section>

      <Section
        title="Panorámicas 360°"
        description="Imágenes fijas en 360°: fotografías del lugar o el interior de una reconstrucción, que lleva su sello de certeza. Entran en las descargas sin conexión."
        summary={count(panoramas, "panorámica", "panorámicas").replace("Ninguno", "Ninguna")}
        paths={["panoramas"]}
        defaultOpen={panoramas > 0}
      >
        <PanoramasEditor panoramas={data.panoramas ?? []} onChange={(panoramas) => set({ panoramas })} />
      </Section>

      <Section
        title="Vídeos 360°"
        description="Grabaciones en 360° de la parada. Se preparan con el guion de vídeo 360 y se enlazan por su dirección; no se guardan en las descargas sin conexión."
        summary={count(videos360, "vídeo", "vídeos")}
        paths={["videos360"]}
        defaultOpen={videos360 > 0}
      >
        <Videos360Editor videos={data.videos360 ?? []} onChange={(videos360) => set({ videos360 })} />
      </Section>
    </>
  );
}
