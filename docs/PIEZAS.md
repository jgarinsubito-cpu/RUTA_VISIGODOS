# Piezas de museo

Una pieza de museo une un lugar de la ruta con el museo que guarda lo que salió de él. La definición funcional lo llama «esta pieza viene de…».

- En la ficha del **lugar de origen** aparece «Lo que se halló aquí: hoy está en…». Si la pieza está vinculada a una parada, aparece también en esa parada del recorrido guiado.
- En la ficha del **museo** aparece «Piezas de la ruta en este museo».
- Cada pieza lleva:
  - material, datación, inventario y titular;
  - una descripción;
  - la **cartela transcrita tal cual**;
  - sus **afirmaciones**, con nivel y fuente, que también usa el asistente;
  - sus fotos.
- **Las fotos solo se muestran con permiso del museo** (`permission: "granted"`) y, si lo exige, también del titular de la pieza (Ministerio de Cultura, JCCM…). Sin permiso, la pieza se publica sin foto y el gestor avisa.

Código:

- tipo `Piece` en `domain/types.ts`;
- `components/shared/PieceCard.tsx`;
- gestor en `/admin/piezas`;
- reglas en `validateCatalog`;
- migración `20261111120000_pieces.sql`.

## Contenido: `contenidos/piezas.json`

- `museos`: museos que aún no son lugares de la ruta. El importador los crea como lugares. Hoy solo está el Museo de Santa Cruz. Las piezas pueden estar también en un lugar que ya existe (el Museo de los Concilios es `museo-concilios`, de la configuración).
- `piezas`: cada pieza con su museo, su origen (`lugar` y, si procede, `parada`), los datos de la cartela, sus fotos (en `contenidos/piezas/`) y sus afirmaciones.
- `fuente` es la fuente general de las afirmaciones; `fuentes` da la de cada museo (las cartelas del Museo de los Concilios).
- Las afirmaciones entran en la tabla de validación (`tabla_validacion.py`), en un grupo por museo («Piezas del Museo de Santa Cruz», «Piezas del Museo de los Concilios»). Cuando Rojas o Urbs Regia las validan, `aplicar_validacion.py` guarda la decisión en `piezas.json`. Solo las validadas llegan al gestor.

## Estado (14/11/2026)

### Museo de Santa Cruz

| Pieza | Origen | Pendiente |
| --- | --- | --- |
| Trientes de Ervigio, Égica y Witiza | Vega Baja, parada 4 | Validar; permiso de foto |
| Placa decorativa | Finca «El Mono», El Carpio de Tajo (no es lugar de la ruta) | Validar; permiso de foto |
| Fragmento de sarcófago con orantes | Desconocido (siglos IV-V) | Validar; permiso de foto |
| Hebilla de cinturón y fíbula trilaminar | **Cartela ilegible en la foto** | Confirmar datación, procedencia e inventario; validar; permiso |

### Museo de los Concilios

23 piezas: 18 de las fotos de Inma Guiu (SNEO), tomadas en sala en noviembre de 2026, y 5 de la bibliografía del museo. Crédito: «Foto: Inma Guiu (SNEO) · Museo de los Concilios». Todas con el permiso de foto pendiente y las afirmaciones en borrador.

| Pieza | Origen | Pendiente |
| --- | --- | --- |
| Pilastra de San Salvador (reproducción) | Sin vincular: es reproducción; el original sigue en El Salvador | Validar |
| Relieve de San Lucas | Miradero, Toledo (no es lugar de la ruta) | Validar |
| Inscripción rítmica | «Los Hitos», Arisgotas, Orgaz (no es lugar de la ruta) | Confirmar lectura de la cartela; validar |
| Inscripción «TI DOMINI» | Sin vincular: Toledo; la cartela dice Vega Baja, Revuelta (1973) «¿Vega Baja?» | Confirmar procedencia; validar |
| Inscripción «QUI CREDIT IN EUM…» | Sin vincular: igual que la anterior | Confirmar procedencia y capítulo; validar |
| Capitel con ciervo | Escalona según la cartela; «Toledo» en Revuelta (1973) | **Procedencia en duda**; validar |
| Placa nicho | Cigarral del Aserradero, Toledo | Validar |
| Fragmentos de credo epigráfico | Vega Baja | Validar |
| Imposta | Vega Baja | **Sin foto de la pieza**; validar |
| Friso con hojas de acanto | Vega Baja | Validar |
| Friso con flores octopétalas | Vega Baja | **Material ilegible**; validar |
| Friso con cruz patada | Procedencia desconocida | Validar |
| Arqueta (píxide) de hueso | Vega Baja | Falta la descripción de la cartela; interpretación (samaritana) de la guía de la Junta; validar |
| Llave de bronce (DO2010/3/3) | Vega Baja | Validar |
| Capitel con pencas y volutas | Vega Baja | Validar |
| Columnilla de mármol | Vega Baja | Confirmar que la cartela es de esta pieza; validar |
| Basa prismática | Vega Baja | Validar |
| Fuste octogonal | Vega Baja | Validar |
| Reproducciones de las coronas de Guarrazar | Sin vincular: son reproducciones | Cartela actual; validar |
| Placa de las Tamujas | Malpica de Tajo (no es lugar de la ruta) | **Sin foto**; validar |
| Lápida de Imma Frita (579) | Vega Baja | **Sin foto**; comprobar que sigue expuesta; validar |
| Lápida de Sagenis (562) | Vega Baja | **Sin foto**; comprobar que sigue expuesta; validar |
| Capiteles visigodos de la nave de San Román | Elementos del edificio | **Sin foto**; validar |

