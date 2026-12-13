# Servicios cercanos (Google Maps)

En la ficha de cada lugar, el apartado «Servicios cercanos» —y en `/servicios`, «Servicios cercanos, según Google Maps»— muestra dónde comer, dormir, aparcar o encontrar una farmacia cerca, con los datos de Google Maps. No hay que curar nada: Google dibuja la lista en el navegador y la app no guarda nada de lo que devuelve.

## Qué ve el visitante

- **Cerrado al principio.** Debajo de los datos de visita aparece «Servicios cercanos» con una línea que dice qué hay dentro y que viene de Google Maps. Hasta que el visitante lo abre, la página no carga nada de Google.
- **Al abrirlo**, cuatro opciones: Comer, Dormir, Aparcar y Farmacia, con Comer elegida. Cada una muestra hasta 8 sitios de Google Maps, con su atribución arriba. Al tocar uno aparece su ficha compacta de Google, con «Volver a la lista» y «Cómo llegar».
- **Enlaces de respaldo.** Debajo, siempre, cuatro enlaces que abren la búsqueda en Google Maps («restaurantes cerca de <lugar>, <pueblo>»…), con la URL oficial `https://www.google.com/maps/search/?api=1&query=…`. No usan la clave.
- **Sin red**, el apartado dice que no se pueden cargar los resultados y deja los enlaces. **Si Google falla** (red, clave rechazada, cuota o 15 segundos sin respuesta), dice «Google Maps no responde ahora» y deja los enlaces. La ficha sigue funcionando.
- **Solo en la página** `/lugares/<slug>` y en `/servicios`: nunca en el panel que se abre junto al mapa de la app, para que los resultados de Google no aparezcan sobre él.

## En /servicios

- Debajo de las empresas de la red y de «Cómo ordenamos los servicios», la sección «Servicios cercanos, según Google Maps» (`components/services/NearbyServicesFinder.tsx` en el servidor, la misma `NearbyServicesSection` con `variant="directory"` en el navegador).
- **Selector de lugar**: los lugares del catálogo con coordenadas utilizables, agrupados por pueblo (`placesByTown`: los pueblos en el orden del escaparate, los lugares por nombre). Cada uno con el mismo radio y los mismos enlaces que en su ficha (`nearbyPlace`).
- **Nada a Google hasta elegir una categoría**: no hay ninguna elegida al llegar; cambiar de lugar vuelve a dejarla sin elegir. No usa la ubicación del visitante.
- Dice que no son empresas de la red y que el orden lo pone Google; «Cómo ordenamos los servicios» aclara que sus criterios valen para las empresas de la red.
- En escritorio, dos columnas (lugar, opciones y enlaces a la izquierda; resultados a la derecha); en el móvil, una sola, con los enlaces al final.
- **Sin empresas de la red publicadas** (cuenta de `services()` del catálogo publicado, no una variable de entorno) y con la sección de Google a la vista, `/servicios` es solo la parte de Google: sin el recuadro «Todavía no hay empresas adheridas en la red», sin «Cómo ordenamos los servicios» ni la invitación con el contacto, con un subtítulo que no habla de la red y una entrada de la sección sin frases sobre la red. Sin clave de Google, la página sigue como antes. Con empresas, todo queda igual.

## Qué se pide a Google (`src/domain/nearby-services.ts`)

| Opción | Tipos de Google | Orden |
| --- | --- | --- |
| Comer | `restaurant` (tipo principal) | Más cerca |
| Dormir | `lodging` | Más cerca |
| Aparcar | `parking` | Más cerca |
| Farmacia | `pharmacy` | Más cerca |

- **Círculo, no sesgo.** La petición usa `locationRestriction` con centro y radio: Google no devuelve nada fuera del círculo. Dentro, todo se ordena por distancia al lugar (`rankPreference: DISTANCE`); antes Comer y Dormir iban por popularidad, que podía poner primero un sitio conocido a 2 km antes que uno en la puerta.
- **Radio.** Unos 500 m donde los lugares de la ruta están juntos (al menos otros 4 a menos de 1,5 km: el casco de Toledo) y unos 3 km donde están dispersos (Guadamur, Polán, el campo). Se calcula con el propio catálogo, sin nombrar pueblos en el código. El centro son las coordenadas del lugar.
- **8 resultados** por opción.
- **Una lista por lugar y opción**, creada la primera vez que se elige y conservada mientras la página está abierta: volver a una opción (o a un lugar en `/servicios`) o cerrar y abrir el apartado no vuelve a pedir nada a Google.
- **Mientras una lista carga**, las opciones (y el selector de lugar en `/servicios`) no responden: los clics repetidos no lanzan búsquedas.
- **Tope de 40 búsquedas por pestaña** (`NEARBY_SEARCH_CAP`), contadas en memoria (`takeSearch` en `lib/google-maps.ts`) entre las fichas y `/servicios`; se reinicia al recargar. Las listas ya hechas siguen a la vista; al llegar al tope, un aviso y los enlaces a Google Maps. Las fichas compactas de un sitio tocado no cuentan.

