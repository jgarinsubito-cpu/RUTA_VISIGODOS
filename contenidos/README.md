# Contenidos de la Ruta Visigoda

Esta carpeta lleva los contenidos definitivos (recorridos, paradas, relatos, locuciones, fotos, ilustraciones y modelos 3D) al gestor de contenidos de la app. El script nunca publica: todo entra **en revisión**, y solo un validador lo publica desde `/admin`.

## Qué hay aquí

| Archivo | Quién lo edita | Para qué |
| --- | --- | --- |
| `config-importacion.json` | Contenidos | Datos de cada recorrido (nombre, resumen, transporte, temas) y ajustes por parada (visigoda o no, tipo, localidad). Lo marcado con «revisar» está por confirmar. |
| `creditos-imagenes.csv` | Contenidos | Autor y licencia de cada imagen, y la URL de origen (`https://…`) si procede de una página pública como Wikimedia Commons. Las imágenes propias o cedidas al proyecto dejan `url_fuente` vacía. Sin autor y licencia, la imagen no se publica. Se crea a partir de `salida/creditos-imagenes.plantilla.csv`. |
| `afirmaciones.json` | Se genera con `afirmaciones_fuente.py`; lo actualiza `aplicar_validacion.py` | Afirmaciones de cada parada con nivel D/I/H/T, fuente y estado (`borrador`, `validada`, `pendiente-fuente`). Solo las validadas entran en el gestor. Sin ellas, el relato no entra como historia (el gestor exige que cada historia cite al menos una). |
| `afirmaciones_fuente.py` | Contenidos | Borrador de las afirmaciones, casadas con las fichas maestras (FM-01, FM-02, FM-03) y las fichas de la Ruta 1. |
| `tabla_validacion.py`, `aplicar_validacion.py` | Contenidos | Generan la tabla de validación en Excel para Rojas / Urbs Regia y aplican sus decisiones a `afirmaciones.json`. |
| `3d/` | Contenidos | Modelos 3D que viven en el repositorio: las reconstrucciones de la basílica, el hospital de peregrinos y el edificio del manantial de Guarrazar, comprimidas con meshopt, y las seis maquetas esquemáticas del 4/11 (conjunto, planta y restitución del hospital, sector e hipótesis del manantial, huella del Área 5), sin comprimir. El importador los busca aquí antes que en `3d/` de `--origen`. |
| `360/` | Contenidos | Panorámicas 360° (imagen fija, 2:1) que viven en el repositorio, como el interior de la basílica de Guarrazar. Se declaran en `panoramas360` de cada parada de `ruta.json`. |
| `salida/` | El script | `catalogo.json` (versión completa), `registros.json` (filas para el gestor), `extensiones.json` (audio, galería y 3D, para la futura entidad Parada), `informe.md` y la plantilla de créditos. |

Formato de `afirmaciones.json`:

```json
[
  {
    "id": "claim-guarrazar-basilica-tres-naves",
    "parada": "guarrazar-2",
    "texto": "La basílica tenía tres naves.",
    "nivel": "D",
    "fuente": { "titulo": "Autor, título", "pagina": "12" },
    "palabrasClave": ["basilica", "naves"]
  }
]
```

`nivel` es D (documentado), I (interpretación, con `atribucion`), H (hipótesis) o T (tradición). `parada` es el identificador de la parada en el prototipo (`guarrazar-2`, `vegabaja-4`…). Las palabras clave van en minúsculas y sin tildes.

## Circuito de validación de afirmaciones

```bash
python3 afirmaciones_fuente.py                          # borrador → afirmaciones.json
python3 tabla_validacion.py <carpeta del prototipo> Validacion.xlsx   # tabla para Rojas
# … Rojas y Urbs Regia rellenan las columnas amarillas …
python3 aplicar_validacion.py Validacion.xlsx --validador "J. M. Rojas"
```

Después se vuelve a ejecutar el importador.

Para enseñar la plataforma completa antes de que termine la validación, `--pendientes-de-validacion` importa también las afirmaciones no validadas, marcadas: la app las muestra con la etiqueta «Pendiente de validación» en la ficha, en el recorrido y en las fuentes del asistente. Admite `--subir`. Al validarlas y volver a importar con `--actualizar`, la etiqueta desaparece. Para ver cómo quedaría todo con los borradores, `--incluir-borradores` (nunca junto con `--subir`).

## Dónde se editan los textos

La web app es la fuente de los contenidos. Los textos de recorridos y paradas (nombres, títulos, relatos, guiones) están en `ruta.json`, junto a la configuración, y se corrigen ahí; el prototipo ya no se edita. Del prototipo solo se toman los medios (`img/`, `audio/`, `3d/`), con `--origen`.

Cuando se corrige un relato que tiene locución, se marca la parada con `"audioPendiente": true`: el importador deja fuera la locución antigua, que ya no coincide, y la lista en el informe. Al regrabarla, se pone el archivo nuevo en `audio/` con el mismo nombre y se quita la marca.

