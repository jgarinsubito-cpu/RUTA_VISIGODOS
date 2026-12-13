# Código de terceros servido tal cual

Archivos de terceros que la app sirve desde `web/public/` sin pasar por el bundler. Cada uno tiene una versión fija, un origen verificable y su hash. Un test (`web/src/lib/vendor.test.ts`) comprueba el hash: si el archivo cambia, el test falla hasta que se actualicen esta página y el test.

## `web/public/vendor/meshopt_decoder.js`

Decodifica los modelos 3D comprimidos con meshopt (extensión glTF `EXT_meshopt_compression`), como las reconstrucciones de Guarrazar. `StopModels.tsx` se lo indica a model-viewer (`meshoptDecoderLocation`), que lo carga con una etiqueta `<script>` y usa el global `MeshoptDecoder`. Se sirve desde la app, y no desde un CDN, para que los modelos se vean también en las descargas sin conexión (`lib/offline.ts`).

| Dato | Valor |
| --- | --- |
| Biblioteca | meshoptimizer, de Arseny Kapoulkine ([github.com/zeux/meshoptimizer](https://github.com/zeux/meshoptimizer)) |
| Licencia | MIT (el aviso de copyright va en la cabecera del archivo) |
| Versión | **0.18.1** |
| Origen | `meshopt_decoder.js` del paquete npm oficial: `https://registry.npmjs.org/meshoptimizer/-/meshoptimizer-0.18.1.tgz` |
| Integridad del paquete | `sha512-ZhoIoL7TNV4s5B6+rx5mC//fw8/POGyNxS/DZyCJeiZ12ScLfVwRE/GfsxwiTkMYYD5DmK2/JXnEVXqL4rF+Sw==` (la misma que registra `web/package-lock.json`) |
| SHA-256 del archivo | `f7708c9ceac239221a0b356f5d6fc597ec004aca255b3f21d87b0ba87339f5f4` (23.379 bytes) |

**Por qué 0.18.1:**

- Es la versión que ya trae el lockfile, como dependencia de `@types/three`. `npm ci` verifica su integridad al instalar.
- three.js 0.169, el que usa la app, incluye el mismo build (`examples/jsm/libs/meshopt_decoder.module.js`, "Built from meshoptimizer 0.18"). Su `GLTFLoader` solo admite `EXT_meshopt_compression`.
- Los modelos actuales (glTF-Transform 4.5.1) usan el códec de vértices v0 y el filtro octaédrico, que esta versión decodifica.

**Para actualizarlo** (por ejemplo, si un modelo nuevo usa `KHR_meshopt_compression` o el códec v1, que exigen un decodificador más nuevo y un three.js que los admita):

```bash
# En una carpeta temporal, fuera del repositorio:
npm view meshoptimizer@<versión> dist.integrity
npm pack meshoptimizer@<versión> && tar -xzf meshoptimizer-<versión>.tgz
shasum -a 256 package/meshopt_decoder.js
# Copiar package/meshopt_decoder.js (el build UMD, no el .module.js) a web/public/vendor/
```

Después hay que actualizar la tabla de esta página y el hash de `vendor.test.ts`, y probar un modelo comprimido en `/lugares/…` con y sin conexión.
