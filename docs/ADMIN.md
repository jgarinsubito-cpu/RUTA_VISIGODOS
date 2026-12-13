# Content admin (`/admin`)

The *Gestor de contenidos* is where the editorial team creates and curates everything visitors and the assistant see: places, claims (with evidence level and source), stories, routes, and the home page and assistant settings (towns, themes, hero, starter questions, assistant vocabulary). Nothing reaches the web until a validator publishes it.

## How it works

```
editor ──► content_records (drafts, review)        visitors & assistant
                │                                         ▲
validator ──► /api/admin/publish ──► catalog_snapshots ───┘  (latest version only)
               rebuilds + checks          (immutable versions)
```

- **Records.** Each place, stop, claim, story or route, plus one `showcase` record (home page and assistant settings), is a row in `public.content_records`. Its status says where its working copy stands: `draft` (being edited), `review` (sent to a validator), `published` (the web shows exactly this), `retired` (off the web).
- **Publishing** builds one complete catalog from the records the validator selects (in review) plus what the web already shows for everything else, checks it, and stores it as a new numbered version in `public.catalog_snapshots`. A draft never rides along with someone else's publication.
- **The visitor app** reads only the latest version (`web/src/data/published.ts`), cached and tagged `catalog`. Publishing revalidates the tag, so the next request shows the new version; otherwise the cache refreshes every 5 minutes. Without Supabase configured, before the first publication, or if the store is down or a version fails its checks, the app keeps the bundled demo catalog (`web/src/data/catalog.ts`) or the last good version. The visitor app never depends on the store being up.
- **Restoring** an earlier version publishes a copy of it as a new version (history is never rewritten). Records whose working copy no longer matches the web go back to draft, so they are not silently re-released.
- **Checks.** The same rules run in the editor as you type, on the publish page, on the server before storing a version, and when the app installs one (`web/src/domain/editorial/validate.ts`). Errors block publishing; warnings are shown to the validator:
  - unique ids and web addresses; claims, stories and route stops point to published records; stories cite only published claims of their own place;
  - every place's town is in the town list, and every town says how to get there;
  - interpretations (I) carry an attribution; verified hours carry a verification date;
  - a place's names and aliases name only that place, and never a town ("toledo") — the assistant would otherwise answer about the wrong place;
  - keywords and aliases are written the way the assistant matches them (lowercase, no accents; the editor normalises them on save);
  - warnings: themes missing from the theme list, aliases that are also assistant vocabulary or part of another place's name, Visigothic places without claims, places without a photo, changed web addresses, retired places.

Roles are enforced by the database (row-level security and a trigger in `web/supabase/migrations/20261015120000_content_admin.sql`), not only by the interface. The app uses the staff member's own session and the publishable key; no secret key is involved.

| Role | Can |
| --- | --- |
| `editor` | Create and edit drafts, send them to review, propose retiring a published record, delete drafts that were never published, upload photos |
| `validator` | Everything an editor can, plus publish, return a record to draft with a note, and restore an earlier version |

Changing a record's content always makes it a draft again, for everyone, so an unreviewed change can never be published by accident.

## Stops (paradas)

