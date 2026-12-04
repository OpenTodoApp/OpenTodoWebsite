# Design

## Context

- `astro.config.mjs` copies `bundle.dir/docs` into `dist/docs/` after the build, and refuses any site page under `/docs/`.
- The app builds that folder with `web/scripts/docs/site.mjs`. That script holds its own header (`NAV` at line 57: Features, Learn → `/learn/`, Docs, Blog) and footer, `docs.css`, `docs.js` (search over `search.json`) and the analytics tag.
- The sidebar groups in v1.13.3 are Get started, Switch from another app, Open Loops, Guides, Internals, Contributing and About. 276 pages in total.
- `site-hubs` defines `HUBS`, the footer and `/developers/`. This change builds on it.
- `themes-gallery` D5 found that the analytics tag must carry `data-exclude-hash="true"`. The Docs pages carry the app's copy of the tag, so this change brings them under the site's tag.

## Goals / Non-Goals

**Goals:**
- One header, footer and analytics tag for every page, Docs included.
- Docs navigable at 360 px without JavaScript.
- No Docs fact typed in this repository: all content comes from the bundle.

**Non-Goals:**
- Restyling Docs typography beyond using the site's tokens. The site's article styles already cover prose, code and tables.
- Changing Docs URLs for user pages. They keep `/docs/<slug>/`.

## Decisions

### D1. The bundle contract (app change `docs-content-bundle`, OpenTodoApp/OpenTodo#2484, additive to layout v1)

```
docs-content/
  nav.json            { schema: 1, release, index: { title, summary }, entries: [
                          { key, title, line, href, featured: [slug],
                            groups: [{ title, audience: "users" | "contributors",
                                       items: [{ slug, title, summary, children: [...] }] }] }] }
  pages/<slug>.json   { schema: 1, slug, href, title, summary, audience, entry, group, html,
                        headings: [{ id, text, depth }], edit, updated }
```

`html` is the rendered body that `site.mjs` already produces, without the chrome; it starts with the page's `<h1>`. Its links stay `/docs/...` absolute and its images point at `/docs/images/`, which the bundle's `docs/` still holds; the site copies those files and nothing else of `docs/`. The site rewrites links to developer pages to `/developers/docs/...`, the only rewrite it does, after the build over every page (changelog and API reference included).

Audiences: Internals and Contributing are for contributors; everything else is for users. The site also files the HTTP API guide (`api`) under Developers.
*Alternative:* the website strips the chrome from the shipped HTML. That is fragile, and it breaks silently when the app's template changes.

### D2. One route renders all Docs pages
`src/pages/docs/[...slug].astro` and `src/pages/developers/docs/[...slug].astro` use a `DocsLayout` built on `Base.astro`: sidebar, content, the On this page rail, breadcrumb and version. The copy step in `astro.config.mjs` runs only when `docs-content/` is absent, and its guard against site pages under `/docs/` stays in that branch.

### D3. Phone menu without JavaScript
The Docs menu is a `<details>` holding the same tree component as the sidebar, shown below 1024 px where the sidebar is not. With JavaScript, the search box inside it uses the site's `/search.json` (kind "Docs"), so `docs.js` and the Docs `search.json` are no longer served. The catalog search already indexes Docs pages.

### D4. Redirects
`node scripts/moves.mjs nginx` writes one rule naming every developer slug (`/docs/<slug>/` → `/developers/docs/<slug>/`) from the pinned bundle's `docs-content/`, and `node scripts/moves.mjs links` points the site's own links at the new addresses. A bundle without `docs-content/` writes no rule, so no redirect points at an unbuilt page. `/docs/api/` moves with the others to `/developers/docs/api/`: the guide (authentication, errors, examples) complements the generated reference rather than repeating it.

## Risks / Trade-offs

- [The app-side contract changes before it ships] → The website reads only the fields above, and the bundle's stability rule (additive fields, paths kept one release) protects it.
- [Docs HTML relies on `docs.css` classes, such as callouts and keyboard keys] → Port those few rules into `site.css` under a `.docs-content` scope. The visual test covers one page per Docs feature.
- [Build time] → About 275 more Astro pages, roughly 5–10 s locally. No new dependency.
- [Visitor download] → Each Docs page drops `docs.css` (~20 KB) and `docs.js` (~10 KB) in favour of the site's shared CSS, already cached across the site. The search index is shared too.

## Migration Plan

1. Land this change while the bundle lacks `docs-content/`. The site behaves as today, and the tests run against a fixture bundle with `docs-content/`.
2. When the app release with `docs-content/` is published, bump the pin. Docs switch to the site's layout in the same pull request.
3. Rollback: pin the previous release. The site falls back to serving Docs as shipped.
