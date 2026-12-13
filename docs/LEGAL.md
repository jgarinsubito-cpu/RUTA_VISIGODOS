# Textos legales y créditos

Páginas: `/aviso-legal`, `/privacidad`, `/cookies`, `/accesibilidad` y `/creditos`. Se enlazan desde el pie del sitio (`components/legal/SiteFooter.tsx`) y desde el menú lateral, que también los ofrece en el asistente, el mapa y los recorridos guiados, donde no hay pie. El formulario de alta enlaza la privacidad.

El pie presenta a la Asociación Urbs Regia como validadora (`VALIDATOR`) y lleva la mención obligatoria de la ayuda (`FUNDING`).

## De dónde salen

- `web/src/data/legal.ts`: datos del titular, servicios que reciben datos, plazos, créditos del equipo y texto de la ayuda. Un solo sitio, para que las páginas no se contradigan.
- `web/src/domain/credits.ts`: créditos de cada imagen, locución, modelo 3D y mapa, y las fuentes de las afirmaciones publicadas. Se calculan del catálogo publicado: al publicar una foto o una fuente nueva, aparece en `/creditos`.
- La página de privacidad nombra el proveedor del asistente que está configurado en el servidor: Claude con `ANTHROPIC_API_KEY`; si no, DeepSeek con `DEEPSEEK_API_KEY`; si no, ninguno.

## Antes de publicar la versión 1.0

Los valores entre corchetes (`[…]`) nunca se ven tal cual: en las páginas aparecen resaltados como «Dato pendiente» o «Pendiente de confirmar» (`Val` y `pendingLabel` en `LegalPage.tsx`), y los créditos del proyecto con un nombre o una función por confirmar no se muestran hasta confirmarlos (`confirmedProjectCredits()`). `pendingLegalFields()` los lista. Faltan:

1. **Titular**: razón social, NIF, domicilio, Registro Mercantil, correo de contacto y de protección de datos. Hay que decidir si es Súbito Red Desarrollos o SNEO Mestizaje Projects.
2. **Dominio** de la app.
3. **Alojamiento**: proveedor, ubicación de los servidores y plazo de conservación de sus registros.
4. **Supabase**: región del proyecto (mejor en la UE).
5. **Asistente**: usar Claude (Anthropic) en producción. DeepSeek trata los datos en China, sin decisión de adecuación. Hay que confirmar las garantías del contrato (cláusulas tipo) y el plazo de conservación del proveedor. El asistente recibe las necesidades de accesibilidad marcadas, que pueden ser datos de salud.
6. **Mapa base**: proveedor de teselas para producción. Los servidores de OpenStreetMap no admiten uso intensivo.
7. **Cuentas inactivas**: confirmar el plazo (se propone 24 meses) y poner en marcha el aviso y el borrado.
8. **Créditos**: confirmar las funciones del equipo y los colaboradores. Faltan los créditos de voz, guion y producción de las locuciones (campo `credit` de cada audio) y los de las fotos.
9. **Ayuda del Ministerio** (hecho el 10/12/2026; logotipo cambiado el 11/12/2026): la convocatoria exige el texto «Actividad subvencionada por el Ministerio de Cultura» con el logotipo actualizado del Ministerio. El sello (logotipo y frase) se ve en el pie y en `/creditos`. Desde el 11/12/2026 el logotipo es el conjunto en color «Ministerio de Cultura + Industrias Culturales» (CCIC) que entregó el PO, sin tocar, en `web/public/logos/ministerio-de-cultura-ccic.png` (513 × 134, PNG transparente de 21 kB; no hace falta optimizarlo). No trae margen propio: la zona de respeto la da la placa marfil (`--logo-plate`, relleno de 12 px), que va también en modo oscuro porque las letras negras y el verde claro están pensados para fondo blanco. Se dibuja a 320 px de ancho como máximo (a 2× el archivo da 1,6 píxeles por punto) y se encoge con la pantalla desde 320 px. No hay versión vectorial ni más grande: si llega, se cambia el archivo y `FUNDING.logo` (ruta y tamaño en píxeles); el test `pending-values.test.ts` comprueba que el tamaño coincide con el del archivo.
10. **Urbs Regia**: aprobar el texto que la presenta en el pie (`VALIDATOR`).
11. **Accesibilidad**: fecha de la auditoría externa (WCAG 2.2 AA).
12. **Revisión jurídica**: cuando un abogado revise los textos, poner `reviewedByLawyer: true`. Así desaparece el aviso de borrador.

Si se añade analítica o cualquier almacenamiento que no sea estrictamente necesario, hay que añadir un aviso de consentimiento y actualizar `/cookies`. La tabla de esa página debe seguir las claves de almacenamiento del código.

## Idiomas

La app se puede usar en nueve idiomas (docs/adr/0001-internacionalizacion.md). Los textos legales (aviso legal, privacidad, cookies, accesibilidad) solo tienen valor en español. Hasta tener una traducción revisada por un abogado, en los demás idiomas se traduce el marco de la página (títulos, navegación, fecha) y el texto legal se muestra en español, marcado con `lang="es"` y con un aviso visible. La frase obligatoria de la ayuda del Ministerio se muestra siempre en español. Orden propuesto para traducir: privacidad, cookies, accesibilidad y aviso legal. La cookie `NEXT_LOCALE` (idioma elegido, 1 año, sin seguimiento) está en la tabla de `/cookies`.
