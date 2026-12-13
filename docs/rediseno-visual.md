# Rediseño visual de Ruta Visigoda — Fase 1: auditoría y propuesta

- **Repo:** visigoths-app · **rama:** `feat/rediseno-visual` (sale de `preview/ruta-completa`, base `4c78bc2`).
- **Fecha:** 9 de diciembre de 2026.
- **Estado:** propuesta aprobada el 9 de diciembre de 2026, con las decisiones registradas en 4.6. Etapa 1 hecha (`25a7632`). Las etapas 2 a 9 se hicieron juntas como **etapa A** (apartado 9). Después vinieron el gestor (**etapa B**, rama `feat/rediseno-admin`, apartado 10) y la identidad visual «caliza» (**etapa C**, rama `feat/identidad-caliza`, apartado 11). Las etapas A y B se aprobaron el 9 de diciembre de 2026, y la C, ese mismo día, por el PO: deja de ser solo para presentar y se unió a `feat/carga-previo` para ir a `main` con ella (apartado 13).
- **Prioridad (aclarada el 9 de diciembre de 2026): la app es para el teléfono.** El diseño se piensa a 390×844, 360×800 y 375×667; el escritorio es una adaptación que tiene que seguir funcionando, pero no manda (principio 0 en 4.1, pantallas de referencia en 4.1.1).

## 0. Resumen

**Primero el teléfono.** Todo se decide a 390×844 y se comprueba a 360×800 y a 375×667, que es la pantalla más baja. Desde 320 px no se rompe nada, y 1440 queda solo como control de que el escritorio no empeoró. En 375×667, lo fijo (barra superior, pestañas, barra de la visita, «Guardar / Añadir a mi viaje») no pasa de un cuarto del alto. Hoy ya hay un desborde: a 320 px, la home y la ruta miden 362 px de ancho por la tarjeta de lugar (problema 24).

1. **La barra fija «Guardar / Añadir a mi viaje» tapa los controles de los visores 360° y 3D** en el teléfono, porque queda pegada sobre la franja inferior del visor, que es donde están sus botones. Es el problema más grave para el uso en el campo. Arreglo: la barra deja de ser fija fuera de la cabecera de la ficha, y los controles del visor pasan debajo del lienzo.
2. **El texto es chico para este público.** La lectura está en 15 px, y hay 417 usos de 14 px, 185 de 12 px y 25 de 11 px (la barra inferior entre ellos). Propuesta: lectura a 17 px con interlineado de 1,5, mínimo de 13 px solo para rótulos de navegación y sellos, y renglones de unos 68 caracteres.
3. **En la visita guiada, «Anterior / Siguiente parada» están al final de cada parada,** después del texto, los visores y la galería. Propuesta: una barra fija al alcance del pulgar con «Parada X de Y» y los dos botones.
4. **Los bordes de los campos tienen un contraste de 1,38:1** (el token `stone`), por debajo del 3:1 que pide WCAG 1.4.11 para identificar un control. Se arregla con un color que ya existe (`ink-muted`, 8:1).
5. **La home a 390 px mide 12.593 px, unas 15 pantallas.** Hay 20 tarjetas con foto 4:3 a todo el ancho, muchas sin foto. En el teléfono pasan a filas compactas, que ocupan cerca de un tercio.
6. **Shell alineado con Descubrí:** barra lateral fija de 256 px, barra superior de 56 px con logo y «Menú» en el teléfono (hoy no hay ni marca ni menú), barra inferior de 5 destinos con texto más grande y hoja de utilidades que atrapa el foco.
7. **Rendimiento:** cada ruta carga hoy entre 366 y 401 kB gzip de JS (1,3 a 1,4 MB sin comprimir). El rediseño visual por sí solo puede mantenerlo o bajarlo apenas. El recorte grande (unos 150 kB gzip, cerca del 40 %) está en tres piezas que no son visuales (zod completo en el cliente, supabase-js en todas las rutas y el catálogo de demo empaquetado) y tocan `state/` y `data/`, así que va después, en una rama aparte (D6, apartado 8).
8. **Las decisiones están tomadas** (apartado 4.6).

## 1. Cómo se midió

- **Capturas:** PNG en `~/Documents/visigodos-rediseno/shots/antes/`, fuera del repo, junto con los scripts y los resultados de la línea base. Están a 390×844, 360×800 y 375×667 (móvil, táctil) y a 1440×900 como control del escritorio, en claro y oscuro, con movimiento reducido y sin service worker. Las de 360×800 y 375×667 se sumaron el 9 de diciembre, con la build de `35402ab` (mismo código que `4c78bc2`). Nombre: `<pantalla>-<ancho>-<modo>.png`, y las que terminan en `-full` son de página entera. El script (`shots.py`, en la misma carpeta) sigue los flujos de [web/scripts/smoke.py](../web/scripts/smoke.py), que es el de la skill `app-smoke-test`, pero escribe fuera del repo y suma el modo oscuro. En el gestor solo navegué con la cuenta de `.env.local`: la captura de ficha es el formulario «Nuevo lugar» vacío, y no guardé nada.
- **Rendimiento:** Next 16 quitó «First Load JS» de `next build` (lo dice [la guía de migración](../web/node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md)). Lo medí de dos formas (`perf.py`, resultados en `perf-antes.json`):
  - **A. JS de primera carga por ruta:** los `<script src>` que trae el HTML de cada ruta, medidos en gzip desde `.next/static`. Es la cifra del presupuesto: ninguna ruta puede subirla.
  - **B. Carga inicial real en Chrome:** 390 px, caché fría, sin service worker. Mide los bytes transferidos por tipo y el CLS. El LCP no sirve en localhost.
- **Flujos:** `flows.py` guarda en `flows-antes.json`, para 18 pantallas a 390 y 1440, cada enlace, botón y campo con su nombre accesible y su destino. En la Fase 2 se compara contra esta lista para demostrar que no cambió ninguna ruta, ningún botón ni ningún destino.
- **Contraste:** calculado con la fórmula de WCAG sobre los tokens de [globals.css](../web/src/app/globals.css).
- **Teléfono** (scripts en la misma carpeta):
  - `vertical.py` (en `vertical-antes.json`) suma el alto de lo fijo en cada pantalla: las barras fijas y las pegajosas cuando están pegadas, sin contar dos veces lo que se superpone.
  - `ancho.py` lista lo que se sale del ancho a 320 y 360 px, sin el zoom de móvil que lo esconde.
  - `campos.py` mide el tamaño real de la letra de los campos de texto, porque iOS hace zoom por debajo de 16 px.

## 2. Inventario

### 2.1 Pantallas

| Pantalla | Ruta | Componente principal | Captura |
|---|---|---|---|
| Explorar (home) | `/` | [ExploreHome.tsx](../web/src/components/explore/ExploreHome.tsx) | `01-home-*` |
| Ficha de lugar | `/lugares/[slug]` | [PlacePanel.tsx](../web/src/components/place/PlacePanel.tsx) (`variant="page"`) | `02-lugar-*`, `03-lugar-*` |
| Ficha en hoja (asistente y mapa) | — | [PlaceSheet.tsx](../web/src/components/place/PlaceSheet.tsx) + PlacePanel (`panel`) | — |
| Visita guiada de un lugar | `/lugares/[slug]/visita` | [GuidedTour.tsx](../web/src/components/tour/GuidedTour.tsx) | `04-visita-inicio-*`, `05-visita-parada-*` |
| Rutas | `/rutas` | `app/rutas/page.tsx` | `07-rutas-*` |
| Ruta | `/rutas/[slug]` | `app/rutas/[slug]/page.tsx`, [RouteActions.tsx](../web/src/components/explore/RouteActions.tsx) | `06-ruta-*` |
| Recorrido guiado de una ruta | `/rutas/[slug]/recorrido` | GuidedTour | `06b-recorrido-ruta-*` |
| Modo coche | `/rutas/[slug]/coche` | [DriveMode.tsx](../web/src/components/drive/DriveMode.tsx) | `18-coche-*` |
| Mapa | `/mapa` | [MapView.tsx](../web/src/components/map/MapView.tsx) | `08-mapa-*` |
| Tu guía | `/tu-guia` (antes `/asistente`, que redirige) | [AssistantWorkspace.tsx](../web/src/components/chat/AssistantWorkspace.tsx) | `09-*`, `10-*` |
| Mi viaje | `/mi-viaje` | [TripTimeline.tsx](../web/src/components/trip/TripTimeline.tsx), `tripview/*` | `11-*`, `12-*` |
| Revisión de un cambio | (diálogo) | [ProposalReview.tsx](../web/src/components/trip/ProposalReview.tsx) | `12a-propuesta-*` |
| Guardados | `/guardados` | [SavedSiteItem.tsx](../web/src/components/tripview/SavedSiteItem.tsx) | `13-guardados-*` |
| Planificar | `/planificar` | [ThematicPlanner.tsx](../web/src/components/planner/ThematicPlanner.tsx) | `17-planificar-*` |
| Servicios | `/servicios` | `services/*` | — |
| Cuenta | `/cuenta` | [Preferences.tsx](../web/src/components/account/Preferences.tsx), `AuthForms.tsx` | `15-cuenta-*` |
| Créditos y páginas legales | `/creditos`, `/aviso-legal`… | [LegalPage.tsx](../web/src/components/legal/LegalPage.tsx) | `14-creditos-*` |
| Sin conexión | `/sin-conexion` | [OfflineHome.tsx](../web/src/components/tour/OfflineHome.tsx) | `16-sin-conexion-*` |
| Gestor | `/admin/*` | [AdminShell.tsx](../web/src/components/admin/AdminShell.tsx), [ui.tsx](../web/src/components/admin/ui.tsx), `forms/*` | `19-*` a `22-*` |

### 2.2 Componentes compartidos

| Familia | Archivos | Estado |
|---|---|---|
| Shell | [AppShell.tsx](../web/src/components/shell/AppShell.tsx), [SiteFooter.tsx](../web/src/components/legal/SiteFooter.tsx), `icons.tsx`, `CrownArch.tsx` | En escritorio, barra lateral de 256 px que se contrae a 76. En el teléfono solo hay barra inferior de 5 destinos (56 px, rótulos de 11 px), sin barra superior ni marca. |
| Avisos flotantes | `NoticeToast`, `NearbyAlertCard`, `AdvisoryAlert`, `ProposalReview` | Se montan en el shell, en todas las pantallas. |
| Tarjetas | [SiteCard.tsx](../web/src/components/shared/SiteCard.tsx) (`default`, `compact`), [RouteCard.tsx](../web/src/components/shared/RouteCard.tsx), `PieceCard`, `ServiceCard`, `SavedSiteItem` | `default` es una foto 4:3 a todo el ancho, y `RouteCard` es un mosaico de 9 fotos. |
| Sellos y estados | `DemoBadge`, `EvidenceBadge`, `CertaintyBadge`, `HoursLabel`, `Claim` | El color va con texto (bien), pero los textos de estado están en `warn` u `ok` (AA, no AAA). |
| Imagen | [SiteImage.tsx](../web/src/components/shared/SiteImage.tsx), [Gallery.tsx](../web/src/components/shared/Gallery.tsx), [Carousel.tsx](../web/src/components/shared/Carousel.tsx) | Tienen proporción reservada y lazy por defecto. Usan `priority`, que quedó deprecado en Next 16 (ahora es `preload`). |
| Medios | [AudioPlayer.tsx](../web/src/components/tour/AudioPlayer.tsx), [StopModels.tsx](../web/src/components/tour/StopModels.tsx), [StopPanoramas.tsx](../web/src/components/tour/StopPanoramas.tsx), [StopVideos.tsx](../web/src/components/tour/StopVideos.tsx), [StopVideos360.tsx](../web/src/components/tour/StopVideos360.tsx) | Ya cargan solo cuando se tocan (bien). La portada es un botón suelto, sin marco reservado y sin indicar el peso. |
| Sin conexión | [OfflinePack.tsx](../web/src/components/tour/OfflinePack.tsx), `lib/offline.ts`, `public/sw.js` | El estado de la descarga solo se ve en el inicio de cada visita. |
| Formularios | `admin/ui.tsx` (`inputClass`, `btnPrimary`…), `account/AuthForms.tsx`, `shared/DateTimeFields.tsx` | Controles de 44 px, radio de 12 px y borde `stone` (1,38:1). |

## 3. Problemas, ordenados por impacto para este público y este contexto

Impacto: **A** = impide o complica una tarea en el campo, o incumple WCAG; **M** = cansa, confunde o gasta datos; **B** = pulido.

