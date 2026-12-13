# Traducciones del contenido

La interfaz se traduce con catálogos de mensajes (docs/adr/0001-internacionalizacion.md). Este documento trata del **contenido**: fichas, afirmaciones, relatos, rutas, paradas, piezas, servicios y portada. El español es el original; cada registro puede llevar una traducción por idioma (`translations`), que la app muestra solo si está completa y se hizo a partir del texto español actual. Si no, el registro sale en español con la nota «no traducido».

Se traduce solo el texto (`translatablePaths` en `web/src/domain/content-i18n.ts`): los campos de `TRANSLATABLE_FIELDS` (en las fichas también la categoría), las transcripciones de las locuciones de parada y de los tramos de ruta (`audio.transcript`, `legs.N.audio.transcript`), los nombres, descripciones, transcripciones y textos alternativos de pódcasts, vídeos, vídeos 360° y panorámicas, y en la portada el nombre de la región y las indicaciones de las zonas. Nivel de evidencia, fuentes, atribuciones, horarios, enlaces e ids salen siempre del registro español: una traducción no puede cambiar en qué se apoya una afirmación.

## Cómo se traduce gastando pocos tokens

1. `cd web && npx tsx scripts/importar-contenidos.ts` deja `contenidos/salida/catalogo.json` (el contenido en español).
   Con `--publicado` (en `estado`, `extraer` y `unir`) se trabaja sobre la última versión publicada en Supabase en lugar de ese archivo; basta la clave publicable de `web/.env.local`.
2. `npx tsx scripts/traducciones.ts estado` cuenta lo traducible y lo pendiente por idioma.
3. `npx tsx scripts/traducciones.ts extraer <idioma|todos>` escribe solo lo pendiente, en trozos de unos 12 000 caracteres: `contenidos/traducciones/trabajo/<idioma>-<n>.json`.
4. Quien traduce (una persona o un modelo pequeño) lee un trozo y escribe `<idioma>-<n>.out.json` con la misma estructura y los valores traducidos. No necesita leer código.
5. `npx tsx scripts/traducciones.ts unir` comprueba cada entrada con las mismas reglas que la app (todos los campos, listas del mismo largo, sin textos vacíos), la sella con la huella del texto español y la guarda en `web/src/data/translations/<idioma>.json`. Lo que no pasa la comprobación se descarta y se informa.
6. La app incorpora esos archivos sola al catálogo publicado (`web/src/data/translation-overlay.ts`), como **traducción automática** (`machine: true`): solo donde la huella coincide con el texto español publicado, y nunca encima de una traducción que ya trae el registro (la revisada en el gestor manda). El importador (`importar-contenidos.ts`) también los incorpora a los registros que sube «en revisión». Cambiar un texto en español deja caducada su traducción (se vuelve a pedir con `extraer`).

## Audio, vídeo y lectura en voz alta

- Las grabaciones siguen en español. Si la página está en otro idioma, el reproductor lo dice («Grabación en español · transcripción traducida automáticamente») y la transcripción se muestra traducida; si no hay traducción, la transcripción sale en español, marcada `lang="es"`.
- Arriba a la derecha de cada transcripción, «Leer en voz alta» la lee con la voz del navegador en el idioma del texto. El botón solo aparece si el dispositivo tiene una voz de ese idioma, para no leer un texto con la voz de otro. Solo suena un audio a la vez (`web/src/lib/audio-focus.ts`): empezar una grabación para la lectura y al revés.

## Reglas

- Nada se traduce sin que se vea: la app muestra una nota de traducción automática y el original en español sigue siendo la referencia.
- Un revisor del idioma puede corregir una traducción en el gestor (`/admin`) y quitar la marca de automática al aprobarla.
- Los nombres propios y los títulos de las fuentes no se traducen.
- Las páginas legales no entran aquí (docs/LEGAL.md, «Idiomas»). La frase de la subvención («Actividad subvencionada por el Ministerio de Cultura») y el título del proyecto se muestran siempre en español: la convocatoria exige ese texto exacto. La presentación de Urbs Regia en el pie se traduce en los catálogos de la interfaz (`legal`, `footer.validatorSummary`/`footer.validatorRole`).
