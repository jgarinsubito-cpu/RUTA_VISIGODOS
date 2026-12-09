# Informe de importación

Generado el 2026-12-09 16:21 UTC con los textos de `contenidos/ruta.json` y los medios de `/tmp/origen`.

## Resultado

| Qué | Cantidad |
| --- | --- |
| Rutas | 2 |
| Lugares | 20 |
| Paradas | 35 (35 con audio) |
| Afirmaciones | 0 (226 más sin validar, fuera de la importación) |
| Historias | 0 |
| Imágenes publicables (con créditos) | 81 |
| Registros para el gestor (en revisión) | 85 |

**Comprobación con las reglas del gestor:** sin errores; se puede importar.

## Errores que bloquean la publicación

- Nada.

## Advertencias del gestor

- Lugar visigodo sin fichas publicadas: el asistente no podrá contar su historia. (11: yacimiento-guarrazar, vega-baja, museo-concilios, museo-santa-cruz, santa-justa, cuevas-hercules, el-salvador, san-bartolome, centro-guarrazar, territorio-2, territorio-6)
- Sin foto: se mostrará un fondo de color. (4: museo-santa-cruz, territorio-4, territorio-5, territorio-7)
- «suburbio» también es una palabra que el asistente usa para entender la pregunta («suburbio»). (1: vega-baja)
- Coordenadas aproximadas: tómalas en campo antes de publicar. (8: covarrubias, casa-munecas, vegabaja-3, vegabaja-5, territorio-2, territorio-4, territorio-5, territorio-7)
- La panorámica 360° «Dentro de la basílica» no tiene crédito de autoría. (2: centro-guarrazar, guarrazar-2)
- Sin coordenadas: la llegada no se detectará sola; el visitante avanzará a mano. (2: guarrazar-5, vegabaja-4)
- No tiene afirmaciones: el asistente no podrá hablar de ella. (27: piece-trientes-ervigio-egica-witiza, piece-placa-el-carpio-de-tajo, piece-sarcofago-orantes, piece-hebilla-fibula-trilaminar, piece-concilios-pilastra-san-salvador, piece-concilios-relieve-san-lucas, piece-concilios-inscripcion-ritmica, piece-concilios-inscripcion-ti-domini, piece-concilios-inscripcion-qui-credit, piece-concilios-capitel-escalona, piece-concilios-placa-nicho, piece-concilios-credo-epigrafico, piece-concilios-imposta, piece-concilios-friso-acanto, piece-concilios-friso-octopetalas, piece-concilios-friso-cruz-patada, piece-concilios-arqueta, piece-concilios-llave, piece-concilios-capitel-pencas, piece-concilios-columnilla, piece-concilios-basa, piece-concilios-fuste, piece-concilios-coronas-guarrazar, piece-concilios-placa-tamujas, piece-concilios-lapida-imma-frita, piece-concilios-lapida-sagenis, piece-concilios-capiteles-san-roman)
- Una foto sin permiso del museo: no se muestran hasta que conste. (4: piece-trientes-ervigio-egica-witiza, piece-placa-el-carpio-de-tajo, piece-sarcofago-orantes, piece-hebilla-fibula-trilaminar)

## Locuciones por regrabar

Su relato se ha corregido en `ruta.json` y la locución antigua ya no coincide: no se importan hasta que se regraben.

- Nada.

## Relatos que aún no entran como historias

El gestor exige que cada historia cite al menos una afirmación validada de su parada. Estas paradas tienen relato pero ninguna afirmación validada en `afirmaciones.json`; su relato está completo en `extensiones.json` y en la ficha se ve el primer párrafo como descripción.

- santa-justa
- cuevas-hercules
- el-salvador
- santo-tome
- san-bartolome
- covarrubias
- castillo-guadamur
- centro-guarrazar
- casa-munecas
- guarrazar-1
- guarrazar-2
- guarrazar-3
- guarrazar-4
- guarrazar-5
- guarrazar-6
- vegabaja-1
- vegabaja-2
- vegabaja-3
- vegabaja-4
- vegabaja-5
- concilios-1
- concilios-2
- concilios-3
- concilios-4
- concilios-5
- concilios-6
- territorio-1
- territorio-2
- territorio-3
- territorio-4
- territorio-5
- territorio-6
- territorio-7
- territorio-8
- territorio-9

## Relatos divididos

- santa-justa (Calle Santa Justa): el relato pasa de 1.500 caracteres y se divide en 2 historias.
- cuevas-hercules (Cuevas de Hércules): el relato pasa de 1.500 caracteres y se divide en 2 historias.
- el-salvador (El Salvador): el relato pasa de 1.500 caracteres y se divide en 2 historias.
- covarrubias (Portada de San Clemente): el relato pasa de 1.500 caracteres y se divide en 2 historias.
- castillo-guadamur (Castillo de Guadamur): el relato pasa de 1.500 caracteres y se divide en 2 historias.
- centro-guarrazar (Centro de Interpretación de Guarrazar): el relato pasa de 1.500 caracteres y se divide en 3 historias.
- casa-munecas (Casa de Muñecas Salyperla): el relato pasa de 1.500 caracteres y se divide en 2 historias.
- guarrazar-5 (La necrópolis y el lugar del hallazgo): el relato pasa de 1.500 caracteres y se divide en 2 historias.