| # | Imp. | Pantalla | Problema | Por qué importa aquí | Captura | Archivo |
|---|---|---|---|---|---|---|
| 1 | A | Ficha de lugar | La barra fija «Guardar / Añadir a mi viaje» (`sticky bottom-0`, con `backdrop-blur-md`) queda encima de la franja inferior de los visores 360° y 3D, donde están «Mover con el móvil» y «Pantalla completa». | Con una mano y al sol, el botón queda tapado o se toca la barra por error. Además, el blur es un efecto caro. | `03-lugar-visor-360-390-light`, `03-lugar-visor-3d-390-light` | PlacePanel.tsx (`ActionBar`), StopPanoramas.tsx, StopVideos360.tsx |
| 2 | A | Global | Lectura a 15 px (`text-body`); 417 usos de `text-sm` (14 px), 185 de `text-xs` (12 px) y 25 de `text-2xs` (11 px), entre ellos los rótulos de la barra inferior y las etiquetas en mayúsculas. | Adultos mayores, sol y pantalla en movimiento: con menos de 16 px la lectura cuesta mucho. | `01-home-390-light`, `02-lugar-390-light` | globals.css (`@theme`), AppShell.tsx |
| 3 | A | Visita guiada | «Anterior / Siguiente parada» están solo al final de cada parada. «Parada X de Y» está arriba y desaparece al bajar. | Caminando, hay que recorrer toda la parada para avanzar. Se pierde la orientación. | `05-visita-parada-390-light`, `05-visita-parada-final-390-light` | GuidedTour.tsx |
| 4 | A | Global y gestor | El borde de campos y controles en `stone` tiene 1,38:1 en claro y 1,82:1 en oscuro. WCAG 1.4.11 pide 3:1 para el contorno que identifica un campo (búsqueda, formularios, gestor). | Al sol, el campo «desaparece». | `01-home-390-light`, `22-admin-ficha-1440-light` | globals.css, ExploreHome.tsx, admin/ui.tsx |
| 5 | A | Visores | Para girar y hacer zoom solo hay gestos (arrastrar, pellizcar o la rueda) y teclas; no hay botones en pantalla que hagan lo mismo. | Personas con poca experiencia digital o con temblor no descubren o no logran el gesto. | `03-lugar-visor-360-390-light` | StopPanoramas.tsx, StopVideos360.tsx, StopModels.tsx |
| 6 | A | Global | Hay botones con solo un ícono: subir y bajar parada (Mi viaje), enviar pregunta, «Avisarme cerca» en la cabecera del asistente, la cuenta en la home móvil, pantalla completa, reproducir y silenciar en el 360°, «−10 s», y subir y bajar en el gestor. | El ícono solo no se entiende para todas las edades. Es una regla del encargo. | `12-mi-viaje-390-light`, `10-asistente-respuesta-390-light`, `21-admin-lugares-1440-light` | StopActions.tsx, Composer.tsx, NearbyControl.tsx, ExploreHome.tsx, StopVideos360.tsx, RecordList.tsx |
| 7 | A | Sin conexión | «Descargado» solo aparece en el inicio de cada visita. No hay indicador en la ficha, la ruta ni las tarjetas, y el shell no avisa «Sin conexión»: solo lo hace la parada. | En el campo, la persona no sabe qué le va a funcionar sin cobertura. | `04-visita-inicio-full-390-light` | OfflinePack.tsx, AppShell.tsx |
| 8 | M | Home | La página mide 12.593 px a 390 (unas 15 pantallas). Antes de los lugares hay 8 bloques. Los 20 lugares van como fotos 4:3 a todo el ancho, muchas con el degradado de relleno, y el mosaico de cada ruta carga 9 miniaturas. | Mucho desplazamiento y muchos datos antes de llegar a lo útil. | `01-home-full-390-light` | ExploreHome.tsx, SiteCard.tsx, RouteCard.tsx |
| 9 | M | Home | El selector de zona se corta a 390: «Polán» queda debajo del botón de cuenta, y a 320 se cortaría más. | Una opción que no se ve no existe. | `01-home-390-light` | ExploreHome.tsx (`LocalitySelector`) |
| 10 | M | Shell móvil | No hay barra superior ni marca. La cuenta solo se alcanza desde la home. Planificar, Rutas y Servicios no tienen entrada en el teléfono, solo enlaces dentro de algunas páginas. | Desorientación: no hay ni un «dónde estoy» ni un menú en el mismo lugar. | `02-lugar-390-light` | AppShell.tsx |
| 11 | M | Ficha, ruta y Mi viaje | Muchas acciones con el mismo peso. La ficha tiene dos primarios negros («Empezar la visita guiada» y «Añadir a mi viaje») y 5 secundarios. La ruta apila 4 botones a todo el ancho. Mi viaje tiene «Preguntar» como primario, más «Organizar», «Deshacer» y «Ajustar». | No queda clara cuál es la acción principal. | `02-lugar-full-390-light`, `06-ruta-390-light`, `12-mi-viaje-390-light` | PlacePanel.tsx, RouteActions.tsx, TripSummary.tsx |
| 12 | M | Visores | La portada es un botón sin marco: al abrir, el alto salta de 0 a 288 o 448 px. No indica el peso. El vídeo 360° no tiene subtítulos (el tipo `StopVideo360` no tiene campo de subtítulos). | Salto de layout, y la persona no sabe si le conviene abrirlo con datos móviles. | `03-lugar-video-portada-390-light` | StopModels.tsx, StopPanoramas.tsx, StopVideos*.tsx, domain/types.ts |
| 13 | M | Global | Cajas dentro de cajas: un `details`, dentro una tarjeta, dentro el visor (3 niveles). Hay 158 `border border-stone`, 25 sombras y 2 blur. «Datos de visita», los datos de la ruta y las historias van en recuadros. | Ruido visual. Las cajas no ayudan a leer. | `03-lugar-visor-3d-390-light`, `06-ruta-390-light` | PlacePanel.tsx, rutas/[slug]/page.tsx |
| 14 | M | Mapa | A 390, los filtros ocupan 3 filas y, junto con el conmutador lista/mapa, empujan el mapa unos 300 px. | El mapa, que es lo que se busca, queda chico. | `08-mapa-390-light` | MapView.tsx y su página |
| 15 | M | Global | Las etiquetas en mayúsculas con espaciado («TOLEDO · GUADAMUR · POLÁN», «TEMAS», «DURACIÓN ESTIMADA») están entre 11 y 12 px. | Las mayúsculas pequeñas son las más difíciles de leer. | `01-home-390-light`, `06-ruta-390-light` | ExploreHome.tsx, rutas/[slug]/page.tsx, LegalPage.tsx |
| 16 | M | Estados | Los textos de estado van en `accent` (5,18:1), `warn` (5,65:1), `ok` (6,32:1) o `danger` (6,72:1) en claro: cumplen AA, no AAA. Ejemplos: «Horario sin verificar», «Plan provisional…», «Versión demo». | Son textos que se leen y deciden la visita, y al sol hace falta AAA. | `12-mi-viaje-390-light` | HoursLabel.tsx, TripSummary.tsx, AppShell.tsx |
| 17 | M | Pie de página | El pie (validación científica y Ministerio) ocupa unos 900 px a 390 en cada pantalla, incluida `/sin-conexion`. | Mucho desplazamiento repetido. | `16-sin-conexion-390-light` | SiteFooter.tsx |
| 18 | B | Asistente | A 390 se truncan el título de la conversación y la píldora de contexto. En la home se trunca el texto de ayuda del campo («Pregunta sobre la ruta o tu»). | Se pierde información. | `10-asistente-respuesta-390-light`, `home-390-900` | ConversationMenu.tsx, ContextPill.tsx, AskComposer.tsx |
| 19 | B | Guardados | El estado aparece dos veces: «En tu viaje · 10:00 · Guardado» y «Ya en tu viaje · 10:00 (provisional)». | Redundancia. | `13-guardados-390-light` | SavedSiteItem.tsx, SiteCard.tsx (`Indicators`) |
| 20 | B | Cuenta | La barra fija «Guardar preferencias» tiene blur y queda encima del formulario. | Efecto caro y contenido tapado. | `15-cuenta-390-light` | Preferences.tsx |
| 21 | B | Gestor | A 1440, la navegación ocupa 2 filas (11 secciones). Los radios son de 12 px y los bordes de campo, de 1,38:1. | Se aleja del esquema de Descubrí. | `21-admin-lugares-1440-light` | AdminShell.tsx, admin/ui.tsx |
| 22 | B | Tarjeta de lugar | `min-h-[2.5em]` en el nombre deja un hueco cuando el nombre ocupa una línea. | Ritmo irregular. | `home-390-2400` | SiteCard.tsx |
| 23 | B | Imagen | `priority` está deprecado en Next 16. | Aviso de la plataforma. | — | SiteImage.tsx |
| 24 | A | Home y ruta | A 320 px la página mide 362 de ancho (+42) y a 360 mide 362 (+2). La tarjeta de lugar (`default`) no se encoge: sus textos con `truncate`, sin `min-w-0`, fijan un mínimo de unos 330 px. En el teléfono el navegador lo esconde alejando la vista, así que todo se ve más chico. | «Desde 320 px no se puede romper nada.» En un Android chico, todo queda un 12 % más pequeño. | `ancho.py` | SiteCard.tsx |
| 25 | M | Planificar | El desplegable «Empieza en» tiene la letra a 14 px (`text-sm`). Los demás campos medidos están a 16 px. | En iOS, tocarlo hace zoom en toda la página. | `campos.py` | ThematicPlanner.tsx |
| 26 | M | Global | Hay información que solo aparece al pasar el cursor (`title`): «Contenido pendiente de validación por Urbs Regia» en «Versión demo», el sello de demostración, la ayuda de cada ritmo en Planificar, los sellos de servicios, «Dato pendiente» en legales y en el pie, y un botón del vídeo 360°. | En el teléfono no hay cursor: esa información no existe. | — | AppShell.tsx, DemoBadge.tsx, ThematicPlanner.tsx, ServiceCard.tsx, LegalPage.tsx, SiteFooter.tsx, StopVideos360.tsx |
| 27 | B | Barras fijas | La app no usa `viewport-fit=cover`, así que hoy el navegador deja el contenido fuera de las zonas seguras. Las barras de abajo ya llevan `env(safe-area-inset-bottom)`, pero la de arriba no existía. | Si un día se activa `cover` (pantalla completa en la app instalada), ninguna barra puede quedar debajo de la muesca o del indicador de inicio. | — | AppShell.tsx |

## 4. Propuesta

### 4.1 Principios

0. **Primero el teléfono.** Se diseña para el teléfono; el escritorio es una adaptación que tiene que seguir funcionando, pero no manda. En concreto:
   - **Estilos.** Las clases base son las del teléfono, y `md:` agrega lo del escritorio. Nunca al revés: nada de clases de escritorio deshechas con `max-md:`.
   - **Alto.** En 375×667, lo fijo no pasa de un cuarto del alto (166 px). Se mide con `vertical.py` en cada etapa (4.1.1).
   - **Pulgar.** Las acciones principales van abajo, al alcance del pulgar. Las destructivas o poco usadas («Borrar descarga», «Deshacer», cerrar sesión, el gestor), lejos de él.
   - **Zonas seguras.** Las barras fijas de abajo y de arriba respetan `env(safe-area-inset-*)`.
   - **Campos de texto** (asistente, buscador, gestor): 16 px como mínimo, para que iOS no haga zoom.
   - **Nada que dependa del hover.** Toda información o acción se ve o se activa con un toque. El hover solo puede repetir lo que ya está a la vista, y `title` nunca es el único lugar de un dato.
   - **Visores** (3D, 360° y vídeo): funcionan bien en vertical, y la pantalla completa aprovecha el horizontal.
   - **Rendimiento para un Android de gama media.** Nada caro al hacer scroll: ni blur, ni `backdrop-filter`, ni animaciones atadas al scroll, ni sombras grandes en lo que se mueve.
1. **Una acción principal por pantalla.** Rellena en tinta, a 48 px, en la zona del pulgar. El resto va como contorno (secundaria) o como texto subrayado (terciaria).
2. **Leer primero.** Lectura a 17 px con interlineado de 1,5, renglones de 68 caracteres como máximo, texto en tinta (16,9:1) y la jerarquía hecha con tamaño y peso, no con cajas.
3. **Aire en lugar de cajas.** Las secciones se separan con espacio (48 a 72 px) y, si hace falta, con una línea fina. Las cajas quedan solo para avisos de estado y marcos de medios.
4. **Todo se dice con palabras.** Nada de íconos solos ni de colores solos. Cada estado (cargando, sin conexión, descargado, error) lleva su frase.
5. **Lo mismo en el mismo lugar.** La navegación va en la barra lateral o la barra inferior, el «volver» va siempre primero y arriba a la izquierda de la columna, y la visita tiene siempre su barra de pasos abajo.
6. **Nada pesado sin pedirlo.** Las portadas de los medios no pesan nada (no llevan imagen), tienen el marco del visor reservado y dicen qué van a cargar.
7. **Ningún gesto sin botón.** Lo que se hace con dedos también se puede hacer con un botón con texto.
8. **Sin decoración que cueste.** Fuera blur, animaciones de entrada escalonadas y sombras en superficies. Quedan solo las transiciones cortas que explican un cambio, y todas respetan el movimiento reducido.

### 4.1.1 Pantallas de referencia y presupuesto de alto

| Pantalla | Para qué | Qué se comprueba en cada etapa |
|---|---|---|
| **390×844** | Principal: se diseña aquí. | Capturas en claro y oscuro, antes y después. |
| **360×800** | Android chico. | Capturas; que nada se corte ni se envuelva mal. |
| **375×667** | iPhone SE, la más baja: ahí se ven los problemas de espacio. | Capturas y presupuesto de alto: lo fijo, como mucho 166 px (25 %). |
| 320 px de ancho | Límite: no se rompe nada. | `ancho.py`: ningún desborde horizontal. `vertical.py` a 320×568, como información. |
| 1440×900 | Solo control: que el escritorio no empeore. | Capturas. |

**Lo fijo hoy** (`vertical-antes.json`, build de `35402ab`). Barra inferior de 57 px (56 más la línea), sin barra superior. La visita guiada no tiene barra propia: «Anterior / Siguiente parada» están al final de cada parada.

