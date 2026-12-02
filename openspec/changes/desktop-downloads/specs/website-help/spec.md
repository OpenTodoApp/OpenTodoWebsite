## ADDED Requirements

### Requirement: Desktop program downloads
`/apps/` SHALL have a section, after the store apps, that links the OpenTodo program for macOS and Windows: one link per macOS and Windows file listed in the pinned release's `SHA256SUMS`, at that release's download URL, named by system and architecture (Apple Silicon, Intel, x64, Arm) with an icon from the bundle's sprite and no logo. The section SHALL say that the program runs OpenTodo on the visitor's computer and is used in the browser, where the tasks are kept, that the files are unsigned with the first start on macOS and on Windows, that other devices on the network can open it and the first account becomes the owner, and SHALL link the release with every download and its checksums. File names and the version SHALL come from the pinned release, so the section changes with `bundle.json`; a preview or local bundle, or a release without these files, SHALL show no section. It SHALL read at 360 px wide without JavaScript, in light and dark, in every language of the apps page.

#### Scenario: Pinned release
- **WHEN** the site is built with a release whose `SHA256SUMS` lists `opentodo-darwin-arm64`
- **THEN** `/apps/` links `https://github.com/OpenTodoApp/OpenTodo/releases/download/<pinned tag>/opentodo-darwin-arm64` as macOS Apple Silicon

#### Scenario: Preview bundle
- **WHEN** the site is built from a preview or local bundle
- **THEN** `/apps/` shows no desktop downloads and the home hero no desktop link

#### Scenario: Reading on a phone
- **WHEN** a visitor opens `/apps/#computer` at 360 px wide without JavaScript
- **THEN** they see every download, the line about what the program is and the first-start steps, without sideways scrolling

### Requirement: Desktop links lead to the apps page
The home hero in every language SHALL show a "Windows and Mac" link beside the App Store and Google Play badges when the pinned release has desktop downloads, leading to `/apps/#computer` in the page's language.

#### Scenario: Home hero
- **WHEN** a visitor on `/it/` follows "Windows e Mac" under the hero
- **THEN** `/it/apps/#computer` opens at the desktop downloads
