# Proposal

## Why

App tag v1.14.0 adds **Browse themes** to Settings › Appearance (app change `theme-library`, PR #2466). The button opens `https://open-todo.app/themes/#from=<instance origin>`. That address returns 404 today. The release is tagged but not yet published, so the website needs a `/themes/` page before then. Then, once a bundle with the theme kit is pinned, it needs a gallery where a person can add a theme to their own OpenTodo in one click.

## What Changes

- **A `/themes/` page now, without the kit.** While the pinned bundle has no `theme-kit/`, the page says how to get themes in the pinned release: the built-in catalogue, the theme editor and importing a file. Each statement links the themes documentation of the pinned bundle. The app's link stops being a 404 before v1.14.0 is published.
- **The gallery, once the kit is pinned.**
  - A grid of themes from a pinned release of `OpenTodoApp/themes`, with static filter pages for light, dark and pairs.
  - One page per theme at `/themes/<slug>/`.
  - Previews and contrast results come from the bundle's theme kit at build time, so they match the app.
- **Open in your OpenTodo.** Each theme page links `https://<instance>/theme#t=<payload>`. The instance comes from `#from` (sent by the app) or from an address the visitor types. It is remembered only on the device, and the visitor can forget it. Copy theme link and Download file work for everyone, also without JavaScript.
- **Privacy.** The instance address and the theme stay in the URL fragment and in the visitor's browser. The site's analytics never records a fragment.
- **Navigation.** Features links Themes under a "Make it yours" group, and the footer's Product group links it. Features is marked current on `/themes/`.
- **A pinned library.** A new `themes.json` pins a release of `OpenTodoApp/themes`, fetched and checked the same way as the bundle (release asset and `SHA256SUMS`). The build fails on a theme the kit refuses.

## Capabilities

### New Capabilities
- `website-themes`: the themes page and gallery. Covers each theme's page, Open in your OpenTodo, remembering the instance, the pinned theme library and the privacy of theme links on the website.

### Modified Capabilities
- `website-bundle`: the site reads `theme-kit/` when the pinned bundle carries it, and leaves the theme features out otherwise.

## Impact

- **Pages:** new `/themes/`, `/themes/light/`, `/themes/dark/`, `/themes/pairs/` and `/themes/<slug>/`. The features overview and the footer each get one new link. No other page changes.
- **Build:** a new `themes.json` pin and a fetch step beside `scripts/fetch-bundle.mjs`. Previews are derived in Node with the kit at build time. **No new npm dependency**: the kit is a dependency-free ES module from the bundle.
- **Downstream:** `OpenTodoApp/themes` must publish releases with `opentodo-themes-<version>.tar.gz` and `SHA256SUMS`, in the layout `design.md` D3 states. Until its first release, the gallery shows the empty state.
- **Out of scope:**
  - Ratings, download counts or any telemetry.
  - Uploading or submitting themes on the website. Contributions go by pull request to the themes repository.
  - Showing an arbitrary theme from a pasted link.
  - The built-in catalogue as gallery entries, until the bundle carries it.
  - The header redesign, which is the `site-hubs` change.