| Pantalla | 390×844 | 360×800 | 375×667 | 320×568 |
|---|---:|---:|---:|---:|
| Casi todas (inicio, visita, ruta, mapa, asistente, Mi viaje, modo coche) | 57 px (6,8 %) | 57 px (7,1 %) | 57 px (8,5 %) | 57 px (10 %) |
| Ficha de lugar, desplazada (barra «Guardar / Añadir» de 68 px sobre la inferior) | 125 px (14,8 %) | 125 px (15,6 %) | 125 px (18,7 %) | 125 px (22 %) |

**Presupuesto con el diseño nuevo, en 375×667 (máximo 166 px):**

| Pantalla | Barra superior | Pestañas | Barra propia | Total | % del alto |
|---|---:|---:|---:|---:|---:|
| General | 0 (se va con la página) | 65 | — | 65 | 9,7 % |
| Ficha de lugar, en la cabecera | 0 | 65 | 68 («Guardar / Añadir») | 133 | 19,9 % |
| Ficha de lugar, en paradas y visores | 0 | 65 | 0 (la barra se queda en la cabecera) | 65 | 9,7 % |
| Visita guiada, parada | 0 | 65 | unos 92 (barra de pasos de 4.3) | unos 157 | 23,5 % |

La barra superior no es fija: por eso no suma. La visita entra, pero justa, y a 320×568 pasaría del cuarto (28 %). **Antes de implementar la barra de pasos (etapa 5) se proponen alternativas con capturas** que conserven la barra de pestañas. Por ejemplo: «Parada X de Y» en la misma fila que los botones, con unos 64 px y un total de 129 px (19 %), o la barra de pasos ocultando su rótulo en pantallas de menos de 700 px de alto. Se implementa la que elijas.

### 4.2 Tokens: antes y después

Todo vive en [globals.css](../web/src/app/globals.css). **Ningún color nuevo:** solo cambian los roles y la escala.

**Tipografía.** Las fuentes son las mismas (Montserrat y Playfair Display). Las medidas van en rem, así que «Texto más grande» (112,5 % o 125 %) sigue escalando todo.

| Token | Antes | Después | Uso |
|---|---|---|---|
| `text-2xs` | 11/16 px | 13/18 px | Solo rótulos de la barra inferior y sellos. Nunca para leer. |
| `text-caption` | 13/18 px | 15/22 px | Metadatos, créditos, ayudas de campo. |
| `text-body` | 15/24 px | **17/26 px** | Lectura y controles. Pasa a ser el tamaño del `body`. |
| `text-lead` | 17 px / 1,65 | 20/30 px | Entradilla y lema del lugar. |
| `text-title` (nuevo) | sueltos: `text-lg`, `xl`, `2xl` | 22/28 px, Playfair | Subtítulos de sección (h2). |
| `text-heading` (nuevo) | sueltos: `text-3xl`, `4xl` | 32/38 px en el teléfono, 40/46 px en escritorio, Playfair | Título de pantalla (h1). |
| `text-display` | 41,6 px / 1,04 | 40 px / 1,1 | Portada en el teléfono. |
| `text-display-lg` | 64 px / 1,04 | 56 px / 1,05 | Portada en escritorio. |

Además: `--container-measure: 68ch` (`max-w-measure`) para el texto de lectura. Los tamaños por defecto de Tailwind (`text-xs` a `text-4xl`) se migran a esta escala pantalla por pantalla. En la etapa final, un test impide volver a usarlos, igual que los tests que ya vigilan las importaciones. Esto cumple la regla 7 («nunca tamaños sueltos»), y CLAUDE.md se actualiza con la escala nueva.

**Espacio y anchos** (en Tailwind 4, `--spacing-*` y `--container-*` generan utilidades):

| Token | Antes | Después |
|---|---|---|
| Margen lateral | `px-4` (16 px) en el teléfono, variable en escritorio | `--spacing-gutter`: 20 px en el teléfono, 40 px en escritorio |
| Entre bloques | `gap-6` a `gap-14`, según la pantalla | `--spacing-section`: 48 px en el teléfono, 72 px en escritorio |
| Dentro de un bloque | variable | `--spacing-stack`: 16 px; `--spacing-tight`: 8 px (rótulo y valor) |
| Columna de lectura | `max-w-2xl`, `3xl` o `6xl`, según la pantalla | `--container-content`: 720 px (ficha, visita, ruta, cuenta, legales) |
| Columna ancha | `max-w-6xl` | `--container-wide`: 1152 px (home, listas, gestor) |
| Objetivo táctil | `min-h-11` (44 px) | `--spacing-target`: 48 px para los controles principales; 44 px como mínimo absoluto |
| Barra inferior | `--mobile-nav`: 3,5 rem (56 px) | 4 rem (64 px) más el área segura |
| Barra superior móvil | — | `--top-bar`: 3,5 rem (56 px) |

**Radios** (hoy hay 5 mezclados: 8, 12, 16 y 24 px y pastilla; `rounded-full` aparece 192 veces, `xl` 82, `2xl` 71, `lg` 14 y `3xl` 8):

| Token | Después | Uso |
|---|---|---|
| `--radius-card` | 16 px | Tarjetas, marcos de medios y fotos (las fotos de 24 px bajan a 16) |
| `--radius-field` | 16 px | Campos de formulario (igual que en Descubrí) |
| `--radius-sheet` | 24 px | Solo las esquinas superiores de las hojas |
| `rounded-full` | pastilla | Botones y chips |

**Sombras, bordes y efectos:**

| Antes | Después |
|---|---|
| `--shadow` en 25 sitios (control segmentado, flechas del carrusel, botones del 360°, hojas, avisos) | Sin sombra en superficies y botones. Una sola `--shadow-overlay` (con el color de `--shadow`, que ya existe) para lo que flota: hojas, diálogos y avisos. |
| `backdrop-blur` en 2 barras fijas | Fondo sólido `surface` con una línea fina arriba |
| Borde `stone` (1,38:1) para todo | `stone` solo para separadores decorativos. `--field-border: var(--ink-muted)` (8,05:1 en claro, 9,98:1 en oscuro) a 1,5 px para los campos. Los botones secundarios llevan contorno de 1,5 px en `ink`. |
| Animación `.rise` escalonada en las listas | Se quita. Quedan las transiciones de página y `heart-pop`, porque explican un cambio. |

**Contraste y roles de color** (con los colores que ya existen):

| Texto | Antes | Después |
|---|---|---|
| Lectura | `ink` 16,9:1 (AAA) | Igual. Los enlaces dentro de la lectura van en `ink` y subrayados, no en `accent`. |
| Secundario | `ink-muted` 8,05:1 (AAA) | Igual: metadatos y ayudas. |
| Estado (sin verificar, provisional, error) | `warn`, `ok` o `danger` (5,6 a 6,7:1, AA) | El texto va en `ink` (AAA). El color va al ícono y al fondo suave (`warn-soft`, `ok-soft`), y la palabra dice el estado. |
| Etiqueta de sección | `accent` en mayúsculas de 11 a 12 px | `accent` en minúsculas, 15 px y seminegrita (5,18:1, AA, válido para una etiqueta corta y no de lectura). Una por pantalla como mucho. |

**Alto contraste sin colores nuevos:** con `@media (prefers-contrast: more)` y con «Alto contraste» en la hoja de utilidades (D3), `ink-muted`, `accent`, `warn`, `ok` y `danger` pasan a `ink`. `stone` no cambia: marca los pasos pendientes de las barras de progreso frente al actual en `ink`, y si pasara a la tinta se verían iguales. Los contornos de campos y controles ganan contraste por `--field-border`, que sigue a `ink-muted`. Solo usa colores existentes, y respetar la preferencia del sistema es puro CSS.

