# Working on the OpenTodo website (guide for AI coding agents and humans)

## What this is
The public website of [OpenTodo](https://github.com/OpenTodoApp/OpenTodo), live at https://open-todo.app (demo: https://demo.open-todo.app). It has six hubs, one per header item: **Features** (`/features/`, with themes and templates), **Learn** (`/learn/`, paths, lessons, ideas and the library), **Get OpenTodo** (`/get/`, apps and platforms), **Hosting** (`/get/run/`, where to run it, self-hosting and the server planner), **Blog** (`/blog/`, with the changelog) and **Docs** (`/docs/`, with `/developers/`). The app, its docs sources (`docs/*.md`) and its specs live in the app repository; this repository only builds and serves the site.

## Non-negotiables
1. **Specs before behaviour.** Changes start as an OpenSpec change (`openspec/changes/<name>/`): `/opsx:propose`, `/opsx:apply`, `/opsx:archive`. Validate with `openspec validate --all --strict`. Constraints are in `openspec/config.yaml`.
2. **Released facts only.** Version, docs, screenshots, tokens, icons, changelog and import formats come from the app's site bundle pinned in `bundle.json` (`src/lib/bundle.ts` reads it). Never copy them in by hand, never describe unreleased features as available.
3. **Honest about others.** The site no longer compares OpenTodo with other apps (Compare was removed in 2026-11; `/vs/` redirects). Switch guides name other apps in text only (no logos), say where they stay ahead, carry `checkedOn` (at most 180 days old), and link every OpenTodo claim to its docs page.
4. **No emoji as icons** (use `<Icon name>` from the bundle's sprite), **no third-party scripts** (except the self-hosted analytics), pages readable without JavaScript, WCAG 2.2 AA in light and dark from 360 px.
5. **Agents publish their own posts.** Changes arrive as pull requests with a preview, and agents merge their own once every check passes. Since 2026-10-30 the maintainer lets agents publish blog and release posts without review: write them without `draft`, with `publishedAt` no later than the build day (UTC).

## Layout
- `scripts/lib/hubs.mjs`: the hubs and the address prefixes each owns (the longest matching prefix is current). The header, the current item and the structure checks read it. A new page goes under a hub; a new top-level section is a spec change.
- `scripts/lib/docs-content.mjs`: the Docs as content from the bundle's `docs-content/` (`src/pages/docs/`, `src/pages/developers/docs/`, `src/components/docs/`). User help is at `/docs/`, contributor pages and the HTTP API guide at `/developers/docs/`. Without `docs-content/` the bundle's `docs/` is served as shipped. The fixture for tests is `scripts/test/fixtures/docs-bundle/`.
- `scripts/lib/moves.mjs`: every page that moved, old prefix to new. `node scripts/moves.mjs nginx` writes the redirects in `nginx.conf` (with the Docs pages that moved to `/developers/docs/`, read from the pinned bundle), `node scripts/moves.mjs links` rewrites links under `src/`. When you move a page, add it there and run both.
- `src/layouts/Base.astro`: header, navigation (a `<details>` menu below 768 px), footer, at most one notice (`scripts/lib/notices.mjs`), preview banner, analytics.
- `src/components/`: `Icon`, `ScreenshotFrame`, `EndCta`, and the islands `HeroDemo`, `FeatureTour`, `SyncPlayground`, `InstallTabs` (each ships its script only to pages that use it, and reads without JavaScript).
- `src/content/`: collections (`compare`, `templates`, `guides`, `toolkit`, `blog`, plus `authors.json`); schemas and freshness rules in `src/content/schemas.mjs`.
- `scripts/`: `fetch-bundle.mjs`, `image-cache.mjs` (the optimised pictures a deploy starts from), `check-content.mjs` (claim lint), `templates-check.mjs`, `og.mjs` (social cards per page, fonts in `og/fonts/`), `checks/` (links, emoji, scripts), `serve.mjs`.

## Commands
- `npm ci`, then `npm run dev` (http://localhost:4321) or `npm run build`.
- Checks: `npm run check`, `npm test`, `npm run check:dist`, `npm run test:browser` (after a build; one page per template and every home page, as on pull requests), `npm run test:browser:full` (every page, as nightly).
- Structure: `npm run check:structure` (after a build) checks top-level sections, the header, shared chrome, repeated `<h1>`s (allowed pairs in `structure-pairs.json`), depth, breadcrumbs and language links; report-only until `site-hubs` lands, then part of `check:dist`.
- Templates: start the pinned app image (`docker run -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:<version>`, or `ghcr.io/pixari/opentodo` for 0.14.2 and earlier, on a fresh volume), then `OPENTODO_URL=http://127.0.0.1:8080 npm run templates:check` to import every template and refresh its screenshots.
- Container: `docker build -t opentodo-website . && docker run -p 8080:80 opentodo-website`.

## Content workflow
1. Pick the top item of `content/BACKLOG.md`.
2. Draft it following `content/VOICE.md`: every product claim links to a docs page of the pinned release; a paragraph that only looks like a claim gets `<!-- no-claim -->` on the line above. Set `lastReviewed` to today.
3. A new lesson, idea, template, method, how-to, setup or switch guide goes under one need in `scripts/lib/learn-needs.mjs` (the build fails until it does): that puts it on its page under `/learn/for/`, and at the end of its neighbours.
4. A new template also needs its screenshots: run `npm run templates:check` against the pinned release.
5. Run the checks, open a pull request, and link the preview. Merge it once every check passes. A post is published when it merges (no `draft`); use `draft: true` only for a post that should wait.

## Blog posts
- One folder per post: `src/content/blog/<slug>/index.md` with its images beside it; the folder name is the URL. Front matter and an example are in the README ("Writing a blog post"); the schema is `blogSchema` in `src/content/schemas.mjs`.
- Categories: `news`, `releases`, `development`, `ownership`, `community` (Community stories: stories readers email to info@open-todo.app; the category page always invites more), `family` and `read` (every post about OpenTodo Family or OpenTodo Read, releases included: the three apps share this blog, and their websites link to it). A `releases` post must name a `release` in the pinned bundle's changelog, so publish it in the pull request that bumps `bundle.json`.
- Work not in the pinned release is only written about with `inDevelopment: true` (the page shows a notice); set `shippedIn` once it ships.
- Agents publish posts directly (no `draft`); `publishedAt` must not be after the build day in UTC, or the post stays hidden until then.

## Previews and bundle pins
- A pull request's preview is the `site` artefact of the checks workflow; the workflow comments its download link on the pull request and updates the comment on every push (download, unzip, `npx serve` or `npm run serve`). A Coolify preview deployment can replace it when enabled.
- To build against an unreleased app: `{ "preview": "<app run id>" }` in `bundle.json` (needs `GITHUB_TOKEN`) or `BUNDLE_DIR=/path npm run build`. Every page then shows a preview banner, and the Docker build refuses it.
