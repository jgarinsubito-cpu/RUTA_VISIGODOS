# Vídeos de parada

Una parada puede llevar vídeos corrientes: una entrevista, una pieza explicada ante su vitrina o imágenes del lugar. En la ficha del lugar y en el recorrido guiado aparecen en la sección «En vídeo», después de los modelos 3D y antes de las panorámicas y los vídeos 360°. Cada vídeo es una tarjeta con su nombre, su duración, una descripción y su crédito.

## Cómo se ve

- El vídeo no se descarga hasta que el visitante pulsa «Ver el vídeo». Se abre en el reproductor del navegador, con sus mandos, subtítulos y pantalla completa.
- Si lleva subtítulos (WebVTT), salen activados. Si lleva transcripción, se despliega con «Leer la transcripción».
- Los vídeos se ven en streaming. **No entran en la descarga sin conexión**; la app lo avisa.

Código: `web/src/components/tour/StopVideos.tsx`. El tipo es `StopVideo` en `domain/types.ts`.

## Qué exige el gestor

- Una descripción de al menos 40 caracteres: qué se ve y quién habla.
- Avisa si falta el crédito.
- Avisa si no hay ni subtítulos ni transcripción.
- Como mucho, ocho vídeos por parada.

## Preparar un vídeo

MP4 con H.264 y AAC, que es lo que reproducen todos los móviles. Para una entrevista basta 1280×720 a unos 2 Mb/s: un minuto pesa unos 15 MB.

```bash
ffmpeg -i original.mp4 -vf "scale=-2:720" -c:v libx264 -preset slow -b:v 2M -maxrate 2.5M -bufsize 5M \
  -c:a aac -b:a 128k -movflags +faststart rojas-hallazgo.mp4
ffmpeg -ss 3 -i rojas-hallazgo.mp4 -frames:v 1 -q:v 3 rojas-hallazgo.jpg   # portada
```

`-movflags +faststart` permite empezar a ver el vídeo antes de que termine de bajar.

## Enlazarlo a su parada

En `contenidos/ruta.json`, dentro de la parada:

```json
"videos": [
  {
    "file": "rojas-hallazgo.mp4",
    "poster": "rojas-hallazgo.jpg",
    "name": "Cómo apareció el tesoro",
    "text": "El arqueólogo Juan Manuel Rojas cuenta ante la cámara el hallazgo de 1858 y la venta de las coronas.",
    "duration": 260,
    "captions": "rojas-hallazgo.vtt",
    "transcript": "Las coronas se encontraron de una manera casual…",
    "credit": "Grabación: …"
  }
]
```

- `file`, `poster` y `captions` son archivos de `contenidos/video/`. `--copiar-medios` los copia a `web/public/media/video`.
- En lugar de `file` se puede poner `url`, con la dirección `https://` del vídeo en un servidor de vídeo o un almacenamiento con CDN. Es lo recomendable en producción (ver «Dónde alojarlos» en `docs/VIDEO360.md`).
- `duration`, en segundos.
- Un vídeo sin archivo, sin descripción o sin duración no se importa. El informe lo lista en «Vídeos de parada».

También se pueden añadir o corregir a mano en `/admin`, en la ficha de la parada, sección «Vídeos».