A **stop** is a point inside a place where the guided tour stops: a dig area, a museum room, a viewpoint (the brief's «punto de interés»). The planner works with places; the guided tour, the recorded narration and stop-by-stop stories work with stops.

- A place with **two or more stops** gets a guided visit (`/lugares/<slug>/visita`) and lists its stops on its page, each with its audio and stories. A place with one stop is shown as a whole.
- Each stop has an order inside its place, optional coordinates and arrival radius (without them, or **indoors**, the visitor advances by hand), its **narration** (audio file, duration, label and the full **transcript**, which is required) and a **gallery** of images with credits.
- **Solo en rutas**: the stop is told on routes that pass through the place, but not in the place's own visit (for example, the first stop of the territory route, at the Guarrazar dig).
- A story can be told at a stop (*Parada* in the story form). A route can choose which stops its guided tour tells, in order (*Recorrido guiado* in the route form); otherwise it tells every stop of each place.
- Checks: stops point to published places; two stops of a place cannot share an order; a transcript must be complete; route tour stops must belong to the route's places. Warnings for stops without coordinates, with approximate coordinates or without audio.
- **3D models** (GLB or glTF, optional USDZ for AR on iPhone) carry a certainty seal — *Excavado*, *Restituido*, *Hipótesis*, *Huella geofísica* or *Modelo de interpretación* (a museum piece modelled from photographs) — and a required explanation of what was found and what is proposed. Visitors open the viewer on demand (it is not downloaded otherwise) and can use AR where the device supports it.
- Audio goes to the public `stop-audio` bucket (MP3, M4A, AAC or OGG, up to 30 MB); models to `stop-models` (up to 50 MB; keep them under 10 MB for phones); images to `place-images`.
- The importer uploads the route's media to the same buckets in bulk with `--subir --subir-medios` (contenidos/README.md); 360° videos go to `stop-videos` (`web/supabase/migrations/20261202120000_stop_videos.sql`).

A route can have an **illustrated map** (not to scale): an image with alt text, caption and credit, and the position of each tour stop as a percentage of its width and height. It is shown on the route page and the guided tour, where its pins jump to the stop. Pins must belong to stops of the route's tour.

Apply `web/supabase/migrations/20261105130000_stop_models.sql` for the models bucket.

Apply `web/supabase/migrations/20261105120000_stops.sql` after the content admin migration.

## Setup

1. Configure Supabase as in [ACCOUNTS.md](ACCOUNTS.md) (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`). Staff sign in with the same accounts as visitors.
2. **Apply the migration**: SQL Editor → paste `web/supabase/migrations/20261015120000_content_admin.sql` → Run (after the profiles migration). It creates the tables, policies, the `publish_catalog` function and the public `place-images` bucket (JPG/PNG/WebP, up to 5 MB).
3. **Add staff** (SQL Editor; the app cannot add staff). The person must have signed up first:

   ```sql
   insert into public.staff (user_id, role, display_name)
   select id, 'validator', 'Nombre Apellido' from auth.users where email = 'persona@example.org';
   ```

   Use `'editor'` for editors. To remove someone: `delete from public.staff where user_id = (select id from auth.users where email = '…');`
4. Restart or redeploy the app so `next.config.ts` allows photos from the project's storage URL.

## First use

1. A validator opens `/admin`, signs in, and chooses **Importar el catálogo de demostración**: the bundled demo catalog becomes records in review. (Unpublished demo claims in `web/src/data/editorial.ts` are not imported; recreate them as drafts if needed.)
2. **Publicar** → check → **Publicar N cambios**. The web now serves version 1 from the store.

## The panel

- **Navigation.** On a laptop, a sidebar lists the sections in groups: *Contenido*, *Portada y asistente*, *Red de servicios*, *Publicación*. *Publicar* shows how many records are in review. On a phone, the button **Secciones** opens the same list, and a line under the bar says where you are.
- **Resumen** shows the version on the web and your work: what is pending review, what came back with a note and the drafts not yet sent.
- **Lists** have a search, a place filter (claims, stories, stops) and status chips with counts (*Todos*, *Borrador*, *En revisión*, *Publicado*, and *Retirado* when there is any). An empty list offers to create the first record.
- **Editor.** The card *Estado* shows where the record is (*Borrador → En revisión → Publicado*). *Para publicar* says whether it meets the publication rules and lists what blocks it first; warnings are folded when there are more than three. Return-with-note, retire and delete sit under *Más acciones*. On a phone these cards come first and the save bar stays at the bottom of the screen; on a wide screen they sit in a column beside the form.
- **Forms** are split into folding parts that say what they hold ("3 imágenes", "Sin locución"). A part with a field to fix opens by itself and stays open until it is fixed. Each image says what credits it still lacks; a new upload is scrolled into view with its first field ready.

## Day to day

- **Edit** a place, claim, story or route, or *Portada y asistente*. **Guardar borrador** keeps working; **Enviar a revisión** hands it to a validator. The card *Para publicar* shows what would block it.
- **Probar el asistente** asks the deterministic assistant against the published version or against every working copy, showing which places it recognised, which claims it cited and which follow-ups it offers. Use it after changing aliases, keywords, claims or prompts.
- **Publicar** (validators) goes in three numbered steps: what is in review (untick what should wait), the check of how the web would look, and the publish button with its confirmation. The version history with **Restaurar** is folded below.
- **Retire** a published record with *Proponer retirada*; it leaves the web when a validator publishes that request. Fix what depends on it first (routes, stories), or publishing will be blocked. Records that were never published can simply be deleted.
- **Claims:** correct typos or the source in place (the published version number goes up). If what a claim states changes, create a new claim and retire the old one.
- **Order** of places and routes (arrows in the lists) is the order on the web, applied at the next publication.
- **Hide a route** without deleting it: in the route's form, tick **Ocultar en la web** and publish. The route, its guided tour and its car mode leave the web (their addresses answer «no encontrado») and the assistant stops proposing it; its places stay as places. Untick and publish to bring it back. The checker warns while a route is hidden. A re-import with `--actualizar` replaces the route record and clears the tick.

## Limits (not done yet)

- No per-organisation scopes yet (PLAN.md: museums, municipalities, businesses each editing their own records). Today a staff member is an editor or validator for everything.
- No field-level diff or comments thread; the review note is a single message back to the editor.
- Uploaded photos are not deleted when replaced; clean the `place-images` bucket by hand if needed.
- Page titles and descriptions in `web/src/app/**/layout.tsx` and the product name stay in code.
- An open visitor tab keeps the version it loaded until it is reloaded.
- Spanish only, like the rest of the pilot.
- Interactive maps of each place's stops are not drawn yet; the illustrated route map and the planner's map cover routes.

## Code map

| Piece | Where |
| --- | --- |
| Catalog types | `web/src/domain/types.ts` (`Catalog`, `Showcase`) |
| Record shapes, Spanish errors | `web/src/domain/editorial/schema.ts` |
| Publication rules | `web/src/domain/editorial/validate.ts` |
| Workflow: build a version, statuses after publish/restore | `web/src/domain/editorial/records.ts` |
| Current catalog for app code | `web/src/data/content.ts` (sync accessors, `setCatalog`, `withCatalog`) |
| Load the latest version (server) | `web/src/data/published.ts`, installed in the browser by `components/shell/CatalogProvider.tsx` |
| Publish / restore routes | `web/src/app/api/admin/publish`, `web/src/app/api/admin/restore`, `web/src/lib/admin-server.ts` |
| Admin state and actions | `web/src/state/admin.ts` |
| Admin screens | `web/src/app/admin/**`, `web/src/components/admin/**` |
| Database | `web/supabase/migrations/20261015120000_content_admin.sql` |

## Vídeos 360°

En la ficha de una parada, la sección «Vídeos 360°» enlaza cada vídeo por su dirección (versión 4K, versión para móvil y portada), con su nombre, su duración, su descripción (obligatoria) y su crédito. Los vídeos no se suben desde aquí, porque son demasiado grandes. Cómo prepararlos y alojarlos: docs/VIDEO360.md.

## Servicios

En «Servicios» se dan de alta las empresas de la red: restaurantes, alojamientos, alquiler de coches, visitas guiadas, experiencias, aparcamientos y oficinas de turismo. Solo se publican las empresas adheridas, y cada una lleva la fecha en que se comprobaron sus datos. El patrocinio se rotula, pero no cambia el orden. En la ficha de un lugar, el campo «Orden en el relato» decide qué va antes en el planificador a medida. Más detalles: docs/PLANIFICADOR.md.
