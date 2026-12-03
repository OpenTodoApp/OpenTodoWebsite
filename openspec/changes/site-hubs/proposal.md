# Proposal

## Why

The site grew to 619 pages in 23 top-level sections. A person who uses a task app today can't tell where to start or where an answer lives. The audit of 2026-12-03 (artifact "open-todo.app redesign audit") found these problems:

- Six pages answer "how do I get it?".
- One topic sits in up to six sections.
- A header that changed four times in a month.
- Many pages mark no header item as current.
- A home page 8.4 phone screens long.

This change regroups the English and German site into five hubs, each with one header item, and makes the home page product-first.

## What Changes

- **Header (BREAKING for links):** Features · Learn · Get OpenTodo · Blog · Docs, then Try the demo. Nothing else goes in the header: the language switch, Star and the Microsoft To Do link leave it. Every page under a hub's addresses marks that hub as current.
- **Footer:** four groups (Product, Learn, Developers, Project), with the language switch and Star on the brand line, a Community row and the licence line.
- **Get OpenTodo at `/get/`:** one page with two parts, **Use it** (devices, a server someone runs for you, the demo) and **Run it** (hosting and your own server). It replaces `/start/`, the `/install/` index and the `/ecosystem/` page. Platform pages move to `/get/<platform>/`, `/apps/` to `/get/apps/`, `/hosting/` to `/get/run/`, `/self-host/` to `/get/run/self-host/`.
- **Learn at `/learn/`:** the Academy is renamed Learn and moves from `/academy/` to `/learn/`. Library entries move under `/learn/library/<type>/<slug>/`: methods (from `/guides/`), how-tos (from `/how-to/`), setup (from `/toolkit/`) and switch (from `/switch/`). The method quiz (17 pages) is removed. Templates move to `/features/templates/`.
- **Developers at `/developers/`:** replaces Under the hood. Build a client moves to `/developers/build/` and the API reference to `/developers/api/`, which gets a sidebar of groups and an endpoint list. Capture moves into Features (`/features/capture/`), and the playground moves to `/features/playground/`.
- **Home in five parts:**
  1. A product-first hero with one primary and one secondary action.
  2. The real app.
  3. Three everyday pillars.
  4. The promises in one row.
  5. Use it / Run it plus the latest posts.

  The "Everything included" list, the community section and the second call-to-action band leave the home page. The store badges move to Get OpenTodo.
- **At most one notice at a time** above the header.
- **Every old address answers with one permanent redirect** to its new place (about 190 lines in `nginx.conf`).

## Capabilities

### New Capabilities
None. Every behaviour belongs to an existing capability.

### Modified Capabilities
- `marketing-website`:
  - navigation, home page (hero, paths, parts), how to run the server, hosting page, build-a-client page, API reference, audience pages;
  - adds the Get OpenTodo page, the Developers page, API reference navigation, the Microsoft To Do notice and the home page length;
  - removes the Get started page, the Capture landing page, Everything included and the three Microsoft To Do header requirements.
- `website-platform`: shared layout and navigation, moved pages; adds one notice at a time.
- `website-content`: content navigation, methods catalogue, topic pages, Learn library, article layout, catalog search; removes the method quiz.
- `website-help`: install, switch, phone apps, web app, store links, desktop downloads and desktop links, how-to collection; removes the Ecosystem page.
- `website-academy`: the Academy's addresses and title move to Learn (`/learn/`).
- `website-community`: where to ask a question; the home page's community section is replaced by the Discord button on support and help.
- `website-languages`: German and translated page addresses follow the moves.

## Impact

- **Pages:** every page's header and footer, the home page in every language, and the addresses of about 190 pages, German included. The look stays the same: no new tokens, type or components beyond the API reference sidebar.
- **Code:**
  - `src/lib/site.ts` (NAV), `SiteHeader.astro`, `SiteFooter.astro`, `HomeStory.astro` and `src/i18n/*`;
  - page routes under `src/pages/`, `nginx.conf` redirects;
  - `tests/pages.ts`, `scripts/checks/redirects.mjs` inputs.
- **Depends on:** the in-flight changes `academy`, `hosting-instapods`, `desktop-downloads`, `google-play-badge`, `ms-todo-home-notice`, `survey-strip` and `api-reference` must be archived first. This change's MODIFIED blocks are written against their versions. `themes-gallery` lands first, so the footer and Features already link Themes.
- **No new build dependency.**
- **Out of scope:**
  - Docs rendered in the site's layout, and moving contributor pages out of Docs (change `docs-in-site-layout`).
  - New automated structure checks (change `structure-checks`).
  - The blog's own structure.
  - Translating more pages.
  - Visual restyling.
