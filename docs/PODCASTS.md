# Pódcast de parada

Además de su locución, una parada puede llevar uno o varios pódcast: piezas más largas, como una entrevista. En la ficha del lugar y en el recorrido guiado aparecen en la sección «Pódcast», antes de los modelos 3D. Cada uno es una tarjeta con su nombre, una descripción breve y el mismo reproductor que la locución.

## Cómo se oye

- Nada suena solo: el visitante pulsa «Escuchar». Solo suena un reproductor a la vez, así que al empezar un pódcast se pausa la locución, y al revés.
- La transcripción se despliega bajo el reproductor, con el crédito.
- Pesan poco (un minuto a 160 kb/s, algo más de 1 MB): **sí entran en la descarga sin conexión**.
- El modo coche no los reproduce: allí suenan los tramos y la locución de cada parada (`docs/MODO-COCHE.md`).

Código: `web/src/components/tour/StopPodcasts.tsx`, sobre `AudioPlayer.tsx`. El tipo es `StopPodcast` en `domain/types.ts`.

## Qué exige el gestor

- La transcripción completa (al menos 40 caracteres): la leen quienes no pueden oírlo.
- Avisa si falta el crédito.
- Como mucho, ocho pódcast por parada.

## Preparar el audio

MP3 mono a 128-160 kb/s, con el volumen igualado al de las locuciones (unos −17 LUFS), para que no haya saltos entre la locución y el pódcast de la misma parada.

## Enlazarlo a su parada

En `contenidos/ruta.json`, dentro de la parada:

```json
"podcasts": [
  {
    "file": "podcast-vega-baja-vitrina-rojas.mp3",
    "name": "La vitrina de la Vega Baja, por Juan Manuel Rojas",
    "text": "El arqueólogo Juan Manuel Rojas explica las piezas de la vitrina.",
    "transcript": "Nos encontramos ante la vitrina que condensa…",
    "credit": "Entrevista a Juan Manuel Rojas. Grabación: …"
  }
]
```

- `file` es un archivo de `contenidos/podcast/`. La duración se mide sola. `--copiar-medios` lo copia a `web/public/media/podcast`.
- Un pódcast sin archivo o sin transcripción no se importa. El informe lo lista en «Pódcast».

También se pueden añadir o corregir a mano en `/admin`, en la ficha de la parada, sección «Pódcast».
