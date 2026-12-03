# website-help Specification

## Purpose
The help layer of the site: a help landing, task-based how-tos, install pages per platform, switch pages per app, and an FAQ, with the rules that keep them true to the pinned release.

## Requirements

### Requirement: How-to collection
The site SHALL have a how-to collection rendered at `/how-to/<slug>/`, listed on the Academy library's how-to page `/academy/library/how-tos/` grouped in a fixed order. Each how-to SHALL carry:
- a last-reviewed date;
- the search phrase it is written for (`query`), checked for uniqueness with the Academy's lessons and ideas;
- at least one documentation source of the pinned release;
- a group;
- numbered steps.

Every paragraph that claims a feature SHALL link to its documentation page. A how-to MAY show one screenshot, which SHALL be a screenshot of the bundle.

#### Scenario: Groups in order
- **WHEN** the how-to index is built
- **THEN** its groups appear in the order Get started, Every day, Phone and notifications, Together, Fix it, Run the server

#### Scenario: Troubleshooting as its own page
- **WHEN** a visitor searches the web for reminders not arriving on an iPhone
- **THEN** a how-to in the Fix it group answers it with steps and links to the notifications documentation of the pinned release

#### Scenario: Missing screenshot key
- **WHEN** a how-to names a screenshot that is not in the bundle manifest
- **THEN** the build fails and names the how-to and the key

#### Scenario: Stale how-to
- **WHEN** a how-to's last-reviewed date is older than one year at build time
- **THEN** the build reports it as stale

#### Scenario: Missing search phrase
- **WHEN** a how-to has no `query`
- **THEN** the build fails and names the how-to and the field

### Requirement: Install pages per platform
The site SHALL have an index at `/install/` and one page per platform (iPhone and iPad, Android, Windows, Mac, Linux, ChromeOS) with the install steps, how reminders reach that device, how to share into the app there, and what to do when the browser offers no install option. Every step SHALL link the section of the install or notifications documentation of the pinned release it comes from. The pages SHALL read at 360 px wide without JavaScript.

#### Scenario: iPhone reminders
- **WHEN** a visitor reads the iPhone and iPad page
- **THEN** it says that reminders when the app is closed need the installed app, with a link to the notifications documentation

#### Scenario: No install option
- **WHEN** a visitor's browser shows no install option
- **THEN** the page says the server needs a secure address and to ask whoever runs it, with a link to the documentation

### Requirement: Switch pages per app
The site SHALL have an index at `/switch/` with a glossary of the other apps' words, and one page per app (at least Todoist, Things, TickTick, Linear and Microsoft To Do) with the export steps, the import path of the pinned release, what comes across and what does not, a term map and a first-week checklist. Its title SHALL name it as an open-source alternative to the app ("Open-source Todoist alternative") and its description SHALL say that OpenTodo is free, open source and self-hosted before the page's summary; its heading stays "Moving from <app>". It SHALL carry a BreadcrumbList. Facts about the other app SHALL carry a "checked on" date no older than 180 days at build time. A page SHALL NOT promise a one-step import unless the app's import format is in the pinned bundle's manifest.

#### Scenario: Named importer released
- **WHEN** the pinned bundle's manifest lists the app's import format and its docs contain the app's switch guide
- **THEN** the switch page links that guide as the one-step path

#### Scenario: No named importer yet
- **WHEN** the pinned bundle's manifest does not list the app's import format
- **THEN** the switch page says there is no one-step importer in this release and describes the CSV or JSON path

#### Scenario: Stale switch page
- **WHEN** a switch page's "checked on" date is older than 180 days at build time
- **THEN** the build reports it as stale

#### Scenario: Honest about losses
- **WHEN** the importers of the pinned release drop something the other app has (for example comments)
- **THEN** the page lists it under what does not come across

### Requirement: First-time operator toolkit
The toolkit SHALL include pieces for a person who has never run a server: a first-server piece, a Raspberry Pi piece and a server-health piece, each with a last-reviewed date and documentation sources of the pinned release, and every claim linked to its documentation page.

#### Scenario: Raspberry Pi
- **WHEN** a visitor reads the Raspberry Pi piece
- **THEN** it links the Docker documentation for the bind-mount ownership and the backups documentation for copies off the device

### Requirement: Phone apps page
The site SHALL have a page at `/apps/` for the phone apps: the official App Store badge linking to the App Store listing and the official Google Play badge, the same height, linking to the Google Play listing, and F-Droid as a greyed button that links nowhere, cannot be focused, is announced as unavailable and says where the store stands without a date. On Android the page SHALL point to Google Play first and name the GitHub APK as an alternative. The page SHALL say plainly that the first version shows the web app inside a native shell and is not yet the quality wanted, that a fully native version is being built, and that the web app installed from the browser is a good alternative, linking `/install/`. When a store listing goes live or the native version ships, the page changes with it. It SHALL read at 360 px wide without JavaScript, in light and dark.

#### Scenario: Reading on a phone
- **WHEN** a visitor opens `/apps/` at 390 px wide without JavaScript
- **THEN** they see the App Store and Google Play badges, the greyed F-Droid button and the paragraph about this version, without sideways scrolling

#### Scenario: Keyboard
- **WHEN** a keyboard user tabs through `/apps/`
- **THEN** the App Store and Google Play badges take focus and the F-Droid button does not

### Requirement: App Store links lead to the apps page
Every App Store or Google Play badge or link on the site outside `/apps/` and the Ecosystem page SHALL lead to `/apps/` in the page's language, not to the store.

#### Scenario: Home hero
- **WHEN** a visitor on `/it/` follows the App Store or Google Play badge under the hero
- **THEN** `/it/apps/` opens