**Modo oscuro:** los colores no cambian. Opcional, y no lo incluyo por defecto: usar `surface` (#1a1a1a) como fondo de página para reducir el halo del texto claro sobre casi negro. Es un cambio de rol, no un color nuevo.

### 4.3 Patrones de componentes

- **Botones.** Hay tres niveles, definidos como clases en `@layer components`, junto a `.btn-primary`, que ya existe:
  - primario (`primary`/`on-primary`, 48 px, pastilla, 17 px seminegrita), uno por pantalla;
  - secundario (contorno de 1,5 px en `ink`, 48 px);
  - terciario (texto en `ink` subrayado, con área táctil de 48 px);
  - destructivo (secundario con texto `danger`).

  En el teléfono, el primario ocupa todo el ancho y los secundarios van en filas de 2.
- **Campos.** 48 px en la app y 44 px en el gestor (Descubrí), radio de 16 px, borde `--field-border` de 1,5 px, rótulo visible arriba y error debajo con ícono y texto (como hoy en el gestor).
- **Chips y control segmentado.** 48 px, sin sombra. El seleccionado va relleno en tinta, con `aria-pressed`/`checked` y en negrita, no solo por color. Si no entran, se envuelven en otra fila; nunca se cortan.
- **Fila de lugar** (teléfono, y cualquier contenedor de menos de 600 px): foto de 96×96 px a la izquierda con radio de 16, a la derecha el nombre en `text-title` y debajo los metadatos en `caption`. Sin caja: una línea fina separa las filas. Ocupa unos 120 px por lugar, contra unos 400 px de hoy. **Tarjeta de lugar** (contenedor ancho): foto 4:3 con el texto debajo, como hoy, sin el hueco del `min-h`.
- **Tarjeta de ruta.** Tres miniaturas en fila en lugar del mosaico de 9 (ahora es decorativa y lleva `aria-hidden`; los nombres de las paradas siguen escritos), luego los datos y el nombre.
- **Aviso de estado.** Fondo suave del estado, ícono del color del estado, texto en `ink` y radio de 16. Sirve para «Sin conexión», «Descargado en este dispositivo», «Sin verificar» y los errores. Es el único recuadro que queda dentro del contenido.
- **Volver.** Un componente compartido `BackLink`: chevron y texto, 48 px, primer elemento de la columna, siempre en la misma posición. Los textos y destinos de cada pantalla no cambian.
- **Portada de medio** (3D, panorámica, vídeo y vídeo 360°):

  ```
  ┌──────────────────────────────────────┐  marco con la proporción del visor
  │ [Hipótesis]                          │  (4:3 en el teléfono, 16:9 en escritorio),
  │ Basílica · reconstrucción            │  fondo surface-muted, sin imagen: 0 bytes
  │ Modelo 3D · 4,2 MB          ← D2     │
  │                                      │
  │        [ ▶  Ver en 3D ]  48 px        │
  └──────────────────────────────────────┘
  Descripción (texto de lectura)
  ```

  Al abrir, el visor ocupa el mismo marco, así que no hay salto. **Los controles del visor van debajo del lienzo, nunca encima**, como botones con texto: «Mover con el móvil», «Pantalla completa», «Cerrar…» y, si decidís D1, «Girar», «Acercar» y «Alejar». Así ninguna barra fija puede taparlos, y el lienzo conserva el desplazamiento vertical de la página.
- **Reproductor de audio.** Botón de reproducir de 56 px; «−10 s» como botón de 48 px con su texto; tiempo a 15 px; barra de posición más gruesa (estilos CSS del `range`, sin JS nuevo); «Transcripción» como enlace terciario. El vídeo sigue con los controles nativos (para agrandarlos haría falta un reproductor propio: fuera de alcance) y a todo el ancho. Los subtítulos ya salen activados cuando existen (`default`).
- **Hoja de utilidades** (Descubrí): lateral en escritorio y desde abajo en el teléfono. Atrapa el foco con el `useFocusTrap` que ya existe, Escape la cierra y el foco vuelve al botón «Menú». El contenido depende de D3 y D5.
- **Barra de pasos de la visita.** Fija sobre la barra inferior en el teléfono y pegada al pie de la columna en escritorio. Arriba, «Parada X de Y» (el texto actual); abajo, «Anterior» y «Siguiente parada» (o «Terminar recorrido») en dos columnas de 48 px. Mide unos 92 px. La segmentación de progreso sigue arriba. Con las pestañas suma unos 157 px en 375×667, justo debajo del límite de 166 (4.1.1): antes de implementarla se muestran con capturas una o dos variantes más bajas, y se elige.

### 4.4 Qué cambia en cada pantalla

Los botones, textos, destinos y el orden de los pasos son los mismos en todas. Solo cambian el tamaño, la posición y el peso visual.

| Pantalla | Cambios |
|---|---|
| **Shell** | Teléfono primero; escritorio: barra lateral fija de 256 px; la opción de contraerla depende de D4. Las dos barras del teléfono respetan las zonas seguras (`env(safe-area-inset-top)` arriba, `-bottom` abajo). Teléfono: barra superior de 56 px que se desplaza con la página, con logo («Ruta Visigoda», que lleva a `/`) y «Menú», y la barra inferior de 64 px con íconos de 24 px, rótulos de 13 px y una raya sobre el destino activo, además de la negrita. Aviso «Sin conexión» en la barra superior y en la lateral cuando no hay red (texto que ya existe; usa el `useOnline` que ya existe). El pie se compacta (mismo texto, menos aire). La cuenta de la home móvil pasa a la hoja (mismo destino). |
| **Explorar** | Arriba: búsqueda y zona sin cortes. Portada: título a 40 px, entradilla a 20 px, primario «Crear mi viaje» y secundario «Explorar la ruta» (como hoy), y la foto de la portada en 4:3. El asistente sin caja. Temas en chips de 48 px. Rutas con tres miniaturas. Lugares en filas compactas en el teléfono y en cuadrícula en contenedores anchos. Fuera `.rise`. La página baja de unos 12.600 px a unos 5.000 px (estimado). |
| **Ficha de lugar** | Columna de 720 px. La barra «Guardar / Añadir a mi viaje» queda fija solo dentro de la cabecera (foto, título, resumen y datos de visita): cuando la persona baja a las paradas y los visores, la barra se va con su bloque (`position: sticky` limitado al contenedor, sin JS). En escritorio no es fija. Sin blur. Jerarquía según D8. «Datos de visita» como lista con separadores, sin caja. Paradas en acordeón sin tarjetas internas, y medios con el patrón de portada. Aviso «Descargado en este dispositivo» si hay una descarga (D7). |
| **Visita guiada (inicio)** | Foto, título, una línea de datos y el primario «Empezar recorrido» (o «Continuar · parada N de M») en la zona del pulgar. El estado de la descarga (`OfflinePack`) sube, justo después de los botones: es lo que hay que hacer antes de salir. Los consejos («Lleva auriculares»…) quedan como lista con ícono y texto de 15 px. |
| **Visita guiada (parada)** | Barra de pasos fija (4.3). Desaparecen los botones del final, porque la barra los reemplaza; son los mismos botones, en otro lugar. La narración sin caja, a 17 px y 68 caracteres. Las acciones secundarias («Escuchar», «Cómo llegar», «Ver ficha») en fila de 2. «Ya estoy aquí» como terciario. |
| **Ruta** | Primario «Adaptar esta ruta» a todo el ancho; «Recorrido guiado» y «Modo coche» como secundarios en fila de 2; «Preguntar sobre esta ruta» como terciario. Los datos (duración, transporte, paradas) en una línea con separadores, sin cajas. Paradas como filas de lugar numeradas. |
| **Rutas** | Tarjetas de ruta del patrón nuevo, en una columna. |
| **Mapa** | Los filtros en una sola fila con desplazamiento lateral y borde visible de «hay más» (sin ocultar opciones), y el conmutador lista/mapa en la misma línea que el recuento. El mapa gana unos 110 px. Leyenda a 15 px. Botones de zoom de Leaflet a 48 px (CSS). |
| **Asistente** | Cabecera más baja; «Avisarme cerca» con su texto visible; enviar con ícono y texto (D9); burbujas a 17 px; tarjetas de lugar en el formato compacto. La ficha se sigue abriendo como hoy: panel lateral desde 1024 px y hoja por debajo (ver 4.5). |
| **Mi viaje** | Resumen arriba con una sola acción principal (D8b); «Subir» y «Bajar» con texto visible (ya está en su `aria-label`); estados con el patrón de aviso; paradas sin cajas, separadas por líneas. |
| **Revisión de cambio** | Ya tiene un buen patrón. Se ajusta a la escala nueva y a la sombra de capa. |
| **Guardados** | Se elimina la línea de estado duplicada. Es visual, porque las dos líneas dicen lo mismo; se quita la de la tarjeta compartida en este contexto. Las filas usan el patrón de lugar. |
| **Planificar y Servicios** | Escala nueva, chips de 48 px, sin cajas anidadas. |
| **Cuenta** | Barra de guardar sólida, sin blur. Secciones separadas por espacio. |
| **Créditos y legales** | Ya son el modelo: tipografía y aire, sin cajas. Solo cambia la escala y la medida de 68 caracteres. |
| **Sin conexión** | Aviso de estado arriba y la lista de visitas descargadas como filas. |
| **Gestor** | Barra lateral de 256 px desde 768 px, con las mismas 11 secciones y en el mismo orden (hoy van en 2 filas). Campos de 44 px con radio de 16 y borde de 1,5 px en `ink-muted`. Sin sombras. Primario en el color del texto (ya lo es). «Subir» y «Bajar» con texto. |

### 4.5 Descubrí: qué se alinea y qué no

| Esquema de Descubrí | Aquí | Por qué |
|---|---|---|
| Un solo corte, en 768 px | **Sí, para el shell y el layout de página.** Dentro de los componentes, las cuadrículas responden a su contenedor (`@container`, nativo en Tailwind 4, sin dependencias) en lugar de `sm`, `lg` o `xl` (hoy hay 82 usos de `sm:`, 32 de `lg:` y 7 de `xl:`/`2xl:`). | Un componente se ve bien en la ficha, en la hoja y en el panel del asistente sin depender del ancho de la ventana. |
| Excepción | **No en el asistente:** el panel de la ficha al lado del chat sigue en 1024 px. | Entre 768 y 1023 px quedarían 512 px para chat y panel juntos. Además, ese corte decide en JS si es hoja modal o panel (`DESKTOP_QUERY`): cambiarlo es lógica. |
| Barra lateral fija de 256 px | **Sí.** | Hoy ya es de 256 px. Contraerla no está en Descubrí (D4). |
| Barra superior de 56 px con logo y menú | **Sí, pero que se desplace con la página.** | En la visita y el mapa la altura vale oro: entre la barra superior fija, la inferior y la de pasos, el cromo pasaría del 22 % de la pantalla. Si en Descubrí es fija, conviene revisarlo en las dos apps. |
| Barra inferior con 5 destinos, siempre con texto, alto reservado | **Sí** (ya lo hace). Propongo 64 px y rótulos de 13 px. | Para adultos mayores. Si Descubrí usa 56, propondría subir las dos. A 13 px, «Guardados» mide 73 px y una quinta parte de 320 son 64: por eso cada pestaña toma el ancho de su rótulo más una parte igual del resto (a 320 px, «Guardados» tiene 81 px y «Mapa» 47), sin bajar la letra. |
| Hoja de utilidades (idioma, claro/oscuro, cuenta, accesibilidad, tamaño de texto, alto contraste) que atrapa el foco | **Sí, con este contenido:** cuenta, preferencias, accesibilidad y páginas legales (destinos que ya existen); tamaño de texto y menos animaciones (ya existen en `/cuenta`); claro/oscuro y alto contraste (D3). | **Idioma, no:** la app solo está en español, y un selector con una opción es ruido. Se suma cuando haya traducciones. |
| Una columna con ancho máximo y aire | **Sí:** 720 px para leer y 1152 px para listas. | — |
| Gestor: campos de 44 px, sin sombras, radio de 16, primario en el color del texto | **Sí.** | En la app de visitantes los campos van a 48 px: se usa de pie y al sol, no en un escritorio. |

### 4.6 Decisiones que necesito

| # | Decisión | Por qué te la pregunto | Mi recomendación |
|---|---|---|---|
| D1 | Botones en pantalla en los visores: «Girar a la izquierda», «Girar a la derecha», «Acercar» y «Alejar». Llaman a las mismas funciones que el teclado en el 360° y a la cámara de `model-viewer` en el 3D. | Son controles y textos nuevos. | Sí: cumple «nada que dependa solo de un gesto». |
| D2 | Peso en las portadas («Modelo 3D · 4,2 MB»). Hace falta un campo nuevo de bytes en `StopModel`, `StopPanorama` y `StopVideo*`, que se completaría en el importador o al publicar. | Toca el tipo, el importador y el gestor. | Sí, en una etapa aparte, fuera del rediseño. Mientras tanto, la portada indica el tipo y la duración (lo que ya hay). |
| D3 | En la hoja de utilidades: (a) interruptor claro / oscuro / como el sistema; (b) interruptor de alto contraste. Los dos son preferencias nuevas guardadas en el dispositivo (`state/account`). | Tocan el estado. | (a) Sí, porque al sol hay quien necesita forzar el claro. (b) Sí. Mientras tanto, `prefers-contrast: more` ya funciona sin interruptor (CSS). |
| D4 | Quitar «Contraer menú» de la barra lateral. | Quita un botón que existe. | Quitarlo: hay menos elementos, es coherente con Descubrí y a 768 px la columna de 720 px ya entra. |
| D5 | En el menú del teléfono, sumar Planificar, Rutas y Servicios (hoy solo están en la barra lateral de escritorio). | Son caminos de navegación nuevos en el teléfono. | Sí: hoy esas pantallas casi no se alcanzan en el teléfono. |
| D6 | Etapa de rendimiento: (1) validar el estado guardado con `zod/mini` o cargar zod solo al leerlo; (2) cargar supabase-js solo cuando se usa la cuenta o el gestor (hay que comprobar que «Texto más grande» y «Menos animaciones» siguen aplicándose al arrancar); (3) no enviar el catálogo de demo al navegador cuando hay una versión publicada. | Tocan `state/` y `data/`. | Sí: es la única forma de cumplir «la meta es bajarlo» con un margen real (unos −150 kB gzip por ruta, estimado; se mide en la etapa). |
| D7 | Aviso «Descargado en este dispositivo» (texto que ya existe) en la ficha, la ruta y sus tarjetas, leyendo la lista de descargas (`listPacks`, solo lectura). | Usa un estado existente en pantallas nuevas. | Sí. |
| D8 | Jerarquía en la ficha de un lugar con visita guiada: «Empezar la visita guiada» como primario y «Añadir a mi viaje» como secundario. En un lugar sin visita, «Añadir a mi viaje» sigue como primario. (b) En Mi viaje, el primario pasa a «Organizar» y «Preguntar» queda como secundario. | Cambia qué acción destaca, aunque no lo que hace cada una. | (a) Sí: en el sitio, la acción es empezar la visita. (b) Que lo decidas vos según el uso que esperás. |
| D9 | Botón de enviar del asistente: flecha y texto visible «Enviar». El `aria-label` «Enviar pregunta» se mantiene. | Es un texto nuevo y más corto: «Enviar pregunta» no entra junto al campo a 320 px. | Sí. |

**Decisiones tomadas (9 de diciembre de 2026):**

| # | Decisión |
|---|---|
| D1 | **Sí.** Botones de girar, acercar, alejar y volver a la vista inicial en los visores 3D y 360°, con lo que ya exponen los visores. Los gestos siguen funcionando. |
| D2 | **No en este rediseño:** cambia la forma del contenido. Queda como mejora aparte (apartado 8). |
| D3 | **Sí,** solo con los tokens existentes, con la preferencia guardada en el dispositivo y sin parpadeo al cargar. El alto contraste no agrega colores. |
| D4 | Según la recomendación (confirmado): se quita «Contraer menú». |
| D5 | Según la recomendación (confirmado): el menú del teléfono suma Planificar, Rutas y Servicios. |
| D6 | **No dentro del rediseño:** va después, en una rama aparte, porque toca `state/` y `data/` (apartado 8). |
| D7 | Según la recomendación (confirmado): aviso «Descargado en este dispositivo» en la ficha, la ruta y sus tarjetas. |
| D8 | (a) Según la recomendación (confirmado). (b) Delegada y confirmada: en Mi viaje, el primario es «Organizar», porque «Preguntar» ya está siempre a mano en la navegación («Asistente»). |
| D9 | Según la recomendación (confirmado): enviar con flecha y «Enviar». |
| Home | Mismas secciones y en el mismo orden; solo más compacta. |
| Fuera de esta rama | El error de hidratación de `/mi-viaje` y los marcadores sin completar (apartado 7). |
| Teléfono primero | La app es para el teléfono: pantallas de referencia 390×844 (principal), 360×800 y 375×667; nada se rompe desde 320 px; 1440 solo como control. Estilos con base de teléfono y `md:` para escritorio. Lo fijo no pasa de un cuarto del alto en 375×667. Si la visita guiada no entra, la solución se propone con capturas antes de implementarla. Acciones principales en la zona del pulgar, zonas seguras, campos de 16 px o más, nada que dependa del hover, visores en vertical y en horizontal a pantalla completa, y nada caro al hacer scroll (principio 0 en 4.1). |

### 4.7 Rótulos que confunden (propuesta aparte, no se aplica)

| Rótulo | Dónde | Qué confunde | Alternativa posible |
|---|---|---|---|
| «Crear mi viaje» | Portada de la home | Lleva a `/rutas` (la lista de rutas), no a Mi viaje. | «Elegir una ruta» |
| «Explorar la ruta» | Portada de la home | Baja a la lista de lugares, no a una ruta. | «Ver los lugares» |
| «Adaptar esta ruta», «Crear un viaje», «Crear mi viaje» | Ruta, asistente, home | Tres nombres para acciones parecidas. | Unificar el verbo. |
| «Recorrido» | Volver, en la parada de una visita | Vuelve al inicio de la visita: no queda claro adónde. | «Inicio del recorrido» |
| «Organizar» | Mi viaje | No dice qué hace (recalcula horarios). | «Recalcular horarios» |

### 4.8 Textos nuevos que harían falta (según las decisiones)

«Menú» y «Cerrar menú» (barra superior y hoja). Con D1: «Girar a la izquierda», «Girar a la derecha», «Acercar», «Alejar» y «Vista inicial». Con D3: «Modo de color», «Claro», «Oscuro», «Como el sistema» y «Alto contraste». Con D9: «Enviar». (El formato del peso de D2 queda para la mejora aparte.) Los demás textos visibles nuevos reutilizan frases que ya existen: «Sin conexión», «Descargado en este dispositivo», «Subir» y «Bajar».

## 5. Línea base de rendimiento

Build de producción de `4c78bc2`, servida con `next start`.

### 5.1 JS de primera carga por ruta (método A, gzip)

| Ruta | Archivos JS | JS gzip | JS sin comprimir | HTML gzip |
|---|---:|---:|---:|---:|
| `/` | 14 | 371,1 kB | 1334,3 kB | 33,6 kB |
| `/tu-guia` | 17 | **400,8 kB** | 1440,8 kB | 26,0 kB |
| `/mi-viaje` | 15 | 379,8 kB | 1364,2 kB | 28,7 kB |
| `/mapa` | 16 | 386,9 kB | 1392,6 kB | 26,7 kB |
| `/guardados` | 14 | 369,3 kB | 1327,7 kB | 27,2 kB |
| `/rutas` | 13 | 366,0 kB | 1318,0 kB | 31,6 kB |
| `/planificar` | 14 | 372,6 kB | 1337,3 kB | 29,0 kB |
| `/servicios` | 14 | 371,5 kB | 1333,0 kB | 27,5 kB |
| `/cuenta` | 14 | 375,6 kB | 1349,4 kB | 27,0 kB |
| `/creditos` | 13 | 366,0 kB | 1318,0 kB | 34,8 kB |
| `/aviso-legal` | 13 | 366,0 kB | 1318,0 kB | 29,8 kB |
| `/sin-conexion` | 14 | 368,0 kB | 1322,1 kB | 26,8 kB |
| `/lugares/[slug]` (las 3 medidas) | 15 | 380,8 kB | 1370,9 kB | 32,1 a 37,2 kB |
| `/lugares/[slug]/visita` | 15 | 382,5 kB | 1379,0 kB | 27,5 kB |
| `/rutas/[slug]` | 14 | 368,4 kB | 1324,4 kB | 31,9 kB |
| `/rutas/[slug]/recorrido` | 15 | 382,5 kB | 1379,0 kB | 27,6 kB |
| `/rutas/[slug]/coche` | 14 | 372,6 kB | 1336,3 kB | 26,1 kB |
| `/admin` | 15 | 383,9 kB | 1372,2 kB | 24,6 kB |
| `/admin/lugares` | 15 | 385,1 kB | 1375,8 kB | 24,6 kB |

CSS: 12,2 kB gzip, un solo archivo, igual en todas las rutas.

**De dónde salen los ~370 kB comunes** (chunks de la home, gzip):

| Pieza | gzip | Notas |
|---|---:|---|
| zod (completo) | 89,5 kB | Lo usa en el cliente `state/persisted.ts` para validar lo guardado en el dispositivo (391 kB sin comprimir). |
| react-dom | 71,4 kB | Framework |
| supabase-js | 56,0 kB | Se carga en todas las rutas porque el shell arranca la cuenta (`accountActions.start()`). |
| Router de Next | 44,9 kB | Framework |
| Runtime de React | 39,4 kB | Framework |
| Código de la app (planificador, shell, avisos, store) | unos 55 kB | Repartido en varios chunks |
| Catálogo de demo empaquetado | 15,3 kB | `data/catalog.ts`, enviado aunque haya una versión publicada |

Los modelos 3D (`@google/model-viewer` y three), el visor 360° (three) y Leaflet **ya cargan aparte, solo cuando se usan**: no están en estas cifras.

### 5.2 Carga inicial real (método B: 390 px, caché fría, sin service worker)

| Página | Total | JS | Imágenes | Fuentes | Prefetch RSC | HTML | CSS | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home `/` | 677 kB | 417 kB (23) | 98 kB (9) | 73 kB (2) | 40 kB (15) | 34 kB | 13 kB | 0 |
| Ficha `/lugares/yacimiento-de-guarrazar` | 638 kB | 413 kB (23) | 69 kB (1) | 73 kB (2) | 35 kB (13) | 34 kB | 13 kB | 0 |
| Visita `/lugares/yacimiento-de-guarrazar/visita` | 651 kB | 430 kB (24) | 69 kB (1) | 73 kB (2) | 37 kB (14) | 28 kB | 13 kB | 0 |
| Recorrido `/rutas/ruta-visigoda-toledo-y-guadamur/recorrido` | 702 kB | 427 kB (24) | 120 kB (1) | 73 kB (2) | 41 kB (14) | 28 kB | 13 kB | 0 |

Lectura: **el JS es casi dos tercios de cada carga.** Las imágenes ya están bien: lazy, con `sizes` y con la proporción reservada (CLS 0). Las fuentes son variables, autoalojadas por `next/font` y guardadas por el service worker. El prefetch de los enlaces visibles suma entre 35 y 41 kB por pantalla (anotado en el apartado 7).

**Presupuesto para la Fase 2** (decidido el 9 de diciembre de 2026, después de la etapa 1; reemplazado después por +5 kB por ruta pública para toda la etapa A, ver apartado 9): cada etapa puede subir el método A **hasta 2 kB gzip por ruta**, y solo si la subida viene de funciones aprobadas. Si una etapa lo pasa, se avisa antes de hacer el commit. Nada de carga diferida para compensar: un fragmento cargado aparte que el service worker no haya guardado rompería esa parte sin conexión. El recorte grande va en la rama de rendimiento (D6).

| Etapa | JS por ruta (método A) | CSS | Origen |
|---|---|---|---|
| 1. Tokens y shell | +1,61 a +1,68 kB gzip en las 21 rutas | 12,2 → 12,7 kB | Hoja de utilidades, modo de color y alto contraste (D3), barra superior y aviso «Sin conexión». Aceptado hasta D6. |
| A. Etapas 2 a 9 (acumulado con la 1) | +1,42 a +4,02 kB gzip; el máximo, `/tu-guia` | 12,2 → 13,4 kB | Clases de componente, nota «Descargado en este dispositivo» (lee las descargas en las tarjetas), controles de los visores y pantalla completa. Presupuesto de la etapa A: +5 kB por ruta pública sobre la línea base, etapa 1 incluida. |

**Lo que deja anotado la etapa 1:**
- **Mapa en pantallas bajas:** la barra superior le quita 56 px. A 375×667 el mapa (mínimo de 256 px) entra 14 px debajo de las pestañas y la leyenda queda abajo, cuando antes entraba entero. A 320×568, la página del mapa sobra 174 px y la del asistente 48. Se corrige en la etapa 8: los filtros en una fila liberan unos 110 px.
- **Barra lateral en escritorio:** filas de 44 px (con ratón) para que «Chats recientes» conserve unos 3 chats a 1440×900 (antes cabían unos 5). En ventanas más bajas se desplaza toda la barra. «Versión demo · Contenido pendiente de validación por Urbs Regia» se lee en la barra y al pie de «Menú», con contenido real o demo, hasta que `NEXT_PUBLIC_DEMO_NOTICE=0` lo apague.

## 6. Plan por etapas

Todas las etapas van en el **repo visigoths-app, rama `feat/rediseno-visual`**, con un commit por etapa. En cada una:

- `npm run typecheck`, `npm run lint`, `npm test` y `npm run build`.
- **Capturas** de antes y después en claro y oscuro (`shots.py`): a 390×844, 360×800 y 375×667 primero, y a 1440×900 como control.
- **Teléfono:**
  - ningún desborde a 320 ni a 360 (`ancho.py`);
  - lo fijo, dentro del cuarto del alto en 375×667 (`vertical.py`);
  - ningún campo de texto por debajo de 16 px (`campos.py`);
  - las clases revisadas para que la base sea la del teléfono.
- **JS por ruta** comparado con 5.1 (`perf.py`).
- **Inventario de flujos** comparado con `flows-antes.json` (`flows.py`). Tiene que dar las mismas rutas, los mismos botones y los mismos destinos, salvo lo que aprobaste en 4.6.

| Etapa | Contenido | Archivos principales | Depende de |
|---|---|---|---|
| 1. Tokens y shell | Escala tipográfica, espacio, anchos, radios, sombras, bordes de campo, objetivos táctiles, modo de color y alto contraste (D3). `body` a 17 px. Barra superior móvil (con zona segura), barra inferior de 64 px, hoja de utilidades (desde abajo en el teléfono), aviso «Sin conexión», barra lateral fija de 256 px en escritorio y pie compacto. La nota de «Versión demo» deja de vivir solo en `title` (problema 26). Actualizar la regla 7 de CLAUDE.md. | `web/src/app/globals.css`, `app/layout.tsx`, `state/appearance.ts` (nuevo), `components/shell/*`, `components/legal/SiteFooter.tsx`, `CLAUDE.md` | D3, D4, D5 |
| 2. Componentes base | Botones de 3 niveles, campos (16 px o más), chips y segmentado, aviso de estado, sellos con texto en tinta y sin depender de `title` (`DemoBadge`), `BackLink`, `SiteCard` (fila y tarjeta, sin el desborde a 320 del problema 24), `RouteCard`, `Gallery`/`Carousel` sin sombras, `SiteImage` (`preload` y `loading`). | `globals.css` (`@layer components`), `components/shared/*` | — |
| 3. Medios | Patrón de portada, controles debajo del lienzo (girar, acercar, alejar y vista inicial, D1) y reproductor de audio grande. Visores probados en vertical (390×844 y 375×667) y en horizontal a pantalla completa (844×390 y 667×375), con capturas. | `components/tour/AudioPlayer.tsx`, `StopModels.tsx`, `StopPanoramas.tsx`, `StopVideos.tsx`, `StopVideos360.tsx` | D1 |
| 4. Ficha de lugar | Barra fija limitada a la cabecera, jerarquía, sin cajas y acordeón de paradas. | `components/place/PlacePanel.tsx`, `PlaceSheet.tsx`, `app/lugares/[slug]/page.tsx` | D7, D8 |
| 5. Visita guiada | Primero, una propuesta con capturas a 375×667 y 320×568 de la barra de pasos y de una o dos variantes más bajas que conserven las pestañas (4.1.1); se implementa la que elijas. Después, el inicio con la descarga arriba. | `components/tour/GuidedTour.tsx`, `OfflinePack.tsx` | — |
| 6. Explorar y rutas | Filas compactas, selector de zona, portada y rutas (mismas secciones y en el mismo orden). | `components/explore/*`, `app/rutas/*` | — |
| 7. Mi viaje, Guardados, Planificar y Servicios | Jerarquía (lo principal abajo, «Deshacer» lejos del pulgar), «Subir» y «Bajar» con texto, estados y revisión de cambio. «Empieza en» a 16 px (problema 25); la ayuda de cada ritmo y los sellos de servicios, visibles sin hover (problema 26). | `components/trip/*`, `tripview/*`, `planner/*`, `services/*` | D8b |
| 8. Mapa, asistente, modo coche y avisos | Filtros en una fila, cabecera del chat y botón de enviar con texto. | `components/map/*`, `chat/*`, `drive/*`, `nearby/*`, `conditions/*` | D9 |
| 9. Cuenta, legales y sin conexión | Escala, barra de guardar sólida y lista de descargas. «Borrar descarga» y cerrar sesión lejos del pulgar. «Dato pendiente» visible sin hover (problema 26). «Texto más grande» y «Menos animaciones» se suman a la hoja de utilidades cuando el formulario de `/cuenta` siga el valor vivo (si no, guardar el formulario desharía lo elegido en la hoja). | `components/account/*`, `legal/*`, `tour/OfflineHome.tsx`, `components/shell/UtilitySheet.tsx` | — |
| 10. Gestor | Barra lateral de 256 px, campos de 44 px con radio de 16 y borde accesible, sin sombras, «Subir» y «Bajar» con texto. | `components/admin/*` | — |
| 11. Cierre | Test que impide los tamaños sueltos. Pasada final a 390×844, 360×800, 375×667 y 320 px, y control a 1440. Prueba completa sin conexión: descargar una visita, pasar a modo avión y recorrerla entera (parada a parada, con audio, imágenes, 3D y panorámica), con capturas. Actualizar este documento con los resultados. | `web/src/**/*.test.ts`, `docs/rediseno-visual.md` | — |

Orden y riesgo: la etapa 1 ya cambia el tamaño de todo lo que usa tokens. Puede producir desbordes que se corrigen en las etapas 2 a 10; la prueba a 320 px se hace en cada etapa, y cada desborde nuevo que aparezca se anota en el informe de la etapa con la etapa que lo corrige.

## 7. Hallazgos que no son visuales (quedan fuera de esta rama)

- **Error de hidratación de React (#418) en `/mi-viaje`** cuando hay un viaje guardado. Probablemente es un texto que se calcula distinto en el servidor y en el navegador (hora o fecha). Se reproduce en las capturas de 1440 y 390. Es lógica: hay que verlo aparte.
- **Marcadores visibles para visitantes:** «[Logotipo oficial del Ministerio de Cultura]» en el pie ([SiteFooter.tsx:25](../web/src/components/legal/SiteFooter.tsx#L25)) y «[confirmar]» en créditos ([legal.ts:177](../web/src/data/legal.ts#L177), [legal.ts:184](../web/src/data/legal.ts#L184)). Son contenido.
- **Prefetch de enlaces visibles:** entre 35 y 41 kB por pantalla con buena conexión. Con poca cobertura compite con lo necesario. Se podría limitar a los destinos de navegación, pero cambia cuándo se piden datos: es comportamiento, no aspecto.
- **Vídeo 360° sin subtítulos:** el tipo no tiene el campo. Es contenido y datos.
- **A verificar en la prueba sin conexión:** que el enlace de cuenta de la barra lateral no aparezca y desaparezca mientras la sesión de Supabase intenta conectar sin red, porque eso sería un salto de layout.
- **Visores 360° y 3D sin conexión** (prueba de la etapa A, 9.5): el paquete de descarga no guarda los fragmentos de three.js ni de model-viewer, que se cargan aparte. Sin red, solo abren si ya se abrieron con conexión en ese dispositivo. Arreglo propuesto: que `tourFiles` sume esos fragmentos cuando la visita tiene panorámicas, vídeos 360° o modelos. Es comportamiento del modo sin conexión, no aspecto. **Resuelto** en `1d7e2f0` (commit aparte, para llevarlo a `main`): la descarga guarda también el código de los visores y el decodificador meshopt. Las visitas descargadas antes hay que volver a descargarlas.

## 8. Mejoras aparte (fuera de este rediseño)

- **Peso en las portadas de medios (D2).** El importador calcula el tamaño de cada archivo y lo guarda en un campo opcional de bytes en `StopModel`, `StopPanorama`, `StopVideo` y `StopVideo360`. El gestor lo muestra, y la portada indica «· 4,2 MB» cuando el dato existe. Cambia la forma del contenido; por eso va aparte.
- **Rendimiento (D6), en una rama propia después del rediseño:** zod en el cliente (`state/persisted.ts`), supabase-js diferido (`state/account.ts`) y el catálogo de demo fuera del navegador cuando hay una versión publicada (`data/content.ts`). Recorte estimado: unos 150 kB gzip por ruta.

## 9. Etapa A: estado final (etapas 2 a 9)

- **Fecha:** 9 de diciembre de 2026 · **rama:** `feat/rediseno-visual`, sobre la etapa 1 (`25a7632`).
- **Comprobaciones:** `npm run typecheck`, `npm run lint`, `npm test` (30 archivos, 238 pruebas) y `npm run build` pasan.
- **Capturas:** `~/Documents/visigodos-rediseno/shots/etapaA/` (después), `shots/antes/` (antes), `shots/comparativa/` (antes y después lado a lado), `shots/visita-alternativas/` (barra de pasos) y `shots/sin-conexion/` (modo avión). No van al repo: tienen fotos con derechos reservados.

### 9.1 Qué quedó

| Etapa | Resultado |
|---|---|
| 2. Componentes base | Clases de componente en `globals.css`: `btn` con `btn-primary`, `btn-secondary`, `btn-tertiary` y `btn-danger`; `field`, `chip`, `notice` (con `notice-warn` y `notice-ok`), `seek`, `back-link` y `eyebrow`. Todos los tamaños de letra salen de la escala (66 archivos migrados; un test lo exige fuera del gestor). `SiteCard`: fila con foto de 96 px mientras su lista mide menos de 36 rem y tarjeta 4:3 desde ahí (consulta de contenedor). Sellos con su texto visible (`DemoBadge`, ejemplo, patrocinado). |
| 3. Medios | Portada común, controles debajo del lienzo («Girar a la izquierda», «Girar a la derecha», «Acercar», «Alejar», «Vista inicial») y «Pantalla completa» con texto, en vertical; en horizontal a pantalla completa, los controles pasan a una columna lateral. Reproductor con botón de 56 px y pista de 8 px. |
| 4. Ficha | «Guardar / Añadir a mi viaje» fija solo mientras se ve la cabecera (foto, título y datos de visita); en paradas y visores ya no tapa nada. Sin cajas, paradas en acordeón, renglones de lectura de unos 68 caracteres. |
| 5. Visita guiada | Barra de pasos fija sobre las pestañas (alternativa B, 9.3). Inicio con «Empezar» pegado al pulgar y la descarga antes del mapa. |
| 6. Explorar y rutas | Filas compactas, selector de zona en chips, portada sin `.rise` y rutas con tres miniaturas. |
| 7. Mi viaje, Guardados, Planificar y Servicios | Primario según D8; «Subir» y «Bajar» con texto; estados en tinta con ícono de color; «Empiezas en» y los selectores a 17 px. |
| 8. Mapa, asistente, modo coche y avisos | Filtros del mapa en una fila con desplazamiento y mapa con mínimo de 160 px; zoom de Leaflet de 48 px. Asistente con «Avisarme cerca» y «Enviar» visibles (D9); campo con borde de 3:1. Modo coche con el nombre de cada control debajo de su ícono. |
| 9. Cuenta, legales y sin conexión | Barra de guardar sólida, con el botón y el resultado (la nota sobre el viaje pasa al formulario, así la barra no pasa del cuarto del alto); «Dato pendiente» escrito, sin depender de `title`; descargas en filas; «Versión demo» en tinta. |

Puntos de corte: fuera del gestor ya no queda ningún `sm:`. Quedan `lg:` solo en los diseños a dos columnas que necesitan ancho (cuenta, mapa, Mi viaje, Planificar). En el asistente, el panel lateral de la ficha sigue apareciendo desde 1024 px (la excepción de 4.5) y la cabecera responde a su propio ancho. Token cambiado: `--spacing-gutter` pasa de 20 a 16 px, para que el pie quede alineado con el contenido.

### 9.2 Decisiones tomadas durante la etapa (para revisar)

1. **Cabecera del asistente en el teléfono.** «Avisarme cerca» con su texto, «Crear un viaje / Mi viaje» y el título de la conversación no entran en una fila ni a 390 px. Por debajo de 768 px, el enlace a Mi viaje de la cabecera se oculta, porque la pestaña «Mi viaje» está justo debajo: la cabecera sigue en dos filas. La otra opción es una tercera fila, unos 52 px menos de conversación a 375×667. En escritorio, todo va en una fila solo cuando la cabecera mide 64 rem o más (consulta de contenedor: a 1440 px con el panel de la ficha cerrado); si no, las preferencias bajan a una segunda fila, como a 1024 y 1280 px.
2. **Por debajo de 360 px de ancho**, las flechas de «Anterior / Siguiente parada» y los íconos de «Guardar / Añadir a mi viaje» se ocultan, para que los dos rótulos queden en una línea y la barra no pase del cuarto del alto a 320×568.
3. **La línea de progreso de la barra de pasos** repite la de arriba con el mismo código: la parada actual en tinta y las visitadas más claras. Es solo visual (`aria-hidden`); los pasos navegables siguen arriba.
4. **«Texto más grande» y «Menos animaciones» no se agregaron** a la hoja de utilidades: la condición de la etapa 9 (que el formulario de `/cuenta` siga el valor vivo) obliga a tocar `state/`. *Ajuste tras la revisión:* «Tamaño del texto» entra en la hoja con dos niveles sobre el normal (Grande, 112,5 %, y Más grande, 125 %), guardado en el dispositivo y aplicado antes del primer pintado; el formulario de `/cuenta` sigue el valor vivo. «Menos animaciones» queda solo en `/cuenta`: basta con respetar `prefers-reduced-motion`. Con «Más grande», el nombre de la barra superior pasa a dos líneas en lugar de cortarse, y lo fijo crece con el texto: 184–186 px a 375×667 (27,9 %), por encima del cuarto; con «Grande», 166–168 px.
5. **Acciones en fila en el teléfono:** donde un rótulo no entraba en media pantalla, los botones pasan a su ancho natural en filas que se envuelven («Cómo llegar», «Sitio web», «Llamar»; «Escuchar», «Cómo llegar», «Ver ficha»; «Cómo llegar», «Cómo funciona») o a una columna («Adaptar esta ruta», «Recorrido guiado», «Modo coche»).
6. **«Borrar descarga» y «Cerrar sesión»** ya estaban lejos del pulgar: el primero, en la sección de descarga del inicio de la visita, con «Empezar» separado; el segundo, arriba de `/cuenta`.

### 9.3 Barra de pasos de la visita: alternativas evaluadas a 375×667

| | Qué es | Alto de la barra | Lo fijo en total | Contenido visible |
|---|---|---:|---:|---:|
| A | Dos filas: «Parada X de Y» arriba y los dos botones abajo | 94 px | 159 px | 76 % |
| **B (elegida)** | Una fila de botones de 48 px con una línea de progreso de 4 px | 73 px | 137 px | **79 %** |
| C | B sin la barra de pestañas mientras dura la parada | 76 px | 76 px | 89 % |

C deja más lugar, pero quita el acceso a la navegación, que era la condición. Medido sobre la build con A y C simuladas en la página (mismo contenido y desplazamiento); capturas de las tres, en claro y oscuro, en `shots/visita-alternativas/`.

### 9.4 Mediciones

- **Lo fijo** (`vertical-etapaA.json`): 137 px en la ficha, en la parada de la visita y en `/cuenta` (barra de guardar) a 390×844, 360×800, 375×667 y 320×568 (20,5 % a 375×667 y 24,1 % a 320×568); 65 px en el resto. La parada deja el 79 % del alto al contenido a 375×667.
- **Pantallas de alto fijo:** a 320×568, el mapa (con su mínimo de 160 px) y el asistente entran sin desplazar la página; antes del rediseño sobraban 174 px y 48 px. El mapa mide 281 px de alto a 375×667 y 458 px a 390×844. Antes medía 256 px a 375×667, pero la página se pasaba 14 px y la leyenda quedaba debajo. En el móvil la leyenda se abre con un botón «Leyenda» sobre el mapa (ajuste tras la revisión), y ya no le quita alto: con la leyenda a la vista debajo, el mapa medía 183 px.
- **Ancho** (`ancho.py`, 14 pantallas): ningún desborde a 320 ni a 360 px. El último venía de los textos solo para lectores de pantalla de los chips del mapa: tienen posición absoluta y se escapaban de la fila con desplazamiento. Por la misma causa, el título oculto de las preguntas sugeridas alargaba la página del asistente. Todos los contenedores con desplazamiento fuera del gestor llevan ahora `relative`.
- **Campos de texto** (`campos.py`): todos a 17 px.
- **JS** (método A, gzip, contra 5.1): entre +1,42 y +4,02 kB por ruta pública, etapa 1 incluida. El máximo es `/tu-guia` (400,8 → 404,8 kB). Dentro de los +5 kB. CSS: 12,2 → 13,4 kB. LCP y CLS sin cambios (CLS 0).
- **Inventario de flujos** (`flows-diff-etapaA.txt`, contra `flows-antes.json`), las mismas rutas, botones y destinos, salvo:
  - «Menú» en lugar de «Contraer menú» (etapa 1);
  - el enlace de cuenta de la home móvil, que pasa a «Menú» (4.4);
  - «Avisarme cerca» como nombre visible del control de avisos;
  - «Tu día», que ya no se muestra en mayúsculas.

  El inventario cuenta elementos, no su orden ni su visibilidad. Se reordenaron, sin cambiar destinos:
  - la descarga y la distancia en el inicio de la visita;
  - las acciones de la ruta;
  - la barra de la ficha, después de los datos de visita;
  - «Organizar» antes de «Preguntar» en Mi viaje.

  Y se oculta en el teléfono el enlace a Mi viaje de la cabecera del asistente (9.2).

### 9.5 Prueba sin conexión (modo avión)

Visita de Guarrazar descargada a 390×844 (18,9 MB), con la red cortada y recorrida entera en modo virtual:
- **Funciona sin red:**
  - el inicio de la visita, con el aviso «Sin conexión»;
  - las 6 paradas, sin ninguna imagen rota;
  - la barra de pasos y el fin del recorrido;
  - la ficha, con la nota «Descargado en este dispositivo»;
  - la home.
- **Narración:** esta visita no tiene archivos de audio; se narra con la voz del dispositivo («Escuchar»).
- **No funcionan sin red los visores 360° y 3D** si nunca se abrieron con conexión («No se pudo cargar la panorámica» y el 3D no abre). No viene del rediseño (esta rama no tocó la carga aparte ni el contenido del paquete): three.js y model-viewer se cargan aparte, y el paquete de descarga (`tourFiles` en `lib/offline.ts`) guarda las páginas, las imágenes, la panorámica, los modelos y el decodificador, pero no esos dos fragmentos de código. Si se abren una vez con red, después funcionan sin ella. Anotado en el apartado 7. *Ajuste tras la revisión:* resuelto en `1d7e2f0`; probado en modo avión con un perfil limpio (`shots/sin-conexion-arreglo/`).

## 10. Etapa B: el gestor de contenidos

- **Rama:** `feat/rediseno-admin`, sobre el final de la etapa A con sus tres ajustes (`322ae60`).
- **Toca:** solo `web/src/components/admin/` y la documentación. Sin cambios en `state/`, `data/`, `domain/`, las rutas del gestor, las validaciones, los roles ni el circuito de revisión y publicación.
- **Comprobaciones:** `npm run typecheck`, `npm run lint`, `npm test` (30 archivos, 243 pruebas) y `npm run build` pasan.
- **Capturas** (fuera del repo):
  - `~/Documents/visigodos-rediseno/shots/etapaB-antes/` y `shots/etapaB-despues/`: las tres tareas, a 390, 375, 360 y 1440, en claro y oscuro;
  - `shots/etapaA/` y `shots/etapaB/`: lista y editor de lugares;
  - `shots/etapaB-comparativa/`: antes y después lado a lado.
- **Cómo se hicieron:** con una sesión real del gestor y un filtro que deja pasar solo las lecturas y el inicio de sesión: cero escrituras cortadas en todas las pasadas. La subida de la foto se simula (no llega al almacenamiento). Para que haya algo que revisar, la lectura de los registros se altera en el navegador: una parada en revisión con la entradilla cambiada. Nunca se pulsa «Sí, publicar».

### 10.1 Qué cambió

| Parte | Antes | Después |
|---|---|---|
| Navegación | Todos los enlaces en chips arriba de cada pantalla, con «Ver la web» y «Cerrar sesión»: unos 320 px antes del contenido a 390×844. | En el portátil, una barra lateral de 256 px con las secciones en grupos (Contenido, Portada y asistente, Red de servicios, Publicación) y lo pendiente junto a «Publicar». En el teléfono, una barra con «Secciones», que abre la misma lista en una hoja (diálogo con foco atrapado y Escape), y una línea «Estás en …»: 125 px, que se van al desplazar. |
| Resumen | «En la web ahora», recuentos de lugares, fichas, relatos y rutas, y lo pendiente de revisión. | «Tu trabajo» suma a lo pendiente de revisión los devueltos con nota y los borradores sin enviar, cada uno con sus registros, su estado y la acción que toca. Los recuentos pasan abajo y cubren los siete tipos. |
| Listas | Búsqueda y un selector «Estado». | Una ayuda de qué es cada tipo, la búsqueda, el lugar (fichas, relatos y paradas) y chips de estado con recuento («Todos 35», «En revisión 1»…). Lista vacía: «Aún no hay …» con el botón para crear el primero. Búsqueda sin resultados: «Borrar filtros». |
| Editor | El formulario entero; el estado, un sello junto al título; guardar, enviar y las reglas de publicación, en una columna que en el teléfono quedaba al final del formulario (unos 6.500 px más abajo en una parada). | Tarjeta «Estado» con los pasos Borrador → En revisión → Publicado y qué significa el actual. Tarjeta «Para publicar»: «✓ Cumple las reglas…» o «✕ Falta resolver N cosas…», con lo que impide publicar primero y los avisos plegados si son más de tres. Devolver con nota, retirar y borrar, en «Más acciones». En el teléfono, estas tarjetas van primero y la barra de guardar queda fija abajo: 97 px a 375×667 (14,5 %), con el estado y «Tienes cambios sin guardar». Desde 1280 px van en una columna al lado del formulario. |
| Formularios | Bloques siempre abiertos. | Apartados plegables con un resumen de lo que tienen («3 imágenes», «Sin locución», «Coordenadas propias»). Un apartado con un campo por revisar se abre solo, dice «N campos por revisar» y no se pliega hasta que se corrige (probado plegando «Lugar» y guardando sin nombre). En la parada, los apartados de medios vacíos empiezan plegados. |
| Fotos | Selector de archivo del navegador («Choose File») y la imagen nueva al final, sin marca. | Botón «Añadir una imagen» con ícono. La imagen nueva se trae a la vista, con el foco en «Texto alternativo», y cada imagen dice qué le falta («! Falta: texto alternativo, autoría, licencia o permiso») o «✓ Créditos completos». El mismo botón sirve para el audio, los modelos 3D y las fotos de piezas. |
| Publicar | Lista, comprobación y botón seguidos. | Tres pasos numerados: «1 En revisión» (desmarcar lo que espera), «2 Comprobación» y «3 Publicar», este solo para quien valida. El historial, plegado debajo. |
| Mensajes | — | Las ayudas y los errores se leen debajo de cada campo y están enlazados por `aria-describedby`. El resumen de errores sigue arriba del formulario. Estados con símbolo y texto, nunca solo color. |

### 10.2 Las tres tareas, antes y después

1. **Editar una parada** (`b1-paradas`, `b1-parada`, `b1-parada-editada`). Antes: elegir «Paradas» entre los chips, abrir la parada y bajar hasta el final del formulario para guardar o enviar, sin ver en qué estado estaba ni qué faltaba. Ahora: «Secciones» → «Paradas» (o la barra lateral), filtrar por lugar o estado y abrir. El estado y lo que falta para publicar se ven antes del formulario, y al cambiar un campo la barra de abajo dice «Tienes cambios sin guardar» junto a «Guardar borrador» y «Enviar a revisión».
2. **Subir una foto** (`b2-foto-subida`). Antes: «Choose File», y la imagen aparecía al final de la lista sin indicar qué faltaba. Ahora: «Añadir una imagen»; la imagen nueva queda a la vista con el foco en su primer campo y la lista de créditos que faltan. «Para publicar» se actualiza a la vez.
3. **Revisar y publicar** (`b3-publicar`, `b3-confirmar`). Antes: una página continua. Ahora: los tres pasos numerados. La comprobación dice «✓ Sin errores: se puede publicar. Revisa los avisos.», con los avisos plegados («118 avisos (no impiden publicar)» en el catálogo de demostración), y la confirmación «¿Publicar ahora?» es la misma de antes.

### 10.3 Mediciones

- **JS de las rutas públicas** (método A, gzip, contra `perf-ajustesA.json`): +0 bytes en las 19 rutas. `/admin` sube 3,1 kB y `/admin/lugares` 3,6 kB (iconos, hoja de secciones y pasos). La hoja de estilos común baja 243 bytes, porque el gestor usa más clases compartidas.
- **Inventario de flujos** (contra `flows-ajustesA.json`, 36 pantallas): 0 quitados y 0 agregados. Sin sesión, el inventario solo ve la puerta del gestor.
- **Campos, de una versión a la otra.** Se comparan las etiquetas (`label=`) del código del gestor: no se perdió ni cambió ninguna. Se suman seis nombres:
  - la hoja «Secciones»;
  - el grupo de chips «Estado»;
  - la lista de pasos;
  - la columna «Estado y publicación», que antes se llamaba «Guardar y revisión»;
  - «Añadir una imagen», «Añadir un modelo 3D» y «Subir una foto», que ya eran el texto de sus controles.
- **Teléfono, con sesión, en las 11 pantallas y un editor de cada tipo** (`admin_tareas.py … auditar`):
  - ningún desborde a 320, 375 ni 1440;
  - campos a 16 px o más;
  - lo fijo, solo la barra de guardar de los editores: 97 px a 375×667 (14,5 %) y 105–111 px a 320×568 (19,5 %).
  - Dos botones de texto de 22 px de alto («Marcar como comprobado hoy» y «Volver a todas las paradas de cada lugar») pasan a `btn btn-tertiary` (48 px).

### 10.4 Decisiones tomadas durante la etapa (para revisar)

1. **Barra del teléfono:** «Gestor de contenidos» pasa a 17 px en dos líneas, y por debajo de 368 px se oculta el arco del logo para que el nombre no choque con «Secciones». La otra opción era quitar el texto «Secciones» del botón, y se descartó porque un ícono solo es menos claro para quien no programa.
2. **Pasos del estado** en tres columnas iguales con una barra encima: llena hasta el paso actual, que va en negrita y con «(estado actual)» para lectores de pantalla. A 360 px, «En revisión» ocupa dos líneas.
3. **«Más acciones» plegado:** devolver con nota, retirar y borrar quedan a un toque, lejos de guardar y enviar.
4. **Chips de estado en lugar del selector «Estado»** en las listas: el mismo filtro, con los recuentos a la vista.
5. **Medios vacíos plegados** en el editor de paradas (modelos 3D, vídeos, panorámicas y vídeos 360°). El resto de los apartados empieza abierto en todos los formularios.
6. **Barra de guardar fija por debajo de 1280 px** (`xl`): en tabletas y portátiles chicos el formulario es largo y la columna lateral no entra.

## 11. Etapa C: identidad visual «caliza»

- **Rama:** `feat/identidad-caliza`, sobre el final de la etapa B (`d2491d1`).
- **De dónde sale:** la guía de diseño del proyecto («Visigodos / Identidad digital», propuesta 01, diciembre de 2026), un PDF que no está en el repo. Cómo se traslada a la app, con los tokens y la tabla de contrastes: [identidad-visual.md](identidad-visual.md).
- **Toca:** los tokens de `globals.css`, las fuentes (`app/layout.tsx`), el color de fondo del manifiesto y, para la serif y las esquinas, clases de 30 archivos: 29 componentes, públicos y del gestor, y la página del lugar. La roseta son dos clases de `globals.css`, que usan el pie (`SiteFooter`) y las imágenes que faltan (`SiteImage`). Sin cambios en `state/`, `data/` ni `domain/` (salvo un comentario de `types.ts`), en los textos, las rutas ni los flujos.
- **Comprobaciones:** `npm run typecheck`, `npm run lint`, `npm test` (31 archivos, 246 pruebas) y `npm run build` pasan. Hay dos pruebas nuevas:
  - `app/palette.test.ts` comprueba la tabla de contrastes sobre `globals.css`;
  - `components/design-tokens.test.ts` cubre ahora también el gestor y rechaza la serif por debajo de 22 px y las píldoras con texto.
- **Capturas** (fuera del repo):
  - `~/Documents/visigodos-rediseno/shots/etapaC-antes/` (final de la etapa B) y `shots/etapaC/`: 28 pantallas, el gestor incluido, a 390, 360, 375 y 1440, en claro y oscuro. «Mapa con ficha» repite el mapa en las dos series: desde la etapa A, el script no llega a abrir la ficha;
  - `shots/etapaC-admin/`: el resumen del gestor a 320, 375 y 1440;
  - `shots/etapaC-comparativa/`: antes y después lado a lado.
- **Cómo se hicieron:** como en la etapa A, sobre una build de producción, sin service worker y con movimiento reducido. El gestor, con una sesión real y sin guardar nada. La pasada a 1440 se repitió sobre una build nueva de la rama: la primera se cortó a la mitad porque cambió la build que se estaba sirviendo, y 28 capturas salieron sin estilos.

### 11.1 Qué cambió

| Parte | Antes (final de la etapa B) | Después |
|---|---|---|
| Paleta | Fondo gris cálido (`#F3F2EE`), tarjetas blancas, texto casi negro, acciones en negro (`#171717`) y etiquetas y logo en dorado oscuro. | La de la guía: caliza de fondo, marfil en tarjetas, piedra en rellenos y carbón en el texto. El granate es la marca, las acciones, la selección y las etiquetas. El verde vítreo marca lo «correcto», y el oro antiguo queda solo como ornamento. |
| Oscuro y alto contraste | Grises neutros casi negros, acciones en gris claro y etiquetas en dorado. | Derivados de la misma paleta: superficies carbón, texto caliza y un granate claro y apagado para las acciones, con texto carbón encima. El alto contraste usa el mismo mecanismo de antes. |
| Tipografía | Montserrat en la interfaz y Playfair Display en los títulos, también en tamaños chicos (el nombre de las tarjetas de lugar, «Ruta Visigoda» en la barra). 73 kB de fuentes precargadas. | Lato (400 y 700) en la interfaz y la lectura, y Noto Serif Display solo en títulos de 22 px o más. El nombre «Ruta Visigoda» pasa a 22 px; las tarjetas de lugar, los relatos, el monograma «RV» y «Gestor de contenidos», a Lato. 42,5 kB precargados. La escala de tamaños no cambia. |
| Esquinas | 16 px en campos y tarjetas, 24 px en hojas y píldoras en botones, chips, sellos y segmentados. | 4 px en campos, botones, chips y sellos, y 8 px en tarjetas y hojas. `rounded-full` queda solo para los círculos: puntos, botones de solo ícono, marcadores, interruptores y barras de progreso. |
| Ornamento | Ninguno. | La roseta cuadrifolia, el único patrón: una banda granate con rosetas de oro abre el pie de página. Nunca en las barras fijas. |
| Imágenes que faltan | Un degradado de color por lugar (`imageTone`). | Fondo piedra con la roseta en granate al 30 %. El dato `imageTone` sigue en el contenido, pero ya no colorea nada. |
| Reglas | El test de tokens dejaba fuera el gestor. | El test cubre toda la interfaz y exige las dos reglas nuevas (serif y píldoras). La tabla de contrastes se comprueba en cada `npm test`. |

### 11.2 Mediciones

- **JS de las rutas** (método A, gzip, contra `perf-etapaB.json`): entre +0 y +26 bytes en las 21 rutas medidas, el gestor incluido. Es ruido de compilación: la roseta es CSS, y como componente React habría sumado unos 300 bytes a todas las rutas.
- **Hoja de estilos común:** de 13,2 a 13,7 kB gzip (+504 bytes), por la paleta del oscuro, la roseta y las reglas nuevas.
- **Carga real** (método B, 390 px, caché fría): las fuentes pasan de 2 archivos y 72,8 kB a 3 y 42,4 kB, y cada una de las cuatro páginas pesa unos 30 kB menos. CLS 0 en las cuatro. LCP entre 68 y 136 ms (en la etapa B, entre 64 y 180).
- **Inventario de flujos** (contra `flows-etapaB.json`, 36 pantallas): 0 quitados y 0 agregados.
- **Teléfono:**
  - ningún desborde a 320 ni a 360 en las 14 rutas de `ancho.py`;
  - los 10 campos de texto de `campos.py`, a 17 px;
  - lo fijo, igual que en la etapa A: a 375×667, 65 px (9,7 %) en general y 137 px (20,5 %) en la ficha desplazada y en la parada de la visita.
- **Contraste:** todos los pares de la tabla de [identidad-visual.md](identidad-visual.md#7-tabla-de-contrastes) llegan a su mínimo en claro y en oscuro. El texto de lectura queda entre 11,7:1 y 15,6:1, el granate como texto entre 7,6:1 y 9,5:1, y el texto de los botones principales entre 7,6:1 y 9,5:1.

### 11.3 Decisiones tomadas durante la etapa (para revisar)

1. **En oscuro, el granate es claro** (`#D8AEB0`) y lleva texto carbón. Sobre el fondo oscuro, ningún granate da a la vez 7:1 con texto marfil encima y 3:1 como borde de selección, porque las dos condiciones piden luminancias opuestas.
2. **Colores de estado:** la guía no los trae. Se conserva el ámbar de aviso, que no es el oro. El verde vítreo, que la guía destina a categorías y mapas, pasa a ser el «correcto», siempre con su símbolo y su texto. El azul mineral no se usa.
3. **Márgenes de 16 px en el teléfono.** La guía pide entre 24 y 64 px; se mantienen los 16 px de la etapa A para que todo entre desde 320 px. En escritorio son 40 px.
4. **Etiquetas en granate y sin mayúsculas.** La guía las pone en mayúsculas, pero la app no usa versalitas desde la etapa A.
5. **Un solo patrón:** de los tres de la guía se usa la roseta cuadrifolia, porque la guía recomienda elegir uno. No se usan las celdillas romboidales ni los círculos secantes.
6. **Los degradados por lugar desaparecen:** todas las imágenes que faltan se ven igual (piedra y roseta), pero el dato se conserva por si se quiere volver a usar.
7. **Los íconos de la app instalada** (`public/icons`) no cambian. El logo de la interfaz conserva su forma y toma el granate.

## 12. Arreglo: el visor 3D quedaba chico (rama `fix/visor-3d-tamano`)

Pasaban dos cosas a la vez:

- **El marco se achicaba al abrir.** `<model-viewer>` trae en su shadow DOM una altura propia de 150 px (`:host`). Nadie la pisaba, así que la proporción de `VIEW_FRAME` (4:3 en el teléfono, 16:9 en escritorio) no se aplicaba: la portada medía 343×257 a 375 px y el visor abierto, 343×150 (656×150 en escritorio). Rompía la regla de 4.3 («al abrir, el visor ocupa el mismo marco»).
- **El modelo se veía chico dentro del marco.** model-viewer encuadra la esfera que envuelve al modelo, para que no se corte en ningún giro, y parte de 75°, casi a ras del suelo. Un yacimiento, ancho y bajo, quedaba como una franja finita.

Qué cambió ([StopModels.tsx](../web/src/components/tour/StopModels.tsx)):

- `h-auto` en el visor: ocupa el mismo marco que su portada.
- Los modelos que giran parten de 60° (y «Vista inicial» vuelve ahí): se ve la planta entera y el encuadre sigue siendo el de la esfera, así que nada se corta. Las piezas modeladas desde fotos, que solo se ven de frente, conservan los 75°: desde arriba mostrarían el canto, que las fotos no registraron.
- **«Ampliar»** (texto nuevo), en la grilla de controles, abre el modelo en un diálogo. En el teléfono va a pantalla completa, con el lienzo a todo el ancho; con lugar de sobra (variante `roomy` en `globals.css`), es una ventana del ancho de `max-w-wide` sobre la página atenuada (72 rem en la etapa B; 75 rem desde la etapa C, apartado 13.4); acostado (`landscape-short`), los botones van en columna al lado. Dentro, todo gesto mueve el modelo (`touch-action: none`). Usa `useFocusTrap`: Escape, «Cerrar» o un toque fuera lo cierran y el foco vuelve a «Ampliar». Se dibuja en `<body>`, así que funciona también en la ficha del asistente y del mapa. Sirve en iPhone, que no tiene pantalla completa de elementos.

| Tamaño | Visor en línea, antes | Visor en línea, ahora | Ampliado |
|---|---|---|---|
| 375×667 | 343×150 | 343×257 | 375×411 |
| 390×844 | 358×150 | 358×269 | 390×588 |
| 360×800 | 328×150 | 328×246 | 360×544 |
| 1440×900 | 656×150 | 656×369 | 1104×668 |
| 320×568 | — | 288×216 | 320×286 |
| 667×375 y 844×390 | — | sin cambio de marco | 451×291 y 628×306, botones al lado |

En el Conjunto del santuario a 390×844, el modelo pasa de unos 43 px de alto a unos 118 px en línea. Sin desborde a ningún ancho y todos los botones del diálogo dentro de la pantalla, con 44 px o más. Sin conexión (visita de Guarrazar descargada con un perfil limpio, 19,9 MB, red cortada) abren el visor y el diálogo. JS de primera carga: de +0,65 kB (fichas) a +1,72 kB (visita guiada). Los visores 360° y de vídeo no cambian: `ViewControls` solo acepta clases extra, por defecto ninguna.

Queda como estaba: en un teléfono acostado, el marco 4:3 en línea (635×476 a 667×375) es más alto que la pantalla, como las portadas y los visores 360°, que comparten `VIEW_FRAME`. Para esa posición está «Ampliar». Capturas fuera del repositorio, en `visigodos-rediseno/shots/visor-3d/`.

## 13. La etapa C, unida a `feat/carga-previo`

- **Qué y por qué:** el PO aprobó la etapa C el 9 de diciembre de 2026. Deja de ser solo para presentar y va a `main` junto con `feat/carga-previo`. Las dos ramas salen del final de la etapa B (`d2491d1`).
- **Cómo:** `git merge --no-ff feat/identidad-caliza` desde `feat/carga-previo` (que estaba en `490c8ec`), commit `507cab6`. Los ajustes van en el commit siguiente.
- **Criterio:**
  - en lo visual manda caliza: tokens y paleta, Lato y Noto Serif Display, logo, cenefa y componentes rediseñados;
  - en el comportamiento manda `feat/carga-previo`: la etiqueta «Pendiente de validación» y las reglas del asistente, los pódcast, «Versión demo» solo con contenido demo, el sello del Ministerio oculto hasta que llegue el logotipo, los créditos sin corchetes, «Ocultar en la web» y el arreglo del visor 3D (apartado 12).

### 13.1 Conflictos

| Archivo | Qué chocaba | Cómo quedó |
|---|---|---|
| `web/src/app/globals.css` | Solo el comentario de cabecera. Chocaban el de la etapa B, que la rama del visor dejó debajo de sus variantes, y el de caliza. | Arriba, las variantes `roomy` y `landscape-short` del visor ampliado; debajo, el comentario y los tokens de caliza. |
| `docs/rediseno-visual.md` | Las dos ramas sumaban un apartado 11. | La etapa C sigue como 11 y el arreglo del visor pasa a ser el 12, sin otros cambios. |

Las dos ramas tocaban otros siete archivos, que se combinaron solos porque cambiaban líneas distintas: `CLAUDE.md`, `ExploreHome`, `SiteFooter`, `PlacePanel`, `DemoBadge`, `UtilitySheet` y `domain/types.ts`. Se revisaron uno por uno: caliza solo cambia clases (esquinas, serif, la cenefa del pie) y el comportamiento de `feat/carga-previo` sigue entero.

### 13.2 Lo nuevo de `feat/carga-previo`, en caliza

`design-tokens.test.ts` ya pasaba sobre lo nuevo: no hay píldoras con texto ni serif por debajo de 22 px. Casi todo usa las clases compartidas que caliza rediseñó, así que tomó la identidad sin cambios:
- **`StopPodcasts`:** el título en serif de 22 px, como «En vídeo» y «En 3D»; el nombre en Lato; la foto con `rounded-card`.
- **El editor de pódcast del gestor:** las mismas tarjetas y botones que los otros medios de la parada.
- **El diálogo «Ampliar»:** `bg-ivory`, `bg-scrim`, `rounded-card`, `shadow-overlay`, `btn btn-secondary` y los `chip` de `ViewControls`.
- **«Ocultar en la web»:** un `CheckField` del gestor.
- **Las marcas de los datos pendientes en las páginas legales:** `rounded-sm`, que en Tailwind 4 mide 4 px, como `rounded-control`.

Lo que cambió, en el commit de ajustes:
- **«Pendiente de validación»** (`PendingValidation`): esquinas de 4 px (`rounded-control`) en lugar de 6 (`rounded-md`), como todos los sellos de caliza. Los colores no cambian: texto en tinta sobre `warn-soft`, y el ámbar en el contorno y en el reloj. Medido en pantalla con los colores calculados:
  - texto: 13,2:1 en claro y 14,1:1 en oscuro;
  - reloj y contorno: 5,5:1 y 7,2:1;
  - contorno contra lo que lo rodea: entre 5,7:1 y 8,0:1;
  - Lato de 15 px en negrita y 28 px de alto.
- **El sello de evidencia** (`EvidenceBadge`), que va justo encima, y **el de demo** (`DemoBadge`, el que muestra `DemoContentBadge`): también a 4 px. Caliza los había dejado en 6 y, junto a la etiqueta nueva, la diferencia se veía.
- **El marco blanco del logotipo del Ministerio** (`SiteFooter`): a 4 px. Sigue sin mostrarse hasta que llegue el archivo.
- **Un comentario de `globals.css`** que todavía decía que botones y chips son píldoras.

Quedan en 6 px, como los dejó caliza, para decidir aparte: los dos sellos de `ServiceCard`, el rótulo del mapa y el crédito sobre las fotos (`SiteImage`). El marcador cuadrado del mapa y las casillas de `Flairs` son formas con significado, no sellos.

### 13.3 Comprobaciones y mediciones

- **Comprobaciones:** `npm run typecheck`, `npm run lint`, `npm test` (35 archivos, 265 pruebas) y `npm run build` pasan. Typecheck y test pasan también sobre el commit del merge solo.
- **JS de las rutas** (método A, gzip, contra `perf-etapaB.json`; resultados en `perf-merge-caliza.json`):
  - el máximo, +2,25 kB, está en la visita guiada y en el recorrido de ruta (el presupuesto era +5 kB por ruta pública);
  - las fichas, +1,20 kB; el mapa, +1,99 kB; el asistente, +1,07 kB;
  - el resto de las rutas públicas, entre +0,10 y +0,12 kB, y el gestor, +0,17 kB.

  Es lo que suman la etiqueta, los pódcast y el diálogo «Ampliar»: caliza no agrega JS.
- **Hoja de estilos común:** 13,9 kB gzip, +711 bytes sobre la etapa B. Caliza suma 504; el resto son las variantes y el diálogo del visor.
- **Fuentes** (método B, 390 px, caché fría): 3 archivos y 42,4 kB en las cuatro páginas, igual que en la etapa C (en la B eran 2 archivos y 72,8 kB). El ahorro de caliza se mantiene. CLS 0 en las cuatro páginas; LCP entre 68 y 204 ms, en una sola pasada.

### 13.4 Pruebas en pantalla

**Cómo se hicieron:** sobre una build de producción (`next start`, puerto 3002), sin service worker y con movimiento reducido, en claro y oscuro, a 375×667, 390×844, 360×800 y 1440×900. Las capturas (94) están fuera del repo, en `~/Documents/visigodos-rediseno/shots/merge-caliza/`, con las mediciones en `informe-v1.json`, `informe-demo.json` e `informe-demo-visita.json`.

- **Con la versión publicada (v1):**
  - la portada;
  - el pie con la cenefa, sin el sello del Ministerio ni corchetes, y sin sellos de demo;
  - el visor 3D del Centro de interpretación en la página (343×257, 358×268, 328×246 y 656×369) y ampliado (375×411, 390×588, 360×544 y 1152×668). Todos los botones del diálogo quedan dentro de la pantalla y miden 44 px o más; al cerrar, el foco vuelve a «Ampliar»;
  - la panorámica 360°;
  - en el gestor, la ficha de «El territorio de Guarrazar» con «Ocultar en la web», sin marcar y sin guardar nada.

  Sin errores de página.
- **El diálogo ampliado mide 1152×668 a 1440,** no 1104×668 como en el apartado 12. Usa `max-w-wide`, que caliza llevó de 72 a 75 rem: 1200 px, el contenedor de la guía.
- **Desborde:** ninguno a 320 ni a 360 en 21 rutas: las 14 de `ancho.py`, más la ficha del Centro, la ruta del territorio y su recorrido, créditos, aviso legal, `/admin` y `/admin/rutas`. Tampoco a 320 en el diálogo ampliado ni en la ficha de ruta del gestor.
- **Sin conexión:** la visita de Guarrazar se descargó con un perfil limpio (21,5 MB) y se cortó la red. La visita abre, y en la parada 2 abren el visor 3D (358×268), el diálogo ampliado (390×592) y la panorámica 360°.
- **«Pendiente de validación»:** la v1 publicada no tiene afirmaciones (`claims` y `stories` están vacíos), así que hoy no llega ninguna a la pantalla. Para verla en su sitio:
  - se hizo una segunda build con el catálogo demo, en una copia de `web/` sin `.env.local` y fuera del repo;
  - se insertó en afirmaciones reales el HTML del componente, generado con `renderToStaticMarkup`;
  - se comprobó en la ficha (Huerta de Guarrazar, «En qué se basa»), en la visita (recorrido «Del tesoro al territorio», parada 1, al abrir «En qué se basa este texto») y en las fuentes del asistente («¿Qué es el Tesoro de Guarrazar?»).

  Se lee bien en los dos modos y a los cuatro tamaños; los contrastes están en 13.2. Esa build mostró además el sello «Demo» con el catálogo demo, que con la v1 no aparece.

### 13.5 Para probar después de publicar la versión 2

- Los pódcast: la v1 no tiene ninguno.
- «Pendiente de validación» con afirmaciones reales en la ficha, la visita y las fuentes del asistente, y la frase «pendiente de validación» en las respuestas que usan una.
- «El territorio de Guarrazar» en cuatro paradas y, si se marca y se publica, «Ocultar en la web».

## Apéndice: qué se tomó de la skill `design-taste-frontend` y qué no

Se aplicó la parte que vale para cualquier interfaz: un solo sistema (un par de botones, un estilo de tarjeta, una escala de radios y un aspecto de enlace), bordes de contenido parejos, como máximo dos niveles de cajas, una escala de títulos, contraste, objetivos de 44 px o más, foco visible y movimiento reducido.

No se aplicó la parte pensada para sitios de empresa: animación de entrada de la portada, «momentos» con movimiento, elevación y zoom al pasar el cursor, «una sección por pantalla», el gate de la skill (que comprueba una página estática de marketing) y el reparto de paletas y tipografías. Choca con las reglas de este encargo: sin colores ni fuentes nuevas, sin efectos decorativos y una app de uso en el campo, no una landing.