## Cómo se carga (`src/lib/google-maps.ts`)

- El script de la Maps JavaScript API (`v=weekly`, `language=es`, `region=ES`, `loading=async`) se añade al abrir el apartado por primera vez y solo una vez por página. Solo se importa la librería `places`. No se crea ningún mapa de Google.
- El servidor (`components/place/NearbyServices.tsx`) decide si el apartado existe y calcula el radio y los enlaces; la página se lo pasa a la ficha. El navegador (`NearbyServicesSection.tsx`) solo lleva el apartado cerrado y los enlaces, y la parte de Google va en su propio trozo de JavaScript (`NearbyResults.tsx`, con `React.lazy`).
- Medido contra main (11/12/2026): las fichas `/lugares/<slug>` suman 2,2 kB sin comprimir (0,7 kB con gzip); `/mapa` y `/tu-guia`, 18 bytes; el resto de rutas públicas, nada. El trozo de Google pesa 5,6 kB (2,5 kB con gzip) y solo se descarga al abrir el apartado.
- `gm_authFailure` (clave rechazada), `gmp-error` y un tiempo máximo de 15 segundos ponen el apartado en modo de error.

## Qué no se hace

- No se guarda nada de Google: ni en Supabase, ni en archivos, ni en el almacenamiento del dispositivo, ni en la descarga sin conexión. El service worker no toca peticiones de otros orígenes, así que tampoco las guarda. El sitio elegido (su identificador y su posición) solo vive en memoria mientras se ve su ficha.
- No se muestran resultados de Google sobre el mapa de la app.
- No se tapa ni se cambia la atribución de Google: el CSS solo usa las propiedades que Google documenta.
- No se usa la API REST de Places ni la antigua; solo el Places UI Kit de la Maps JavaScript API.

## Aspecto y accesibilidad

- **Estilos de caliza** en `src/app/globals.css`, con las propiedades `--gmp-mat-*` y `--gmp-*-border-radius`: Lato, colores de la paleta, esquinas de 4 y 8 px, el tamaño de texto de la app (también «Texto más grande») y su modo claro u oscuro (`color-scheme: inherit`). La atribución conserva sus colores (gris en claro, blanco en oscuro).
- La lista va en una caja con borde y fondo propios, separada del contenido de la app, como pide Google.
- El título es un botón con `aria-expanded`. Las opciones son botones con `aria-pressed`. El estado («Comer: 8 resultados de Google Maps a menos de 500 m.») se anuncia en una región viva. La lista y la ficha son regiones con nombre («Resultados de Google Maps», «Sitio elegido, de Google Maps»). El foco pasa a la ficha al elegir un sitio y vuelve a la lista con «Volver a la lista».

## Configuración

`NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` en `web/.env.local` y en Vercel. Es una clave de navegador:

- Restricción de aplicación: referentes HTTP, `http://localhost:3007/*` y la URL de producción.
- Restricción de API: Maps JavaScript API y Places UI Kit.
- Se lee al compilar: cambiarla exige una build nueva.
- Vacía o ausente, el apartado no aparece y nada se rompe.
- Nunca `GOOGLE_MAPS_API_KEY`: una clave de servidor no debe llegar al navegador.

## Coste

Google cobra el SKU **Places UI Kit Query** (categoría Essentials) por cada lista o ficha que se carga, sin importar los campos que muestre. Precio publicado: 10.000 gratis al mes por proyecto, luego 1,00 USD por cada 1.000 (hasta 100.000), 0,80 USD hasta 500.000, y menos a partir de ahí.

- Abrir el apartado de una ficha: 1 petición (la lista de Comer). Llegar a `/servicios`: 0, hasta elegir una opción.
- Cada otra opción (o, en `/servicios`, cada lugar y opción) elegida: 1 más. Cada sitio tocado: 1 más. Como mucho 40 listas por pestaña.
- Volver a una opción ya vista, o cerrar y abrir: 0.
- Cargar la Maps JavaScript API sin mapa no cobra «Dynamic Maps», que solo se cobra al cargar un mapa.

Fuentes: [precios](https://developers.google.com/maps/billing-and-pricing/pricing), [SKU de Places](https://developers.google.com/maps/billing-and-pricing/sku-details), [Places UI Kit](https://developers.google.com/maps/documentation/javascript/places-ui-kit/overview).

## Textos legales

El aviso legal («Datos de Google Maps») y la página de privacidad («Servicios cercanos (Google Maps)» y Google en «A quién llegan») dicen que la app muestra datos de Google Maps y enlazan las [Condiciones adicionales de Google Maps](https://maps.google.com/help/terms_maps/) y la [Política de privacidad de Google](https://policies.google.com/privacy).
