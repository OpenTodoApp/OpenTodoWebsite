# Design

## Context

See proposal.md for why. Current state that shapes the approach:

- **Header and footer:**
  - The header's items and their `match` prefixes are hard-coded in `src/components/SiteHeader.astro`.
  - `src/lib/site.ts` has a `NAV` object of three targets.
  - The footer groups live in `SiteFooter.astro`.
  - The Microsoft To Do link is a component in both.
- **Home page:** one component, `src/components/home/HomeStory.astro`, rendered in eight languages from `src/i18n/*.mjs`.
- **Routes:** each section has its own folder under `src/pages/`. Guides, how-tos, toolkit, switch and templates are content collections rendered by `[slug].astro` files in their own folders.
- **Redirects:**
  - 48 `location` lines in `nginx.conf`.
  - `scripts/checks/redirects.mjs` refuses chains, missing targets and hidden pages.
  - Today `/learn/`, `/guides/`, `/how-to/` and `/toolkit/` all redirect into `/academy/`, and `/developers/` redirects to `/under-the-hood/`. This change reverses those, which is why every line is regenerated, not appended.
- **German:** `/de/` has 22 pages with the English slugs, built from the same components through `src/i18n/path/`.
- **In-flight changes** that touch the same requirements: academy, hosting-instapods, desktop-downloads, google-play-badge, ms-todo-home-notice, survey-strip, api-reference. They must be archived first (task 0.1).

## Goals / Non-Goals

**Goals:**
- Every page marks at most one header item as current, using one prefix table.
- Every old address reaches its content with exactly one redirect.
- Page content stays the same apart from the home page. Moves are moves, not rewrites.

**Non-Goals:**
- Docs layout and the Docs sidebar (`docs-in-site-layout`).
- New checks for structure (`structure-checks`). This change only keeps the existing checks passing.
- Rewriting the copy of moved pages, other than breadcrumbs and "you are here" labels.

## Decisions

### D1. One table of hubs drives the header, the current item and the breadcrumbs
`src/lib/site.ts` gets `HUBS`: `[{ id, label, href, prefixes }]` for Features, Learn, Get OpenTodo, Blog and Docs, with prefixes as in the spec. `SiteHeader` renders from it.

`currentHub(path)` returns the first hub whose prefix matches, using the English path after `src/i18n/path` strips `/de/` and other languages. The breadcrumb component used by articles, templates and switch guides takes its first crumb from the same table.
*Alternative:* keep `match` lists per link. That is what drifted: templates and switch marked Academy, and the API pages marked nothing.

### D2. Moves are data: `src/lib/moves.mjs` generates the redirects
One list of `[from, to]` pairs, with `:slug` patterns and a language prefix flag. A script, `scripts/moves.mjs`, writes the redirect block of `nginx.conf` between markers.

The script:
- rewrites old redirects whose target moved, so `/learn/how-tos/` now goes to `/learn/library/how-tos/` and never chains;
- expands `:slug` against the built collections, so every guide, how-to, toolkit, switch and template entry gets its own line;
- adds `/de/` and other-language variants where those pages exist.

`check:redirects` runs unchanged on the result. The 48 existing lines are imported into the list first, so nothing is lost.
*Alternative:* hand-edit about 190 lines. Too easy to leave a chain.

### D3. Routes move by moving folders; collections keep their slugs

| From | To |
|---|---|
| `src/pages/academy/` | `src/pages/learn/` (paths, lessons, ideas, library) |
| `/guides/[slug]`, `/how-to/[slug]`, `/toolkit/[slug]`, `/switch/[slug]` | `learn/library/[type]/[slug].astro` |
| `/templates/` | `src/pages/features/templates/` |
| `capture.astro`, `ecosystem.astro`, `start.astro`, `guides/quiz/` | deleted; content moves to the pages named in the specs |
| `install/` | `get/[platform].astro` |
| `apps.astro` | `get/apps.astro` |
| `hosting.astro` | `get/run/index.astro` |
| `self-host*` | `get/run/self-host.astro` and `get/run/plan.astro` |
| `under-the-hood.astro` | `developers/index.astro`, which absorbs ecosystem's integrations list |
| `build.astro` | `developers/build.astro` |
| `api-reference/` | `developers/api/` |

German pages move in parallel under `src/pages/de/`. The new `/get/` page reuses the existing `RunChoice`, `InstallTabs` and platform data (`src/lib/platforms.ts`, `src/lib/start.ts`). `src/lib/learn.ts` and `src/lib/academy.ts` change only their base paths.

### D4. The home page: remove parts, don't rebuild
`HomeStory.astro` keeps:
- the hero, with copy changed in `src/i18n/*.mjs` for 8 languages; the store badges and the note are removed;
- the stage and the three pillars, unchanged;
- the promises, as one row, reusing their strings.

It drops "Everything included", the community section and the closing call to action. The four path cards become two. The Microsoft To Do line moves into the Use it card through `MsTodoLink` (`variant="line"`). Strings that are no longer used are deleted from every dictionary, and the dictionary-integrity test passes.

### D5. The API reference rail
`src/components/api/` gets a group rail. It reuses the catalog rail's styles: a sticky aside from 900 px, and a `<details>` above the content below that. Each group page gets a route list of anchor links, built from the same OpenAPI data. The prose before the first sentence break stays as the summary, and the remainder goes into a `<details>` titled "Implementation notes". All static, no new script.

### D6. Search, sitemap, social cards and structured data follow automatically
`search.json`, the sitemap, `og.mjs` and JSON-LD all read page paths from the build, so they follow the moves. BreadcrumbList names change from "Academy" to "Learn" through D1's table.

## Risks / Trade-offs

- **[Search ranking dips while the redirects are crawled]** → One-hop 301s and updated canonicals. Post the moves list in the release post and resubmit the sitemap.
- **[The in-flight changes keep changing the same requirements]** → Task 0.1 archives them first, and task 0.2 re-runs `openspec validate --strict`, so this change's MODIFIED blocks are checked against their archived text.
- **[Academy was announced yesterday, and the name changes to Learn]** → The paths keep their names and lessons, and the blog post's links redirect. A short line on `/learn/` says the Academy now lives here.
- **[A large pull request]** → The task groups are split so each one leaves the site green: hubs table, Get, Learn, Developers, home, then redirects.
- **[Build time]** → Unchanged within noise, since the page count drops by about 20 (quiz, ecosystem, start, capture). The moves script adds under a second.
- **[Visitor download]** → The home page loses about 40% of its HTML. Each page's header shrinks (11 targets become 6), and the footer has a similar number of links. No new scripts. The API pages gain about 1 KB of HTML for the rail.

## Migration Plan

1. Archive the in-flight changes, validate, then land the task groups in order. Each group is a pull request with a preview.
2. The redirects ship in the same pull request as the moved pages they serve, so no URL is ever without a target.
3. Rollback: revert the pull request. The generated redirects revert with it.

## Open Questions

- The exact hero headline. The specs only constrain it: product-first, no architecture terms. The draft "A calm task list for your day, your home and your team." can change in review without touching the specs.
