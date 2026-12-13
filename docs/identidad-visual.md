# Identidad visual «caliza»

Este documento traslada a la app la guía de diseño del proyecto: «Visigodos / Identidad digital» (Dirección artística, propuesta 01, diciembre de 2026). Es un PDF de seis páginas que **no está en el repo**, porque tiene fotos de terceros. La guía advierte que la paleta, los patrones y la composición son interpretaciones de diseño actuales, no reconstrucciones cromáticas ni símbolos oficiales del reino visigodo.

Dónde está cada cosa:
- **Tokens:** `web/src/app/globals.css`.
- **Contrastes:** los comprueba `web/src/app/palette.test.ts`.
- **Reglas de tipografía y de radios:** las exige `web/src/components/design-tokens.test.ts`.
- **Roseta:** las clases `rosette` y `rosette-band` de `web/src/app/globals.css`.

## 1. Paleta (modo claro, el principal)

| Nombre en la guía | Hex | Token | Uso en la app |
|---|---|---|---|
| Caliza | `#F6F3ED` | `--ivory` | Fondo de la página |
| Marfil | `#FFFDF9` | `--surface` | Tarjetas, hojas y lectura; texto sobre granate (`--on-primary`) |
| Piedra | `#EDE6D8` | `--surface-muted` | Rellenos suaves, estados al pasar, fondo de las imágenes que faltan |
| Granate | `#742E36` | `--primary`, `--accent`, `--granate`, `--cenefa` | Marca (logo), acciones principales, selección, texto de acento (etiquetas), banda del pie |
| Carbón | `#252722` | `--ink` | Texto |
| Oro antiguo | `#B59A60` | `--oro` | **Solo ornamento**: las rosetas del pie |
| Verde vítreo | `#3E594C` | `--ok` | La guía lo destina a categorías y mapas. En la app es el estado «correcto», siempre con su símbolo y su texto |
| Azul mineral | `#354B65` | — | La guía lo reserva para enlaces secundarios. Hoy no se usa |

Derivados de la paleta:

| Token | Hex | De dónde sale | Uso |
|---|---|---|---|
| `--stone` | `#D9D0BF` | Piedra oscurecida | Separadores (decorativos, 1,4:1) |
| `--ink-muted` | `#4A4C45` | Carbón aclarado | Texto secundario; contorno de campos y controles (`--field-border`) |
| `--primary-hover` | `#5C232A` | Granate oscurecido | Botón principal al pasar |
| `--accent-soft` | `#F3E7E5` | Granate muy claro | Relleno del logo, «Deshacer» sobre el aviso oscuro |
| `--ok-soft` | `#E6EDE9` | Verde vítreo muy claro | Caja de un aviso correcto |
| `--warn`, `--warn-soft` | `#8A5300`, `#F8EFDF` | — | Avisos. La guía no trae colores de estado: se conserva el ámbar de antes, que no es el oro |
| `--danger` | `#9B2C2C` | — | Errores. Siempre van con «✕» y texto, así no se distinguen del granate solo por el color |

La guía da una distribución orientativa: 85 % de superficies claras, 8 % de granate, 5 % de carbón y 2 % de oro. Los colores secundarios, solo cuando aportan significado.

## 2. Oscuro y alto contraste, derivados de la misma paleta

| Token | Oscuro | Cómo se deriva |
|---|---|---|
| `--ivory` | `#1A1B18` | Carbón oscurecido |
| `--surface` | `#252722` | Carbón |
| `--surface-muted` | `#30322C` | Carbón aclarado |
| `--stone` | `#464840` | Carbón aclarado (separadores) |
| `--ink` | `#F6F3ED` | Caliza |
| `--ink-muted` | `#CFC7B8` | Piedra oscurecida |
| `--primary`, `--accent`, `--granate` | `#D8AEB0` | Granate claro y apagado, del mismo tono, con texto carbón encima |
| `--primary-hover` | `#E4C3C4` | Más claro, al pasar |
| `--on-primary` | `#252722` | Carbón |
| `--accent-soft` | `#3A2A2C` | Granate muy oscuro |
| `--cenefa` | `#4B2228` | Granate oscurecido (banda del pie) |
| `--ok`, `--ok-soft` | `#9CC0AD`, `#1F2A24` | Verde vítreo claro y oscuro |
| `--warn`, `--danger` | `#E0A560`, `#F19999` | Los de antes |
| `--oro` | `#B59A60` | El mismo |

