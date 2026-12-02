# Design: desktop-downloads

## Context

The app's release assets include `opentodo-darwin-arm64`, `opentodo-darwin-amd64`, `opentodo-windows-amd64.exe` and `opentodo-windows-arm64.exe` (checked for v1.10.1 and v1.13.3). The app's README describes them as `opentodo-<os>-<arch>`, serving on port 8080 and keeping data in `./data`, relative to the working directory (`cmd/opentodo/main.go`, `internal/config/config.go` at v1.13.3). The program does not open a browser itself, and it listens on every interface (`OPENTODO_ADDR` defaults to `:8080`). The setup code is off by default and sign-up is closed, so whoever creates the first account becomes the owner. The files are not signed. The bundle's manifest does not name them; its `facts.architectures` lists the container image's platforms only.

## Decisions

### D1. File names come from the release, not from the page

`fetch-bundle` already downloads the release's `SHA256SUMS` to check the bundle. It now keeps every file name there as `assets` in `.bundle/.source.json`, and refetches a cached bundle recorded without them. `desktopDownloads(source)` in `scripts/lib/bundle.mjs` returns, in a fixed order (macOS Apple Silicon, macOS Intel, Windows x64, Windows Arm), the builds whose file the release lists, each linked as `https://github.com/OpenTodoApp/OpenTodo/releases/download/<pinned tag>/<file>`. A preview or local bundle has no release files, so it shows no downloads; so does a release without them. The links follow the pin: bumping `bundle.json` moves them to the new release.

Alternative considered: `releases/latest/download/<file>`. It would link a release the site has not pinned, against "released facts only".

### D2. Where and how it shows

The apps page is where every store badge leads, so the desktop files sit there, in a section after the store apps (`id="computer"`). The home hero adds one bordered link, "Windows and Mac", after the two badges, leading to `/apps/#computer`, so the hero stays one line of badges and does not grow a second set of downloads. Each download is a plain link with the `laptop` icon, the platform's name and its architecture, at least 44 px tall, in a grid that is one column at 360 px. The labels say what the program is and is not: it runs on your computer and you use it in your browser; no "app" wording, no logo.

### D3. Words in every language

The new strings are in every dictionary of the home and apps pages, so the i18n shape test holds. Operating system names and architectures stay English (`lang="en"` on translated pages), like the store names. The macOS and Windows menu names are the ones those systems show in each language. The translations are new and wait for a native reader like the others.

### D4. Where the data goes, the start, the network

The data lands in the working directory, which is not where people expect: a Finder launch runs a Unix executable in Terminal with the home folder as working directory (data in `~/data`), and a double-click in Downloads keeps it in `Downloads\data`, a folder people clean out. So the intro says the tasks are kept in a `data` folder inside the folder the program starts in (said once, not repeated per system), and one short numbered list per system follows:

- **Mac:** a folder `OpenTodo` in the home folder, then in Terminal, one command per line in a `<pre>`: `cd ~/OpenTodo`, `chmod +x opentodo-darwin-arm64`, `export OPENTODO_ADDR=127.0.0.1:8080`, `./opentodo-darwin-arm64`, with the Intel file name beside it. The macOS firewall is off by default, so the commands bind to localhost; one clause says to leave out the `export` line to let other devices in. The variable sits on its own `export` line, rather than before the program on one line, so every line fits a 360 px screen without scrolling. Starting from Terminal also fixes the working directory. A browser-downloaded file carries the quarantine flag, so Gatekeeper stops the first run; the visitor chooses Allow Anyway or Open Anyway, whichever Privacy & Security shows (the label differs by macOS version), and runs the last line again. Control-click → Open in Finder is not offered: it would start the program with the home folder as working directory.
- **Windows:** a folder `OpenTodo` in `%USERPROFILE%` (not Documents, which OneDrive may sync), then a double-click on the file there: File Explorer starts a program with its own folder as working directory. SmartScreen: More info, then Run anyway. Because a double-clicked program listens on every interface, Windows Firewall asks once; Cancel blocks other devices and leaves localhost working.

The network paragraph says plainly that without `OPENTODO_ADDR=127.0.0.1:8080` other devices on the same network, shared or public Wi-Fi included, can open it and that the first account created becomes the owner. For Windows it gives the PowerShell form (`cd $env:USERPROFILE\OpenTodo`, `$env:OPENTODO_ADDR="127.0.0.1:8080"`, `.\opentodo-windows-amd64.exe`, with the Arm file named): Windows 11's "Open in Terminal" opens PowerShell, where `set OPENTODO_ADDR=…` silently makes a shell variable and leaves the server on every interface, whereas the `$env:` line fails visibly in Command Prompt. It tells the visitor to check the startup line, which v1.13.3 prints with slog's text handler as `msg="opentodo listening" addr=127.0.0.1:8080 …` (`cmd/opentodo/main.go`); it is not always the first line, since config warnings can come before it. It links `/docs/self-hosting/configuration/#server-and-network` (checked in the 1.13.3 bundle). The earlier link to the Docker setup code is gone: the code is off by default and does not apply to this start. The hero note under the buttons now speaks of the demo, so "nothing to install" does not sit above a download link.

Inline `<code>` in this section does not wrap, so a file name never breaks mid-name; the longest inline name fits at 360 px. Commands sit one per line in `<pre>` blocks, each line short enough for 360 px; the blocks are keyboard-focusable and would scroll on their own rather than the page.

## Effect on build time and download size

None measurable on the build: one extra list read from a file `fetch-bundle` already downloads. Visitors get about 3 KB more HTML on `/apps/` (the steps per system) and about 0.3 KB on each home page, and no script.