**Fuentes bibliográficas.** Además de las cartelas, las afirmaciones citan su propia fuente (campo `fuente` de la afirmación): la guía de Matilde Revuelta (Ministerio de Educación y Ciencia, 1973), la guía actual de la Junta de Castilla-La Mancha y el artículo de Caballero Klink y Gómez García en el Boletín del MAN 35 (2017). Las atribuciones de esas fuentes van con nivel I.

No se han incluido, por falta de cartela legible o por no ser de época visigoda: las piezas romanas de Carranque (inscripción de Teodosio, atalaje de carro, aplique de mobiliario, plato), el cuenco de Pantoja, los ladrillos de los siglos IV-V, las placas con crismón y aves y con decoración geométrica, la cruz, los trientes, la pila, el colgante, el pendeloque, el osculatorio, la placa de cinturón liriforme, la otra columnilla y la basa de molduras escalonadas.

### Fotos

**Cómo se ven.** La foto de una pieza nunca se recorta: en su tarjeta (`PieceCard`) va entera, centrada sobre piedra y, si es vertical, con 384 px de alto como máximo. Las fotos verticales de lugares y paradas (las coronas del Museo de los Concilios, una pilastra) también se ven enteras en la cabecera de la ficha, en la de la parada y en la galería (`showsWhole` en `components/shared/SiteImage.tsx`). Las horizontales siguen recortándose con su foco, y las tarjetas recortan siempre.

**Santa Cruz.** Permiso del museo concedido (11/12/2026): las fotos ya se muestran. Son de Inma Guiu (confirmado por el PO el 13/12/2026): el crédito es «Foto: Inma Guiu (SNEO) · Museo de Santa Cruz · Imagen mejorada con IA». Son provisionales, sacadas de las enviadas por WhatsApp. Para sustituirlas por las de alta calidad, se guardan con el mismo nombre en `contenidos/piezas/`. La autoría va en el crédito de cada foto.

El 10/12/2026 el PO decidió marcar las 4 fotos con permiso para que se vean: `"permiso": "concedido"`, con la nota en `permiso_nota`. Ese mismo día se subieron desde `/admin/piezas` con la sesión del gestor y quedaron en revisión, con el crédito provisional «Foto: Museo de Santa Cruz» (pendiente de que lo confirme el PO).

El 11/12/2026 el PO fijó el crédito de las 4 fotos: «Foto cedida al proyecto · Museo de Santa Cruz», sin nombre de autor hasta que se confirme la autoría. Está en `piezas.json` y en el campo «Crédito» de cada foto de la pieza en `/admin/piezas` (`images[].credit` del registro).

**Fotos mejoradas con IA (11/12/2026).** El PO entregó versiones nuevas de las fotos de las 26 piezas (22 de Concilios y 4 de Santa Cruz), de MC01–MC04 (paradas de Concilios; MC01 es también la foto principal del lugar), de las 6 fotos de pódcast de Concilios y de la foto principal del Museo de Santa Cruz. Todas salieron de Magnific AI: lo declaran sus credenciales C2PA («enhance-magnific-precision», contenido compuesto con medios generados por IA). Agrandan la foto y le añaden detalle fino (textura, rayas) que la pieza puede no tener. Las versiones de Photoshop del commit 80a4cf1 del PO son las mismas fotos antes de esa mejora. El PO decidió usar las mejoradas, con la leyenda « · Imagen mejorada con IA» al final del crédito:

- en las piezas, en `images[].credit` (y en `credito` de `piezas.json`): por ejemplo, «Foto cedida al proyecto · Museo de Santa Cruz · Imagen mejorada con IA»;
- en las fotos de lugares y paradas, al final de la licencia (`license`), porque su línea de crédito es «autor · licencia»;
- las fotos de pódcast no tienen campo de crédito: cambió su archivo, pero no llevan la leyenda.

Se reemplazaron en el almacén con la misma clave, normalizadas al mismo lado máximo que la versión anterior y a un peso parecido (JPEG sin metadatos), con `web/scripts/cargar-fotos.ts`, que pone al día solo medidas y créditos y deja los registros en revisión. Los originales del PO y las copias de lo que había antes están en `~/Documents/visigodos-medios/` (`fotos-propuestas-2026-12-11/` y `fotos-cargadas/`), fuera del repo.

**Museo de Santa Cruz.**

- Es un museo general: entra en la ruta por sus piezas visigodas.
- Su coordenada es estimada y su horario está sin verificar.
- Hay que confirmar la sala en la que están las piezas.
