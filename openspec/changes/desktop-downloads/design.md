# Design: desktop-downloads

## Context

The app's release assets include `opentodo-darwin-arm64`, `opentodo-darwin-amd64`, `opentodo-windows-amd64.exe` and `opentodo-windows-arm64.exe` (checked for v1.10.1 and v1.13.3). The app's README describes them as `opentodo-<os>-<arch>`, serving on port 8080 and keeping data in `./data`. The program does not open a browser itself, and it listens on every interface (`OPENTODO_ADDR` defaults to `:8080`). The files are not signed. The bundle's manifest does not name them; its `facts.architectures` lists the container image's platforms only.

## Decisions

### D1. File names come from the release, not from the page

`fetch-bundle` already downloads the release's `SHA256SUMS` to check the bundle. It now keeps every file name there as `assets` in `.bundle/.source.json`, and refetches a cached bundle recorded without them. `desktopDownloads(source)` in `scripts/lib/bundle.mjs` returns, in a fixed order (macOS Apple Silicon, macOS Intel, Windows x64, Windows Arm), the builds whose file the release lists, each linked as `https://github.com/OpenTodoApp/OpenTodo/releases/download/<pinned tag>/<file>`. A preview or local bundle has no release files, so it shows no downloads; so does a release without them. The links follow the pin: bumping `bundle.json` moves them to the new release.

Alternative considered: `releases/latest/download/<file>`. It would link a release the site has not pinned, against "released facts only".

### D2. Where and how it shows

The apps page is where every store badge leads, so the desktop files sit there, in a section after the store apps (`id="computer"`). The home hero adds one bordered link, "Windows and Mac", after the two badges, leading to `/apps/#computer`, so the hero stays one line of badges and does not grow a second set of downloads. Each download is a plain link with the `laptop` icon, the platform's name and its architecture, at least 44 px tall, in a grid that is one column at 360 px. The labels say what the program is and is not: it runs on your computer and you use it in your browser; no "app" wording, no logo.

### D3. Words in every language

The new strings are in every dictionary of the home and apps pages, so the i18n shape test holds. Operating system names and architectures stay English (`lang="en"` on translated pages), like the store names. The macOS and Windows menu names are the ones those systems show in each language. The translations are new and wait for a native reader like the others.

## Effect on build time and download size

None measurable on the build: one extra list read from a file `fetch-bundle` already downloads. Visitors get about 1 KB more HTML on `/apps/` and about 0.3 KB on each home page, and no script.