**Por qué el granate oscuro es claro:** sobre el fondo oscuro, ningún granate da a la vez 7:1 con texto marfil encima y 3:1 como borde de selección, porque las dos condiciones piden luminancias opuestas. Por eso en oscuro el granate es claro y lleva texto carbón.

**Alto contraste:** usa el mismo mecanismo de antes. El texto secundario, las etiquetas, las palabras de estado y los contornos toman la tinta del modo, y el granate de las acciones se queda. El modo y el contraste solo eligen entre estos colores (`state/appearance.ts`, sin cambios).

## 3. Tipografía

- **Lato** para navegación, controles y lectura, en 400 y 700. Lato no tiene 500 ni 600: `font-medium` se ve en 400 y `font-semibold` en 700.
- **Noto Serif Display** para los títulos, en 400.
- **La serif, solo en títulos de 22 px o más** (`text-title` y mayores):
  - el nombre «Ruta Visigoda» de las barras va a 22 px;
  - en Lato van el nombre de las tarjetas de lugar, los títulos de los relatos, el monograma «RV» del asistente y «Gestor de contenidos»;
  - el test de tokens lo exige.
- **Carga:** con `next/font/google`, que las descarga al compilar y las sirve desde el propio sitio, solo con el subconjunto latino. Se precargan 3 archivos, 42,5 kB en total; Montserrat y Playfair Display ocupaban 73 kB.
- **Tamaños:** la escala no cambia (13, 15, 17, 20, 22, 32, 40 y 56 px). Ya encaja con la guía:
  - títulos de 32–40 px en el teléfono y de 48–64 px en escritorio (la portada usa 56);
  - texto de 16–18 px, con una interlínea de alrededor de 1,5 (17/26).

## 4. Forma

- **Radios:**
  - 4 px en campos, botones, chips y sellos (`rounded-field`, `rounded-control`);
  - 8 px en tarjetas y hojas (`rounded-card`, `rounded-sheet`).
- **`rounded-full`** queda solo para los círculos: puntos, botones de solo ícono, marcadores del mapa, interruptores y barras de progreso. Nunca para una píldora con texto, y el test de tokens lo exige.
- **Contenedor:** 1200 px (`max-w-wide`).
- **Márgenes:** 16 px en el teléfono y 40 px en escritorio. La guía pide 24–64 px; en el teléfono se mantienen los 16 px de la etapa A, para que todo entre desde 320 px.
- **Fondos lisos,** sin sombras salvo en lo que flota (hojas y avisos, `shadow-overlay`).

## 5. La roseta cuadrifolia

Es el único ornamento: un círculo con cuatro pétalos apuntados que van del centro al borde, cada uno con otro más chico dentro. De los tres patrones de la guía se usa solo el A, «Roseta cuadrifolia», porque la guía recomienda elegir uno. No se usan las celdillas romboidales ni los círculos secantes.

| Dónde | Cómo |
|---|---|
| **Pie de página** (todas las pantallas que lo tienen) | Banda granate (granate oscuro en modo oscuro) de 40 px de alto, con rosetas de oro antiguo de 24 px unidas por un pequeño rombo; la guía pide 16–32 px. Abre el pie, así no queda pegada a la barra inferior fija del teléfono |
| **Imágenes que faltan** | Fondo piedra y la roseta en granate al 30 %, a la mitad del alto del marco (hasta 128 px). Sigue el rótulo «Imagen provisional de …» para lectores de pantalla |

Reglas:
- Siempre fuera del árbol de accesibilidad (seudoelementos sin texto, equivalentes a `aria-hidden`).
- Nunca en las barras fijas.
- Nunca con significado.
- Trazo fino de 1 px y sin sombras.

Implementación:
Las dos son un SVG usado como máscara CSS, así toman el color de un token y no viajan en el JavaScript de la página (como componente React, la roseta subía unos 300 bytes gzip el JS de todas las rutas):
- **La cenefa** (`.rosette-band`, en el `footer`) se dibuja con dos seudoelementos: `::before` es la banda granate y `::after` es una pieza de 24 × 24 px de oro repetida a lo largo de la línea. El contenido del pie empieza debajo.
- **La roseta suelta** (`.rosette`, en el marco de una imagen que falta) es un `::before` en granate al 30 %, debajo del rótulo, a la mitad del alto del marco y hasta 128 px. Su trazo es de 1 px a cualquier tamaño (`vector-effect: non-scaling-stroke`).
- **Fuera del árbol de accesibilidad:** los seudoelementos sin texto no se leen, así que hacen el papel de `aria-hidden` sin marcado extra.

