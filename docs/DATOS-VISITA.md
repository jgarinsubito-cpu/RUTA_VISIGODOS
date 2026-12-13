# Datos de visita de los lugares

Horario, teléfono, dirección y nota de visita de cada lugar. Se cargan en el gestor con un script, sin volver a importar (el importador con `--actualizar` borraría lo editado a mano en `/admin`).

## Dónde están

- `contenidos/datos-de-visita.json`: un lugar por clave (su dirección en la web, por ejemplo `museo-de-santa-cruz`), con su `fuente`.
- Fuentes del 11/12/2026: la sección `visita` de `contenidos/config-importacion.json` del repositorio del PO (commits `dfa50ea` y `cd10436` de `carga-previo-2026-12-09`) y el documento «Datos de visita de los lugares». Si no coinciden, manda el documento; las direcciones van como en él.

## Cómo se escriben

```json
"museo-de-los-concilios-y-de-la-cultura-visigoda": {
  "horario": { "martes a sábado": "10:00-14:00 y 16:00-18:00", "domingo": "9:00-15:00", "lunes": "cerrado" },
  "comprobado": "2026-12-11",
  "nota": "Cerrado el 1, 6 y 23 de enero… Entrada temporalmente gratuita (tarifa general: 2 €).",
  "telefono": "925 22 78 72",
  "direccion": "Calle de San Román, s/n, 45002 Toledo",
  "fuente": "Portal de Cultura de Castilla-La Mancha, consultado el 11/12/2026"
}
```

- **Horario semanal.** Días en castellano («lunes», «martes a sábado», «lunes, martes y miércoles», «todos los días») y franjas «10:00-14:00 y 16:00-18:00». Un día que no aparece está cerrado. Así se ve en la ficha, día por día.
- **Nota.** Lo que no entra en un horario semanal, en texto corto: temporadas («Horario de invierno…; desde el 1 de marzo…»), festivos y cierres, «con cita previa», «solo con visita guiada y reserva», precios. Máximo 400 caracteres.
- **Sin horario comprobado** no se inventa uno: sin `horario` ni `comprobado`, el lugar queda «Sin verificar» y la nota dice lo que se sabe (teléfono y correo de reserva).
- **Exteriores de acceso libre** (una calle, una portada, un camino): `"accesoLibre": true` con su fecha en `comprobado`. La ficha dice «Acceso libre (espacio exterior)».
- **No se cargan** los datos que el documento da por no oficiales (el horario del Centro de Interpretación, los días del blog de la Casa de Muñecas).
- **Teléfonos** en formato español legible: «925 22 78 72».
- El 1 de marzo, El Salvador y Santo Tomé pasan al horario de verano: se cambia el archivo y se vuelve a cargar.

## Cargar

Desde `web/`, con `NEXT_PUBLIC_SUPABASE_URL`, la clave pública, `GESTOR_EMAIL` y `GESTOR_PASSWORD` en `.env.local` (nunca service_role):

```sh
npx tsx scripts/cargar-datos-visita.ts            # en seco: no escribe nada
npx tsx scripts/cargar-datos-visita.ts --aplicar  # escribe y deja los lugares «en revisión»
```

En los dos modos deja en `~/Documents/visigodos-medios/datos-de-visita/` (fuera del repositorio), con fecha y hora al segundo y sin sobrescribir nada, una copia de los lugares del gestor tal como estaban y un informe con el antes y el después de cada lugar. El informe incluye una comprobación automática: fuera de `hours`, `phone` y `address` no cambia nada, y el resultado cumple las reglas del gestor. Si la comprobación falla, no se escribe. Cada escritura comprueba además que nadie haya tocado el lugar entretanto (`rev`).

El script no publica: los lugares cambiados se publican desde `/admin/publicar`. Las reglas del normalizador están en `web/src/domain/visit-data.ts` y sus pruebas, con los casos del documento, en `visit-data.test.ts`.

## Carga del 11/12/2026

13 lugares escritos «en revisión» (rev 6; Santa Cruz, rev 8); San Bartolomé y el Castillo de Polán sin cambios. Copia de antes de escribir: `~/Documents/visigodos-medios/datos-de-visita/COPIA-ANTES-DE-APLICAR-2026-12-11.json`.