### Requirement: The web app leads the apps page
`/apps/` SHALL first present the installable web app as the recommended way on phones and computers while the native apps are not ready: that it is the full app, installed from the browser, works offline, syncs and updates itself, the install step for iPhone and iPad, Android and computers, push reminders only as the pinned docs describe them, and a link to `/install/`. The store apps SHALL follow it.

#### Scenario: Order
- **WHEN** a visitor opens `/apps/`
- **THEN** the web app section comes before the App Store badge

### Requirement: Ecosystem page
The site SHALL have a page at `/ecosystem/` listing the ways to install OpenTodo on a server or NAS, the apps, and the plugins and integrations, each with one line, its status and a link to its docs page in the pinned release. A store that has not listed OpenTodo SHALL NOT be shown as available. The footer SHALL link it.

#### Scenario: Waiting store
- **WHEN** a visitor reads the Umbrel row
- **THEN** it says the package is submitted and in review, and links the Umbrel guide

### Requirement: Desktop program downloads
`/apps/` SHALL have a section, after the store apps, that links the OpenTodo program for macOS and Windows: one link per macOS and Windows file listed in the pinned release's `SHA256SUMS`, at that release's download URL, named by system and architecture (Apple Silicon, Intel, x64, Arm) with an icon from the bundle's sprite and no logo. The section SHALL say that the program runs OpenTodo on the visitor's computer, is used in the browser at `localhost:8080`, runs while its window is open and stops when it is closed. It SHALL say where the tasks are kept: in a `data` folder inside the folder the program starts in (the app's default `./data`, relative to the working directory), so the visitor first moves the file into a folder of its own, `OpenTodo` in the home folder. It SHALL then give, as a short numbered list per system, the exact way to start it so the data lands there: on macOS, in Terminal, `cd ~/OpenTodo`, `chmod +x` on the file, `export OPENTODO_ADDR=127.0.0.1:8080` and `./opentodo-darwin-arm64` (with the Intel file name), so that only this computer can reach it by default (the macOS firewall is off by default), with one clause on leaving out the `export` line to let other devices in, never a Finder launch, whose working directory is the home folder; on Windows, a double-click on the file in its folder, whose working directory is that folder. Each command SHALL stand on its own line in a `<pre>` block, so file names do not wrap mid-name at 360 px, and inline file names SHALL not break either. It SHALL say what Gatekeeper and SmartScreen do on the first start of these unsigned files: on macOS the first run from Terminal is stopped, and the visitor chooses Allow Anyway or Open Anyway, whichever System Settings → Privacy & Security shows, then runs it again; on Windows, More info, then Run anyway. It SHALL say plainly that without `OPENTODO_ADDR=127.0.0.1:8080` the program is reachable by other devices on the same network, shared or public Wi-Fi included (the app's default `OPENTODO_ADDR` is `:8080`, every interface), and that the first account created becomes the owner; that on Windows the firewall asks the first time and Cancel keeps other devices out while this computer still opens it; and how to keep it to this computer on Windows, in PowerShell (`$env:OPENTODO_ADDR="127.0.0.1:8080"`, never `set`, which in PowerShell leaves the server on every interface), naming the Arm file too, and that the startup line `msg="opentodo listening"` then shows `addr=127.0.0.1:8080`, linking the configuration docs' Server and network section of the pinned release. It SHALL link the release with every download and its checksums. File names and the version SHALL come from the pinned release, so the section changes with `bundle.json`; the data location, the default address and the docs anchor SHALL be checked against the pinned release's source and bundle when `bundle.json` changes. A preview or local bundle, or a release without these files, SHALL show no section. It SHALL read at 360 px wide without JavaScript, with commands wrapping instead of scrolling sideways, in light and dark, in every language of the apps page, with each system's menu and button names as that system shows them in the language.

#### Scenario: Pinned release
- **WHEN** the site is built with a release whose `SHA256SUMS` lists `opentodo-darwin-arm64`
- **THEN** `/apps/` links `https://github.com/OpenTodoApp/OpenTodo/releases/download/<pinned tag>/opentodo-darwin-arm64` as macOS Apple Silicon

#### Scenario: Preview bundle
- **WHEN** the site is built from a preview or local bundle
- **THEN** `/apps/` shows no desktop downloads and the home hero no desktop link

#### Scenario: Reading on a phone
- **WHEN** a visitor opens `/apps/#computer` at 360 px wide without JavaScript
- **THEN** they see every download, where the data goes, the numbered steps for Mac and Windows with their commands, and how to keep it to this computer, without sideways scrolling

#### Scenario: Data next to the program
- **WHEN** a visitor follows the Mac steps
- **THEN** OpenTodo starts with `~/OpenTodo` as its working directory and keeps the tasks in `~/OpenTodo/data`, not in the home folder or Downloads

#### Scenario: Only this computer
- **WHEN** a visitor wants nobody else on a café Wi-Fi to reach it
- **THEN** the Mac steps already bind to `127.0.0.1:8080`, the Windows paragraph gives the PowerShell form, and the section links `/docs/self-hosting/configuration/#server-and-network`

### Requirement: Desktop links lead to the apps page
The home hero in every language SHALL show a "Windows and Mac" link beside the App Store and Google Play badges when the pinned release has desktop downloads, leading to `/apps/#computer` in the page's language. The note under the hero buttons SHALL be about the demo ("The demo needs no account and nothing to install."), so it does not contradict the download link below it.

#### Scenario: Home hero
- **WHEN** a visitor on `/it/` follows "Windows e Mac" under the hero
- **THEN** `/it/apps/#computer` opens at the desktop downloads
