# Proposal

## Why

The 276 docs pages are built by the app repository with their own header and footer (`web/scripts/docs/site.mjs`) and copied into `/docs/` byte for byte. So the docs show a different menu from the rest of the site ("Learn" pointing at a redirect, 4 items instead of 5, a 20-link footer). They lose all navigation at phone width, because the sidebar holding the docs tree and search is hidden below 768 px. They also mix contributor material (Internals, Contributing, Architecture, Design system) into user help. The audit of 2026-12-03 (findings 2.1, 2.4, 1.3, 1.5) traces the header drift back to these two codebases.

## What Changes

- **The website renders Docs.** When the pinned bundle carries Docs as content (the new `docs-content/` folder, an app-side change), every page under `/docs/` is built inside the site's shared layout, with the same header, footer and colour handling. Until then, Docs is served as shipped, as today.
- **One Docs page layout:**
  - a sidebar of the Docs tree with search;
  - a breadcrumb and the version;
  - the content, with "On this page" and previous/next.
- **A Docs menu on phones.** Below 768 px a "Docs menu" button opens the same tree and search, without JavaScript.
- **User help only in `/docs/`.** Pages the bundle marks as contributor material are built under `/developers/docs/<slug>/` and linked from the Developers page. Their old addresses redirect.
- **`/docs/api/` → `/developers/api/`** while the pinned bundle carries the API reference. The 55,000-word HTTP API page is no longer a second API reference.
- **Docs search in the site search.** The catalog search already indexes the docs. The Docs sidebar search uses the same index.

## Capabilities

### New Capabilities
- `website-docs`: how documentation pages are presented on the website. Covers layout, the Docs tree, the phone Docs menu, the version, and which pages belong to Docs versus Developers.

### Modified Capabilities
- `website-platform`: "Documentation served as shipped" becomes the fallback for bundles without `docs-content/`.
- `website-bundle`: the site reads `docs-content/` when the bundle carries it.

## Impact

- **Pages:** every page under `/docs/`, and new `/developers/docs/<slug>/` pages for contributor material (about 25).
- **Build:** a docs route renders about 275 pages from JSON. Build time grows by the time to render them, about 5–10 s. Expect visitors' Docs pages to shrink, since the docs CSS and JavaScript bundle is replaced by the site's.
- **Depends on:**
  - An app-side change to the site bundle (layout v1, additive): `docs-content/nav.json` and `docs-content/pages/<slug>.json`, described in `design.md` D1. Until a release carries it, nothing changes for visitors.
  - `site-hubs`, for `/developers/` and the shared header.
- **No new npm dependency.**
- **Out of scope:**
  - Rewriting Docs content.
  - Changing the Docs Markdown sources.
  - The app's in-app help.
  - Merging the Docs import pages with the Learn switch guides. The switch guides cite those pages as their sources, so both stay, linked to each other.
