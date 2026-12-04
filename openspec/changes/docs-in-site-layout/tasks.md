# Tasks

## 1. Contract and fixture

- [x] 1.1 Open an OpenSpec change in the app repository (`site-bundle`: "Docs content in the bundle") with the D1 layout and the audience of each current group. Verify: the change validates with `openspec validate --strict` in the app repository, and its link is in this change's pull request. Done: OpenTodoApp/OpenTodo#2484 (`docs-content-bundle`).
- [x] 1.2 Add a fixture bundle with `docs-content/` (3 user pages, 1 contributor page, `nav.json`) under `scripts/test/fixtures/`. Verify: the fixture passes the reader of task 2.1.

## 2. Reading and rendering

- [x] 2.1 Read `docs-content/` in `src/lib/bundle.ts`, failing on a missing page, an unlisted page or an unknown audience. Verify: unit tests cover each failure, naming the slug, and a bundle without `docs-content/` returns `null`.
- [x] 2.2 Add `DocsLayout` (sidebar, content, On this page, breadcrumb, version, previous/next) and the routes `docs/[...slug].astro` and `developers/docs/[...slug].astro`. Keep the copy step only for bundles without `docs-content/`. Verify: building with the fixture (`BUNDLE_DIR`) gives the four pages at their addresses, `npm run check:dist` passes, and building with v1.14.0 still copies the shipped Docs.
- [x] 2.3 Port the Docs-only CSS rules into `site.css` under `.docs-content`. Verify: the browser test screenshots of the fixture pages show callouts, keyboard keys and tables styled in light and dark, with no accessibility violations.

## 3. Navigation

- [x] 3.1 Add the phone Docs menu (`<details>` with the tree, plus the search with JavaScript). Verify: the "Finding another page on a phone" and "Search on a phone" scenarios pass in `npm run test:browser`.
- [x] 3.2 Mark Docs current on `/docs/` and `/developers/docs/` through `HUBS`, and list contributor pages on `/developers/` under "Contribute and internals". Verify: browser tests check `aria-current` on both, and the Developers page links the fixture's contributor page.
- [x] 3.3 Add the conditional redirects (contributor slugs, `/docs/api/`) to `src/lib/moves.mjs`. Verify: `check:redirects` passes with the fixture and with v1.14.0, which has no redirects for these.

## 4. Release

- [ ] 4.1 When an app release carries `docs-content/`, pin it. Verify: `npm run build`, `npm run check:dist` and `npm run test:browser:full` pass. The analytics request from a Docs page carries no fragment, and `dist/docs/` holds no file from the bundle's `docs/` folder.
- [x] 4.2 Update `AGENTS.md` and `README.md` (Docs are rendered by the site from `docs-content/`). Verify: both describe the fallback and the fixture path, and the paths named exist.
