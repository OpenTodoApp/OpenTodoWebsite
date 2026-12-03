## Why

OpenTodo themes can be written from scratch, and the app now opens a theme from a link (app change `theme-library`, issue OpenTodoApp/OpenTodo#638). People need a place to find them, as Obsidian's theme search and vscodethemes.com offer for their apps. The themes live in the public repository `OpenTodoApp/themes`; this site shows them.

## What Changes

- **`/themes/`**: a gallery of the library's themes, featured first, then newest. Each card is a small preview coloured by the theme's own tokens. Filters for light, dark and pairs.
- **`/themes/<slug>/`**: a larger preview (Light and Dark when the theme has both), the author, licence and source, and three ways in: **Open in \<instance\>**, **Copy theme** (a link that carries the theme in its `#t=` fragment) and **Download**.
- **Instance address**: learnt from the app's Browse themes link (`#from=<origin>`) or typed once, and kept in this browser's `localStorage` only. The privacy page says so.
- **Pins**: `themes.json` pins a commit of `OpenTodoApp/themes`; the bundle pin moves to the first release that ships `theme-kit/`. Previews, links and checks use that kit, so the site colours and encodes a theme exactly as the app does.
- A **Themes** link in the footer's Product column.

## Out of scope

- The themes repository itself (its layout, checks and contribution rules live there).
- Ratings, download counts or accounts: the site counts nothing per theme.
- A demo per theme: the previews replace it at no server cost.

## Capabilities

### New Capabilities
- `theme-library`: the gallery, the theme pages, Open in, Copy theme and Download, the instance address, and the pin of the themes repository.

### Modified Capabilities

None.

## Impact

- Pages: `/themes/`, `/themes/<slug>/`, `/themes/<slug>/<side>.json`; the privacy page (one line); the footer.
- Build: `scripts/fetch-themes.mjs` downloads the pinned commit once (cached in `.themes/`). No new dependency.
- Depends on an app release whose site bundle has `theme-kit/` (the release after 1.13.3).