## Imágenes sin créditos completos (no se publican)

Faltan autor o licencia en `creditos-imagenes.csv`, o la URL de origen no empieza por https:// (puede ir vacía si la imagen es propia o cedida al proyecto). Plantilla con todas las imágenes: `creditos-imagenes.plantilla.csv`.

- Nada.

## Coordenadas provisionales

- Yacimiento de Guarrazar: coordenada del lugar calculada como centro de sus paradas; conviene fijar la de la entrada.
- Vega Baja de Toledo: coordenada del lugar calculada como centro de sus paradas; conviene fijar la de la entrada.
- guarrazar-5 (La necrópolis y el lugar del hallazgo): sin coordenada propia; la llegada no se detectará sola hasta tomarla en campo.
- vegabaja-4 (El palacio y la iglesia de los concilios): sin coordenada propia; la llegada no se detectará sola hasta tomarla en campo.

## Decisiones a confirmar

- Museo de Santa Cruz: Museo general, no visigodo: se incluye por sus piezas visigodas. Coordenada estimada: fijar la entrada en campo. Horario sin verificar.
- santo-tome (Santo Tomé): ¿Se presenta como patrimonio no visigodo (torre mudéjar)?
- covarrubias (Portada de San Clemente): ¿Se presenta como patrimonio no visigodo?
- centro-guarrazar (Centro de Interpretación de Guarrazar): 9 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- centro-guarrazar (Centro de Interpretación de Guarrazar): 1 panorámica(s) 360° de reconstrucción pendientes de validar por Rojas.
- guarrazar-1 (Llegada): 1 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- guarrazar-2 (La basílica de las coronas): 1 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- guarrazar-2 (La basílica de las coronas): 1 panorámica(s) 360° de reconstrucción pendientes de validar por Rojas.
- guarrazar-3 (El hospital de peregrinos): 3 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- guarrazar-4 (El edificio del manantial): 3 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- guarrazar-6 (Mirador): 1 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- concilios-3 (Los concilios y el Credo): 2 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- concilios-4 (La Iglesia visigoda y su escultura): 6 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- concilios-5 (La vitrina de la Vega Baja): 7 modelo(s) 3D pendientes de validar por Rojas (sello de certeza y explicación).
- territorio-3 (El coto minero de Guadamur): ¿El coto minero se presenta como patrimonio no visigodo?
- territorio-7 (Minas de La Trinidad): ¿Las minas se presentan como patrimonio no visigodo?
- Hebilla de cinturón y fíbula trilaminar: La cartela no se lee: confirmar datación, procedencia e inventario con el museo antes de publicar.
- Pilastra de la iglesia de San Salvador (reproducción): Es una reproducción: no se vincula como pieza hallada en El Salvador. El panel no da datación del original.
- Inscripción rítmica: Fotografiada de nuevo con su cartela el 23/11: confirmar en esas fotos la lectura «Los Hitos». La cartela dice que «conmemoraría» una construcción: no se recoge como dato.
- Inscripción litúrgica «QUI CREDIT IN EUM NON IUDICABITUR»: La cartela omite el número de capítulo («del cap ·»): la cita es Juan 3, 18; pendiente de respuesta del museo (preguntado el 23/11).
- Llave de bronce: El museo confirma que todas las piezas de la vitrina (pendeloque, colgante en forma de bellota, osculatorio y placa de cinturón liriforme) proceden de la Vega Baja. Faltan sus dataciones: no se incluyen hasta tenerlas.
- Columnilla de mármol: Foto nueva del 23/11 (columnilla 5). Confirmar que la cartela «3/12» es de esta columnilla.
- Reproducciones de las coronas de Guarrazar: Transcribir la cartela a partir de las fotos del 23/11 (carpeta fotos/NUEVO CONCILIOS/coronas) y confirmar cuántas coronas hay y cuáles.
- Placa de las Tamujas: La cartela data la placa en el siglo VII y la guía de 1973 en los siglos V-VI: se recogen las dos fechas con su fuente.
- Lápida funeraria de Imma Frita: Discrepancia: la cartela actual dice «Año 549 d.C.» y «Procedencia desconocida»; la guía de 1973 (n.º 56, p. 60) la fecha en la era 617 (año 579) y la sitúa en la Vega Baja, camino de San Pedro el Verde. Preguntar al museo antes de validar la afirmación con la fecha.
- Lápida funeraria de Sagenis: La cartela coincide en el año (562) y la edad (50 años), pero dice «Procedencia desconocida» y trata a Sagenis en masculino («fallecido»); la guía de 1973 la sitúa en la Vega Baja y la descripción la llama «sierva de Dios». Preguntar al museo la procedencia y la lectura.
- Capiteles visigodos de la nave de San Román: En las fotos del 23/11 no hay una toma clara de los capiteles de la nave: el capitel de «resto museo/rm capitel» es otra pieza (cartela: Iglesia de Santiago el Mayor). Usar el 360° de la nave o hacer una foto nueva.