## 6. Reglas de uso

- **El oro, solo como ornamento:** nunca en texto, contornos de campos, foco ni íconos con significado. Sobre caliza da 2,4:1, y la guía lo dice: «No utilizar oro para texto pequeño sobre caliza».
- **El foco:** un contorno de 2 px en tinta, en todos los modos.
- **El logo:** conserva su forma y toma el granate de la marca (antes, el dorado oscuro de `--accent`). Los íconos de la app instalada (`public/icons`) no cambian.
- **El nombre «Ruta Visigoda»:** no cambia; solo pasa a la serif de 22 px.
- **Las etiquetas (`eyebrow`):** van en granate, con su texto tal cual. La guía las pone en mayúsculas, pero la app no usa versalitas (etapa A).

## 7. Tabla de contrastes

La comprueba `web/src/app/palette.test.ts` sobre `globals.css`. Un cambio de color que baje un par de su mínimo hace fallar `npm test`.

| Qué | Par de tokens | Mínimo | Claro | Oscuro |
|---|---|---:|---:|---:|
| Texto de lectura sobre la página | `ink` sobre `ivory` | 7:1 | 13,6:1 | 15,6:1 |
| Texto de lectura sobre tarjetas | `ink` sobre `surface` | 7:1 | 14,8:1 | 13,6:1 |
| Texto sobre piedra | `ink` sobre `surface-muted` | 7:1 | 12,1:1 | 11,7:1 |
| Texto secundario sobre la página | `ink-muted` sobre `ivory` | 7:1 | 7,9:1 | 10,3:1 |
| Texto secundario sobre tarjetas | `ink-muted` sobre `surface` | 7:1 | 8,6:1 | 9,0:1 |
| Texto secundario sobre piedra | `ink-muted` sobre `surface-muted` | 7:1 | 7,0:1 | 7,7:1 |
| Granate como texto sobre la página | `accent` sobre `ivory` | 7:1 | 8,7:1 | 8,7:1 |
| Granate como texto sobre tarjetas | `accent` sobre `surface` | 7:1 | 9,5:1 | 7,6:1 |
| Texto de los botones principales | `on-primary` sobre `primary` | 7:1 | 9,5:1 | 7,6:1 |
| El mismo, al pasar | `on-primary` sobre `primary-hover` | 7:1 | 12,0:1 | 9,3:1 |
| Selección y botón principal sobre la página | `primary` sobre `ivory` | 3:1 | 8,7:1 | 8,7:1 |
| Selección sobre tarjetas | `primary` sobre `surface` | 3:1 | 9,5:1 | 7,6:1 |
| Contorno de campos y controles | `field-border` sobre `ivory` | 3:1 | 7,9:1 | 10,3:1 |
| Contorno de campos sobre tarjetas | `field-border` sobre `surface` | 3:1 | 8,6:1 | 9,0:1 |
| Texto de un aviso | `ink` sobre `warn-soft` | 7:1 | 13,2:1 | 14,1:1 |
| Texto de un aviso correcto | `ink` sobre `ok-soft` | 7:1 | 12,7:1 | 13,4:1 |
| Palabra de aviso | `warn` sobre `ivory` | 4,5:1 | 5,7:1 | 8,0:1 |
| Palabra de aviso en su caja | `warn` sobre `warn-soft` | 4,5:1 | 5,5:1 | 7,2:1 |
| Palabra de error | `danger` sobre `ivory` | 4,5:1 | 6,8:1 | 8,0:1 |
| Palabra de error sobre tarjetas | `danger` sobre `surface` | 4,5:1 | 7,4:1 | 7,0:1 |
| Palabra de correcto | `ok` sobre `ivory` | 4,5:1 | 6,9:1 | 8,7:1 |
| Palabra de correcto en su caja | `ok` sobre `ok-soft` | 4,5:1 | 6,4:1 | 7,5:1 |

**Ornamento:** no tiene mínimo, porque no lleva texto ni significado. El oro da 2,4:1 sobre caliza, y sobre la banda del pie 3,6:1 en claro y 5,0:1 en oscuro.

**Palabras de estado** (aviso, error, correcto): cumplen AA y nunca van solas. Siempre llevan su símbolo, y el texto del aviso va en tinta (AAA).
