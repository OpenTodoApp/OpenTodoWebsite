# Design

## Context

See proposal.md, Why. The constraints that shape the approach:

**The app's side (archived app change `theme-library`)**
- D1: the theme travels in the URL fragment, and nothing is fetched.
- D2: the payload is `1.` + base64url(deflate-raw(JSON array)).
- D7: Browse themes passes only the origin, in `#from`.
- D8: the kit is the app's own code, built into the bundle as `theme-kit/theme-kit.mjs`. It exports `readTheme`, `validateTheme`, `deriveTheme`, `checkTheme`, `encodeThemeLink` and `decodeThemeLink`, among others.

**What it does not cover**
- The kit carries the theme template (OpenTodo Light and Dark) but not the built-in catalogue of 16 themes.
- `OpenTodoApp/themes` is empty today.

**The website's side**
- The site builds only from released bundles ("Released facts only").
- `nginx.conf` allows scripts from `'self'` and `connect-src 'self'` plus the analytics.
- `/build/` already forbids calling GitHub from the build. `scripts/fetch-bundle.mjs` fetches release assets with `SHA256SUMS`, which is the pattern to reuse.

## Goals / Non-Goals

**Goals:**
- `/themes/` answers 200 before v1.14.0 is published, with no dependency on the kit.
- The previews come from the same code the app runs.
- Browsing works without JavaScript. Only Open in your OpenTodo and Copy need it.

**Non-Goals:**
- Decoding links pasted by visitors.
- Server-side code. The site stays static.
- Showing built-in themes as cards before the bundle carries them. See Open Questions.

## Decisions

### D1. Two states from one page, chosen by the bundle
`src/lib/themes.ts` reports `kit: null | Kit` from `bundle.dir/theme-kit/`, following the pattern of "Facts shown only when the bundle carries them". `/themes/` renders the no-kit state or the gallery.

The no-kit state ships first as task group 1, in its own pull request, so the app's link works before the release is published.
*Alternative:* a redirect from `/themes/` to `/docs/themes/`. It loses `#from`, and it would later have to become a page anyway.

### D2. Derive at build time, encode at build time
At build time, Node imports the kit from the bundle folder, runs `readTheme`, `validateTheme`, `deriveTheme` and `checkTheme` per theme, and writes the derived tokens into each card's inline CSS custom properties.

Each theme's link payload is also computed at build time with `encodeThemeLink` (Node 22 has `CompressionStream`) and written into the page. The browser never runs the kit: the script only joins the stored host with the prebuilt payload. So visitors download no kit at all.

This refines the spec's "only on themes pages" to "not at all". The requirement still holds.
*Alternative:* run the kit in the browser. That costs about 30–40 KB more per page for no gain, since the library is static.

### D3. The library contract
`themes.json` holds `{ "version": "v<semver>" }`. The fetch downloads `opentodo-themes-<version>.tar.gz` and `SHA256SUMS` from the themes repo's release, and checks the archive against the sums.

The archive layout (version 1), proposed for `OpenTodoApp/themes`:

```
index.json        { schema: 1, themes: [{ slug, name, kind, author, licence, source, files: ["light.jsonc", "dark.jsonc"] }] }
<slug>/*.jsonc    one theme document per side
```

The website reads only these paths. Any problem fails the build, naming the file. `THEMES_DIR=/path` is a local override, refused by the production Docker build, like `BUNDLE_DIR`.
*Alternative:* a git submodule. It is harder to pin to a reviewed release, and the Docker build has no git.

### D4. The host script: one small inline module
About 1.5 KB, only on `/themes/*`. It does four things:
- Reads `#from` and accepts it only if `new URL(v)` gives an `http:` or `https:` origin equal to `v` with no trailing slash.
- Stores it in `localStorage['ot-theme-host']` inside try/catch.
- Removes `#from` from the address bar with `history.replaceState`, so a copied gallery link doesn't carry it.
- Rewrites every `[data-open]` link's `href` to `${host}/theme#t=${payload}`.

The address field normalises `todo.example.com` to `https://todo.example.com`.

### D5. Analytics never sees the fragment
The self-hosted Umami tracker (`analytics.pixari.dev/script.js`, checked 2026-12-03) sends the full URL, hash included, unless its tag sets `data-exclude-hash="true"`. Today's tag in `Base.astro` doesn't, so `#from=<instance>` would reach analytics. That breaks the app's promise in the `theme-library` proposal that the origin reaches "neither the website's server logs nor its analytics".

The fix is site-wide: add `data-exclude-hash="true"` to the tag in `Base.astro` for every page. No page uses the hash for anything analytics needs. The browser test asserts the recorded payload. D4's `replaceState` is a second layer.
*Alternative:* skip analytics on `/themes/*`. That keeps the hash elsewhere and leaves the site without consistent rules.

### D6. Navigation
The features overview gets a "Make it yours" group linking `/themes/` and `/templates/`. `/templates/` keeps its URL here; `site-hubs` moves it. The header's `match` list for Features gains `/themes/`. The footer's Product group gains Themes.

## Risks / Trade-offs

- [The themes repo has no release yet] → The gallery shows its empty state, which is still useful. The pin is optional while `themes.json` is absent.
- [The kit's API changes in a later release] → The bundle stability rule keeps paths for one more release, and the build fails naming a missing export (spec scenario "A broken kit").
- [Copied links are long, 0.5–1.2 KB, in chat apps] → This was accepted by the app's design D2. The page also offers Download file.
- [Build time] → Deriving a theme takes under 5 ms in the app's timing test. 100 themes add under a second. The fetch adds one download of a few KB.
- [Visitor download] → 0 KB of kit. Each theme page adds about 1.5 KB of inline script and the inline tokens of one or two themes, about 3 KB. The gallery index adds the tokens per card, about 1 KB each.

## Migration Plan

1. Ship task group 1 (no-kit page) right away, before v1.14.0 is published.
2. When v1.14.0 is published, pin the bundle and ship the gallery with an empty library.
3. Once `OpenTodoApp/themes` publishes v0.1.0, add `themes.json`.

Rollback: removing the gallery code returns the no-kit page, never a 404.

## Open Questions

- Should the built-in catalogue appear as cards? That needs the app to add it to `theme-kit/` (an additive bundle path). The gallery would pick it up through the same `index.json` shape with no spec change. Request it in the app repo separately.
