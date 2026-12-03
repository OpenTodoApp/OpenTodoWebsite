## Context

The app change `theme-library` added theme links (`#t=1.<base64url(deflate-raw(JSON))>`, one theme or a light and dark pair), `/theme` on an instance, Paste theme, a Browse themes link to `https://open-todo.app/themes/#from=<origin>`, and the site bundle's `theme-kit/` (one ES module: `parseTheme`, `deriveTheme`, `checkTheme`, `encodeThemePayload`, …). `OpenTodoApp/themes` holds `themes/<slug>/{light,dark,meta}.json` and `featured.json`, checked by that kit in its CI. The site already builds galleries from content (`/templates/`) and reads every app fact from the pinned bundle.

## Goals / Non-Goals

**Goals:** find a theme, see it as the app would colour it, and get it into your instance in one click, with no request that carries the theme or the instance address.

**Non-Goals:** per-theme statistics, accounts, comments; editing themes on the site.

## Decisions

### D1. The library is pinned like the bundle
`themes.json` holds `{ "commit": "<40-hex sha>" }`. `scripts/fetch-themes.mjs` downloads `codeload.github.com/OpenTodoApp/themes/tar.gz/<sha>` into `.themes/` once per commit (`THEMES_DIR` uses a local checkout). A commit names its content exactly, so a build is reproducible and a theme reaches the site only through a reviewed pin bump.
*Alternative:* a git submodule; it complicates the Docker build and every clone.

### D2. Everything is computed at build time with the bundle's kit
`scripts/lib/themes.mjs` reads each folder with `kit.parseTheme`, derives tokens with `kit.deriveTheme` and the link payload with `kit.encodeThemePayload`. A document the kit refuses, or one with a contrast failure, fails the build and names the file. Pages are static: a preview is markup whose `--ot-*` custom properties are the derived tokens, the same names the app's stylesheet uses.
*Alternative:* screenshots per theme; they need a running app per theme and weigh far more.

### D3. Ordering and filters
Featured (in `featured.json` order), then newest (`meta.json` `added`), then name. The filters (All, Light, Dark, Light and dark) are links to static pages, `/themes/kind/<kind>/`, as the template gallery's are, so they need no script. A folder name can't clash with them, since they live under `kind/`.

### D4. Open in, Copy theme, Download
- **Open in \<host\>** links to `<origin>/theme#t=<payload>`. The origin comes from `#from=` on any `/themes/` page (an `http`/`https` origin only, the fragment then removed from the address) or from a small address form, and is kept in `localStorage` (`ot.instance`). Without an address the button opens the form.
- **Copy theme** copies `https://open-todo.app/themes/<slug>/#t=<payload>`; the app's Paste theme reads it.
- **Download** serves each side as `/themes/<slug>/<side>.json`, the document as written in the repository, for Import. It works without JavaScript.
The fragment never reaches a server, so neither the site nor its analytics sees the theme or the address.

### D5. The page name of a pair
A theme's title is its documents' common name without a trailing " Light" or " Dark" (`Harbour Light` + `Harbour Dark` → `Harbour`), else the single document's name.

## Risks / Trade-offs

- **A release without `theme-kit/`**: the theme pages fail the build with a message naming the bundle. → The bundle pin moves to the release that ships it in this change.
- **A preview is a sketch, not the app**: it shows canvas, surface, text, accent and a few states, enough to judge colour; the app is one click away.
- **Size**: a card is about 1 KB of markup; 100 themes add about 100 KB to the gallery's HTML (about 15 KB compressed). The script (address, Open in, Copy theme, the Light and Dark switch) is under 2 KB and loads only on `/themes/` pages. Build time grows by the derivation, a few milliseconds per theme.

## Migration Plan

Merge after the app release that ships `theme-kit/`; bump `bundle.json` to it in the same pull request. Rolling back removes the pages; theme links already copied still open in the app.