Una vez subidos al gestor (`/admin`), los cambios de contenido se hacen en el gestor, con revisión y validación (docs/ADMIN.md).

## Cómo se usa

Desde `web/`:

```bash
# 1. Comprobar y generar la salida (no toca nada más)
npx tsx scripts/importar-contenidos.ts --origen <carpeta de medios del prototipo, con img/, audio/, 3d/>

# 2. Leer contenidos/salida/informe.md y corregir lo que haga falta

# 3. Copiar fotos, audios y modelos a web/public
npx tsx scripts/importar-contenidos.ts --origen <carpeta> --copiar-medios

# 3b. Vídeos 360°: prepararlos y enlazarlos (docs/VIDEO360.md)
npx tsx scripts/preparar-360.ts --origen <originales> --salida <preparados>
npx tsx scripts/importar-contenidos.ts --origen <carpeta> --videos360 <preparados> --copiar-medios

# 4. Subir al gestor, en revisión (cuenta de editor o validador)
NEXT_PUBLIC_SUPABASE_URL=… NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=… GESTOR_EMAIL=… GESTOR_PASSWORD=… \
  npx tsx scripts/importar-contenidos.ts --origen <carpeta> --subir
```

`--subir` solo crea los registros que no existen. Con `--actualizar` también reemplaza los existentes, que vuelven a revisión. Si el informe tiene errores, no se sube nada.

### Medios en producción: `--subir-medios`

En producción los medios no van con la app (`web/public` está fuera de git): se suben al almacén del gestor. Añade `--subir-medios` a la orden de subida:

```bash
NEXT_PUBLIC_SUPABASE_URL=… NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=… GESTOR_EMAIL=… GESTOR_PASSWORD=… \
  npx tsx scripts/importar-contenidos.ts --origen <carpeta> --subir --subir-medios
```

- Sube lo que enlazan los registros: fotos y mapas ilustrados (`place-images`), locuciones (`stop-audio`), modelos 3D (`stop-models`) y, con `--videos360`, los vídeos 360° que van con la app (`stop-videos`). Los registros entran con la dirección pública de cada medio en vez de `/media/…` e `/images/…`.
- Se puede repetir: lo que ya está subido con el mismo tamaño no se vuelve a subir, y lo que ha cambiado (una locución regrabada con el mismo nombre) se reemplaza.
- Si los registros ya se subieron sin medios, añade `--actualizar` para que tomen las direcciones nuevas; vuelven a revisión.
- Las fotos de piezas sin permiso del museo no se suben: el almacén es público. Cuando el permiso conste como «concedido» en `piezas.json`, se suben en la siguiente pasada.
- Si un medio falta o pesa más de lo que admite su almacén (5 MB las fotos, 30 MB los audios, 50 MB los modelos), no se sube nada y la orden dice cuál.
- Los vídeos 360° necesitan la migración `20261202120000_stop_videos.sql` y, por su tamaño, un plan de pago de Supabase (docs/VIDEO360.md).

## Cómo se convierte cada cosa

- Un recorrido de tipo **visita** (Guarrazar, Vega Baja, Concilios) es **un lugar con varias paradas** (`lugares` en la configuración); en la app tiene su visita guiada. Concilios es «interior»: se avanza a mano.
- Un recorrido de tipo **ruta** (urbana, Ruta 1) es una ruta entre lugares: cada parada crea su lugar, salvo que la configuración la asigne a uno existente con `lugar` (entonces es «solo en rutas»: El agua de Guarrazar va al yacimiento; Guadamur, al castillo).
- Cada parada lleva su locución con la transcripción (el guion; si no hay guion, el audio es el relato leído y se etiqueta «Relato en audio») y su galería (solo imágenes con créditos).
- El primer párrafo del relato es la descripción del lugar. El relato completo entra como historia de la parada cuando tiene afirmaciones validadas; si pasa de 1.500 caracteres, se divide en varias historias.
- El tiempo de visita suma las locuciones de sus paradas.
- Los modelos 3D, las figuras y el mapa ilustrado quedan en `extensiones.json` hasta que el modelo los admita.
- `--copiar-medios` copia fotos y audios a `web/public` (unos 60 MB, fuera de git), para trabajar en local. En producción se suben al almacén del gestor con `--subir-medios`.
- Horarios y accesibilidad quedan «sin verificar» hasta que producción los compruebe.
- Las coordenadas son aproximadas salvo las de «toma de campo». Las paradas sin coordenada usan el centro de su recorrido y salen en el informe.

## Datos de visita (horario, dirección, web oficial)

Van en `visita` de `config-importacion.json`, por la dirección del lugar en la web (por ejemplo `museo-de-santa-cruz`). Un horario solo se importa como verificado si lleva `comprobado` (la fecha en que se miró la fuente oficial) y un horario semanal o `siempreAbierto`. Sin eso, el lugar sigue «Sin verificar» y solo cambia la nota. El horario es semanal: los cambios de temporada y los festivos se escriben en `nota`. Cada entrada anota su `fuente`.
