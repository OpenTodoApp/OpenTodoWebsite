# Tasks

## 1. The themes page without the kit (ship before v1.14.0 is published)

- [ ] 1.1 (Moved to group 3: the no-kit page needs no reader.) Add `src/lib/themes.ts` returning `{ kit: null }` when `bundle.dir/theme-kit/` is missing. Verify: a unit test in `scripts/test/` builds against the v1.13.3 bundle and gets `kit: null`.
- [x] 1.2 Add `src/pages/themes/index.astro`, no-kit state. It shows the title "Themes" and the three ways (built-in catalogue, theme editor, import a file), each linking `/docs/themes/#catalogue`, `#your-own-themes` and so on. Verify: `npm run build && npm run check:links` passes, and `/themes/#from=https%3A%2F%2Ftodo.example.com` answers 200 in `npm run serve`.
- [x] 1.3 Link Themes from the footer's Product group and add `/themes/` to the Features `match` list in `SiteHeader.astro`. Verify: `npm run test:browser` on `/themes/` finds `aria-current="page"` on Features, and the footer link opens the page at 360 px without JavaScript.
- [x] 1.4 Add `data-exclude-hash="true"` to the Umami script tag in `src/layouts/Base.astro`, before the app's Browse themes link ships (D5). Verify: a browser test opens `/themes/#from=https%3A%2F%2Ftodo.example.com`, intercepts the `/api/send` request, and its `url` is `/themes/` with no `#` and no `todo.example.com`. Also check that the docs pages' own copy of the tag (in the bundle) is listed as a follow-up for the `docs-in-site-layout` change.
- [x] 1.5 Add `/themes/` to the browser test page list (`tests/pages.ts`). Verify: `npm run test:browser` passes the accessibility, width and no-JS checks for `/themes/` in light and dark.

## 2. Pinned theme library

- [ ] 2.1 Add `scripts/fetch-themes.mjs` reusing `fetchRelease`'s checksum logic. It reads `themes.json`, supports `THEMES_DIR`, and refuses local or preview sources when `SITE_ENV=production`. Wire it into `prebuild` and `dev`. Verify: unit tests for a good archive, a checksum mismatch (fails naming the archive) and a missing `themes.json` (no library, no failure).
- [ ] 2.2 Read `index.json` (schema 1, D3), validating slug, name, kind, author, licence, source and files. Verify: unit tests where a missing licence and an unknown kind each fail naming the file.

## 3. Gallery and theme pages (needs a bundle with `theme-kit/`)

- [ ] 3.1 In `themes.ts`, load the kit from the bundle and check its exports. For each library theme, run read, validate, derive and check, and encode the link payload (D2). Verify: unit tests against the kit's shared examples (`examples/themes/valid`, `invalid`, `examples/links.json`) give the expected codes and payloads, and a kit without `deriveTheme` fails the build naming it.
- [ ] 3.2 Build the gallery on `/themes/` plus `/themes/light/`, `/themes/dark/` and `/themes/pairs/` as static filter links. Cards stack below 600 px. Add the empty state. Verify: `BUNDLE_DIR` pointing at a v1.14.0 preview bundle and a `THEMES_DIR` fixture with 3 themes builds 3 cards, and `/themes/pairs/` lists only the pair, checked at 360 px without JavaScript by `npm run test:browser`.
- [ ] 3.3 Build `/themes/<slug>/` with previews per side, contrast result (failing pairs named), credits, Download file, the link as selectable text plus the Paste theme instruction, and a BreadcrumbList. Verify: `npm run check:dist` (structured data, sitemap, title) passes for a fixture theme, and the download's bytes equal the library file.
- [ ] 3.4 Add the host script (D4): `#from` validation, storage, `replaceState`, Change and Forget, the address field, and the `[data-open]` rewrite. Verify: browser tests cover arriving with `#from` (button "Open in todo.example.com" with the expected `href`), `#from=javascript%3Aalert(1)` (nothing stored), Forget (storage cleared), and a context with storage disabled (button still set).
- [ ] 3.5 Add a "Make it yours" group to the features overview linking Themes and Templates. Verify: `npm run test:browser` opens both links from `/features/` at 360 px without JavaScript.
- [ ] 3.6 Privacy check: a browser test records requests on `/themes/#from=…` and a theme page. Verify: no request leaves for another origin than the site and the analytics, and the analytics payload has neither `from=` nor the host.

## 4. Release

- [ ] 4.1 Once v1.14.0 is published, pin `bundle.json` to it in the same pull request as the gallery. Verify: `npm run build`, `npm run check:dist` and `npm run test:browser` pass, and `/themes/` shows the gallery or its empty state.
- [ ] 4.2 Document `themes.json`, `THEMES_DIR` and the library layout (D3) in `README.md`, and open an issue on `OpenTodoApp/themes` with the archive contract. Verify: the README section exists and the issue link is in the pull request description.
