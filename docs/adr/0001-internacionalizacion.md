# ADR 0001 — Internationalization (9 languages)

- Status: accepted
- Date: 2026-12-02
- Requested by: project partner (José Garin)

## Context

The visitor app must be usable in Spanish (default and reference), Spain's co-official languages
Catalan, Basque (Euskara) and Galician, and English, French, Portuguese, German and Italian.

Constraints from the code and the product rules (CLAUDE.md):

- Next.js 16 App Router. The official guide (`node_modules/next/dist/docs/01-app/02-guides/internationalization.md`)
  puts every page under `app/[lang]` and detects the locale in `proxy.ts` (the renamed middleware).
- Most screens are client components reading a device-local store and synchronous content
  accessors (`data/content.ts`). Pages already render statically per catalog version.
- Content (places, claims, stories, routes) is curated in Spanish in `/admin` and published as
  checked snapshots. Every claim shows its evidence level and source; nothing unpublished or
  unchecked may reach visitors.
- Visitors should find the app in their language from search engines (tourism).

## Decision

### Routing: locale-prefixed URLs, Spanish unprefixed

- All visitor pages live under `src/app/[lang]/`; the root layout there sets `<html lang>` and
  renders every language ahead of time (`generateStaticParams`).
- Spanish keeps today's URLs (`/rutas/…`): `src/proxy.ts` rewrites them internally to `/es/…`, and
  `/es/…` redirects to the unprefixed address so each Spanish page has one URL. Other languages are
  prefixed: `/en/rutas/…`, `/eu/mapa`. Path segments stay Spanish (`/fr/rutas`): slugs are content.
- An unprefixed visit goes to the visitor's language: the one chosen in the switcher (cookie
  `NEXT_LOCALE`, a one-year preference cookie listed on `/cookies`), otherwise the best match of
  `Accept-Language` (Valencian → Catalan), otherwise Spanish. Crawlers without the header get
  Spanish. Responses send `Vary: Cookie, Accept-Language` and hreflang `Link` alternates.
- The content admin (`/admin`) is a Spanish-only staff tool: always unprefixed, `/en/admin`
  redirects to `/admin`, and its screens are not translated.
- Client code uses `@/i18n/navigation` (`Link`, `useRouter`, `usePathname`) so links keep the
  language; hrefs are written without a prefix.

Alternatives considered:

- *Cookie-only locale, same URLs.* No route moves, but every page becomes dynamic (it reads a
  cookie), caches must vary per visitor, and search engines see one language only. Rejected.
- *Prefix for every language including Spanish (`/es/…`).* Breaks every existing link, QR code and
  printed URL. Rejected.
- *Domains per language.* Not available to the project.

### UI text: typed message catalogs, no new dependency

- `src/i18n/messages/<locale>/<namespace>.ts`: flat objects per namespace (shell, explore, place,
  trip, chat, tour, legal, warnings…). Spanish (`es/`) is the reference; the `Messages` type is
  derived from it, so a missing or extra key in another language is a type error, and
  `i18n/messages.test.ts` also checks that placeholders match and no text is empty.
- Templates use `{name}` placeholders; plurals use one key per CLDR category (`stops.one`,
  `stops.other`) chosen with `Intl.PluralRules`. Whole sentences live in one message so languages
  can reorder words. Dates and numbers use `Intl` with the locale's tag (`INTL_TAG`).
- Server code: `getT(locale, ns)`. Client components: `useT(ns)` from `I18nProvider`, which
  receives only its own language's catalog from the layout. Domain functions that build visitor
  text (warnings, planner, services ranking, assistant) take a translator parameter; browser code
  outside React (store notices) uses `activeT(ns)`.
- A small in-house translator (~60 lines) instead of next-intl/i18next: the needs are flat
  messages, placeholders and plurals, and typed completeness matters more than ICU features.
- Language switcher: a labelled native `<select>` (keyboard operable, 44px) in the desktop rail and
  the site footer; choosing a language stores the cookie and loads the same page in that language.

### Content: per-record translations with visible Spanish fallback

- Each translatable record (site, stop, claim, story, route, piece, service, showcase) may carry
  `translations: { <locale>: { fields, machine?, source } }`. Only text fields are translatable
  (`TRANSLATABLE_FIELDS` in `domain/content-i18n.ts`): e.g. a claim's `text`, never its evidence
  level, attribution or source, which always come from the Spanish record.
- `source` is a fingerprint of the Spanish text the translation was made from. A translation is
  shown only when it is complete for the record and current with the Spanish original; otherwise
  the whole record shows in Spanish (never a mix), marked `shown.fallback`. The UI says
  "Sin traducir" in the visitor's language (`ContentLanguageNote`) and marks the text `lang="es"`.
- Machine translations are allowed only when flagged `machine: true`; they are shown with a visible
  machine-translation note. Nothing is machine translated silently.
- `validateCatalog` (publication rules) rejects translations of non-text fields, empty texts and
  list fields with a different length, and warns about stale or incomplete translations.
- `data/content.ts` installs the catalog localized for the page's language, so every accessor
  reads translated text; `inLocale(locale, fn)` serves server code (metadata).
- Editing translations in the admin is follow-up work: the storage, validation and display are in
  place; snapshots carrying `translations` already publish and display correctly.

### Legal pages

The texts in `data/legal.ts` (aviso legal, privacidad, cookies, accesibilidad) are binding in
Spanish. Until a legally reviewed translation exists, their body stays Spanish, marked
`lang="es"`, with a visible note in the visitor's language; page titles and navigation are
translated. The Ministry grant sentence is a required exact text and stays Spanish. Plan:
translate with legal review in the order privacy → cookies → accessibility → legal notice, then
add them as `legal.ts` variants per locale.

### Assistant

- The request carries the page's locale; local answers come from the `assistant` catalog, and model
  prompts tell the model to answer in that language while citing published claims only (source
  titles are not translated).
- Routing vocabulary: the Spanish word lists stay; intent words for the other eight languages are
  added and matched together with Spanish (visitors mix languages). Place names and content aliases
  stay in the data (CLAUDE.md rule 8).

## Consequences

- Every visitor page exists in 9 languages; Spanish URLs are unchanged.
- Adding a UI string means adding it to `es/` and to the eight other catalogs (the type checker and
  the completeness test fail otherwise).
- Content shows in Spanish with a "Sin traducir" note until editors add translations.
- The service worker's offline page (`/sin-conexion`) is cached in Spanish only.

## Risks

- Content accessors read module state. In the browser there is one language, but during server
  rendering concurrent requests in different languages share it; a page may briefly render content
  in another request's language, which hydration corrects. Server components that need a given
  language use `inLocale`.
- Accept-Language redirects send a visitor who opens a shared Spanish link with an English browser
  to the English page; the switcher (and its cookie) lets them stay in Spanish.
