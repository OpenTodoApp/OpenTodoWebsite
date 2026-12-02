## ADDED Requirements

### Requirement: Desktop program downloads
`/apps/` SHALL have a section, after the store apps, that links the OpenTodo program for macOS and Windows: one link per macOS and Windows file listed in the pinned release's `SHA256SUMS`, at that release's download URL, named by system and architecture (Apple Silicon, Intel, x64, Arm) with an icon from the bundle's sprite and no logo. The section SHALL say that the program runs OpenTodo on the visitor's computer, is used in the browser at `localhost:8080`, runs while its window is open and stops when it is closed. It SHALL say where the tasks are kept: in a `data` folder inside the folder the program starts in (the app's default `./data`, relative to the working directory), so the visitor first moves the file into a folder of its own, `OpenTodo` in the home folder. It SHALL then give, as a short numbered list per system, the exact way to start it so the data lands there: on macOS, `chmod +x` with the file's path and `cd ~/OpenTodo && ./opentodo-darwin-arm64` in Terminal (with the Intel file name), never a Finder launch, whose working directory is the home folder; on Windows, a double-click on the file in its folder, whose working directory is that folder, and the resulting data path. It SHALL say what Gatekeeper and SmartScreen do on the first start of these unsigned files: on macOS the first run from Terminal is stopped, and the visitor allows it in System Settings → Privacy & Security with Allow Anyway (macOS 14 and earlier) or Open Anyway (macOS 15 and later), then runs it again; on Windows, More info, then Run anyway. It SHALL say plainly that the program is reachable by other devices on the same network, shared or public Wi-Fi included (the app's default `OPENTODO_ADDR` is `:8080`, every interface), and that the first account created becomes the owner; that on Windows the firewall asks the first time and Cancel keeps other devices out while this computer still opens it; and how to keep it to this computer with `OPENTODO_ADDR=127.0.0.1:8080`, in the exact Terminal form for macOS and the Command Prompt `set` form for Windows, linking the configuration docs' Server and network section of the pinned release. It SHALL link the release with every download and its checksums. File names and the version SHALL come from the pinned release, so the section changes with `bundle.json`; the data location, the default address and the docs anchor SHALL be checked against the pinned release's source and bundle when `bundle.json` changes. A preview or local bundle, or a release without these files, SHALL show no section. It SHALL read at 360 px wide without JavaScript, with commands wrapping instead of scrolling sideways, in light and dark, in every language of the apps page, with each system's menu and button names as that system shows them in the language.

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
- **THEN** the section gives `OPENTODO_ADDR=127.0.0.1:8080` in the Terminal and Command Prompt forms, and links `/docs/self-hosting/configuration/#server-and-network`

### Requirement: Desktop links lead to the apps page
The home hero in every language SHALL show a "Windows and Mac" link beside the App Store and Google Play badges when the pinned release has desktop downloads, leading to `/apps/#computer` in the page's language. The note under the hero buttons SHALL be about the demo ("The demo needs no account and nothing to install."), so it does not contradict the download link below it.

#### Scenario: Home hero
- **WHEN** a visitor on `/it/` follows "Windows e Mac" under the hero
- **THEN** `/it/apps/#computer` opens at the desktop downloads