## Vídeos 360°

- mezquita de las tornerias 2.mp4: La Mezquita de las Tornerías no entra de momento en la ruta (decisión del 6/12/2026).
- castillo-guadamur (Castillo de Guadamur) · castillo fuera.mp4: sin preparar (no está en el manifiesto).
- castillo-guadamur (Castillo de Guadamur) · castillo dentro puerta.mp4: sin preparar (no está en el manifiesto).
- castillo-guadamur (Castillo de Guadamur) · castillo patio.mp4: sin preparar (no está en el manifiesto).
- castillo-guadamur (Castillo de Guadamur) · castillo arriba.mp4: sin preparar (no está en el manifiesto).
- guarrazar-2 (La basílica de las coronas) · yacimiento guarrazar.mp4: sin preparar (no está en el manifiesto).
- concilios-2 (La nave) · museo concilios.mp4: sin preparar (no está en el manifiesto).

## Pódcast

- Nada.

## Vídeos de parada

- Nada.

## Piezas de museo

- Trientes de los reyes Ervigio, Égica y Witiza: 2 afirmación(es) sin validar; no se importan.
- Trientes de los reyes Ervigio, Égica y Witiza: la foto trientes-vega-baja.jpg no tiene permiso del museo; no se mostrará.
- Placa decorativa de El Carpio de Tajo: 1 afirmación(es) sin validar; no se importan.
- Placa decorativa de El Carpio de Tajo: la foto placa-el-carpio-de-tajo.jpg no tiene permiso del museo; no se mostrará.
- Fragmento de sarcófago con orantes e imposición de manos: 1 afirmación(es) sin validar; no se importan.
- Fragmento de sarcófago con orantes e imposición de manos: la foto sarcofago-orantes.jpg no tiene permiso del museo; no se mostrará.
- Hebilla de cinturón y fíbula trilaminar: 1 afirmación(es) sin validar; no se importan.
- Hebilla de cinturón y fíbula trilaminar: la foto hebilla-y-fibula.jpg no tiene permiso del museo; no se mostrará.
- Pilastra de la iglesia de San Salvador (reproducción): 3 afirmación(es) sin validar; no se importan.
- Relieve con representación del evangelista San Lucas: 2 afirmación(es) sin validar; no se importan.
- Inscripción rítmica: 1 afirmación(es) sin validar; no se importan.
- Inscripción litúrgica «TI DOMINI»: 3 afirmación(es) sin validar; no se importan.
- Inscripción litúrgica «QUI CREDIT IN EUM NON IUDICABITUR»: 3 afirmación(es) sin validar; no se importan.
- Capitel con ciervo corriendo: 3 afirmación(es) sin validar; no se importan.
- Placa nicho: 1 afirmación(es) sin validar; no se importan.
- Fragmentos de credo epigráfico: 4 afirmación(es) sin validar; no se importan.
- Imposta con semicírculos imbricados: 1 afirmación(es) sin validar; no se importan.
- Friso con hojas de acanto: 1 afirmación(es) sin validar; no se importan.
- Friso con flores octopétalas: 1 afirmación(es) sin validar; no se importan.
- Friso con cruz patada: 1 afirmación(es) sin validar; no se importan.
- Arqueta (píxide) de hueso: 5 afirmación(es) sin validar; no se importan.
- Llave de bronce: 1 afirmación(es) sin validar; no se importan.
- Capitel con pencas y volutas: 1 afirmación(es) sin validar; no se importan.
- Columnilla de mármol: 1 afirmación(es) sin validar; no se importan.
- Basa prismática: 1 afirmación(es) sin validar; no se importan.
- Fuste octogonal: 1 afirmación(es) sin validar; no se importan.
- Reproducciones de las coronas de Guarrazar: 3 afirmación(es) sin validar; no se importan.
- Placa de las Tamujas: 4 afirmación(es) sin validar; no se importan.
- Lápida funeraria de Imma Frita: 1 afirmación(es) sin validar; no se importan.
- Lápida funeraria de Sagenis: 1 afirmación(es) sin validar; no se importan.
- Capiteles visigodos de la nave de San Román: 3 afirmación(es) sin validar; no se importan.

## Medios que faltan en el origen

- Nada.

## Otros avisos

- Los textos de portada y del asistente (preguntas de inicio, ejemplos, vocabulario) son provisionales: revísalos en «Portada y asistente».

## Pendiente del modelo

Las paradas llevan su locución con transcripción, su galería y sus modelos 3D; las rutas, su mapa ilustrado. Solo las figuras (imagen aérea de la reconstrucción) quedan en `extensiones.json`.
