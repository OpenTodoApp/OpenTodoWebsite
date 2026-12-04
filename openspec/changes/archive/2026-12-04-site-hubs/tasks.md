# Tasks

## 0. Base

- [x] 0.1 Archive the in-flight changes this change builds on: `hosting-instapods`, `desktop-downloads`, `ms-todo-home-notice`, `survey-strip` (complete), then `academy`, `google-play-badge`, `api-reference` once their last tasks are done. Verify: `openspec list` no longer lists them, and `openspec validate --all --strict` passes.
- [x] 0.2 Re-run `openspec validate site-hubs --strict`. For each MODIFIED block whose archived text differs from the version this change copied, carry the difference in. Verify: validate reports the change valid with no "Archive would refuse" notes.
- [x] 0.3 Confirm `themes-gallery` is archived, or at least its footer and Features links are merged. Verify: `/themes/` is built and the footer's Product group links it.

## 1. Hubs table, header and footer

- [x] 1.1 Add `HUBS` and `currentHub()` to `src/lib/site.ts` (D1), with unit tests for `/learn/library/how-tos/x/` (Learn), `/de/get/android/` (Get OpenTodo), `/changelog/v1-6-0/` (Blog), `/developers/api/routines/` (Docs) and `/about/` (none). Verify: `npm test` passes.
- [x] 1.2 Render `SiteHeader.astro` from `HUBS`: five destinations plus Try the demo only, with no language switch, Star or Microsoft To Do link. Verify: `npm run test:browser` checks the header at 768, 1280 and 360 px (menu open, no JavaScript) in English and German, and the widths test passes.
- [x] 1.3 Rebuild `SiteFooter.astro` with the brand line (language switch and Star), the four groups (Product, Learn, Developers, Project), the Community row and the licence line. Links are left out while their target isn't built. Verify: the footer phone scenario (at most 600 px tall at 390 px, four disclosures) passes in `npm run test:browser`, and `npm run check:links` passes.
- [x] 1.4 Add "One notice at a time": a `notices` list with end dates, where only the earliest due notice renders. Verify: a unit test with two due notices renders one, and a browser test at 360 px finds the notice and the header within the first 160 px.

## 2. Get OpenTodo

- [x] 2.1 Move `install/` to `get/[platform].astro`, `apps.astro` to `get/apps.astro`, `hosting.astro` to `get/run/index.astro`, and `self-host*` to `get/run/self-host.astro` and `get/run/plan.astro`, in English and German. Verify: `npm run build` produces those paths, and `npm run check:dist` passes.
- [x] 2.2 Build `/get/` and `/de/get/` with Use it (platforms, apps, joining a server, demo), Run it ("How do you want to run it?") and the switch row with Microsoft To Do first until the end date. Verify: the spec scenarios "Phone without JavaScript" and "A new import format" pass as browser and unit tests.
- [x] 2.3 Move the ecosystem's server and NAS stores into `/get/run/self-host/`, and delete `start.astro`, `ecosystem.astro` and the `/install/` index. Verify: no built page links `/start/`, `/install/` or `/ecosystem/` (`npm run check:links`), and every former link is redirected (group 6).

## 3. Learn

- [x] 3.1 Move `src/pages/academy/` to `src/pages/learn/`, and rename the title to "Learn OpenTodo", the breadcrumb root to "Learn" and the header label to Learn. Add one line on `/learn/` saying the Academy now lives here. Verify: `npm run build` produces `/learn/get-started/quick-add/`, and the browser test marks Learn current there.
- [x] 3.2 Render guides, how-tos, toolkit and switch entries at `/learn/library/<type>/<slug>/` (D3) and German switch guides at `/de/learn/library/switch/<slug>/`. The article layout's breadcrumb reads "Learn / Library / <type>". Verify: `npm run check:dist` (titles, structured data, sitemap) passes, and the BreadcrumbList on `/learn/library/methods/eat-the-frog/` lists Learn, Library, Methods.
- [x] 3.3 Move templates to `/features/templates/` and keep their library rows linking there. Verify: `npm run templates:check` passes against the pinned release, and `/learn/library/templates/` rows open `/features/templates/<slug>/`.
- [x] 3.4 Delete the method quiz (`src/pages/guides/quiz/`, `src/lib/quiz.ts`, its tests). Verify: `npm test` passes and the build has no `/guides/quiz/` page.
- [x] 3.5 Update `search.json` kinds and the catalog search on Features, Learn and library. Verify: the "Searching a word" scenario passes on `/learn/` in `npm run test:browser`.

## 4. Developers and Features

- [x] 4.1 Turn `under-the-hood.astro` into `developers/index.astro` with the existing groups plus the ecosystem's integrations and plugins, the changelog and the demo status. Move `build.astro` to `developers/build.astro`. Verify: the "A developer on a phone" scenario passes at 360 px without JavaScript.
- [x] 4.2 Move `api-reference/` to `developers/api/` and add the group rail, route list and "Implementation notes" disclosure (D5). Verify: the "Finding a route on a phone" scenario passes, and the accessibility test finds no `landmark-unique` violation on API pages.
- [x] 4.3 Move `/playground/` to `/features/playground/` and point `/capture/` content at `/features/capture/`. Verify: `npm run check:links` passes and both pages mark Features current.

## 5. Home page

- [x] 5.1 Cut `HomeStory.astro` to the five parts (D4): hero with two actions, stage, pillars, promises row, and the Use it / Run it cards plus the latest posts. Update the copy in all 8 dictionaries and delete unused strings. Verify: the dictionary-integrity test passes and every translated home page builds.
- [x] 5.2 Move the Microsoft To Do line into the Use it card (`MsTodoLink variant="line"`, `hreflang="en"` on translations), and remove it from the header. Move the `active` date test (today `new Date()` against `END` in `MsTodoLink.astro`) into a small exported function that takes the date. Verify: the "Before the end date" scenario on `/de/` passes, and a unit test of that function with 2027-07-01 returns false.
- [x] 5.3 Add the home page length test: five parts, at most 4,220 px tall at 390 px, in every language. Verify: `npm run test:browser` passes, and adding a sixth part in a scratch commit makes it fail naming the count.
- [x] 5.4 Move the Discord button from the home page to Support and Learn's "Something is wrong". Verify: the "Asking from Learn" and "Home page" scenarios pass.

## 6. Redirects

- [x] 6.1 Add `src/lib/moves.mjs` with the 48 existing redirects imported and every move of groups 2–4 (D2), and `scripts/moves.mjs` writing the marked block of `nginx.conf`. Verify: unit tests show `/learn/how-tos/` mapping straight to `/learn/library/how-tos/`, and `:slug` expanding to one line per built entry.
- [x] 6.2 Generate the redirects and run `npm run check:dist`. Verify: `check:redirects` passes (no chains, no missing targets, no hidden pages), and a container smoke test (`docker build` and run) answers `/start/` → `/get/`, `/how-to/add-a-passkey/` → `/learn/library/how-tos/add-a-passkey/` and `/under-the-hood/` → `/developers/` with one 301 each.

## 7. Integration

- [x] 7.1 Full run: `npm run build`, `npm run check`, `npm test`, `npm run check:dist` and `npm run test:browser:full`. Verify: all pass in light and dark at 360, 768 and 1280 px.
- [x] 7.2 Update `AGENTS.md` (Layout: routes, `HUBS`, `moves.mjs`) and `README.md` (where pages live). Verify: every path named in both files exists in the repository.
