## Why

The owner wants Windows and Mac downloads beside the phone app badges. Every OpenTodo release publishes the OpenTodo program for macOS (Apple Silicon and Intel) and Windows (x64 and Arm), but the site only links them from the self-hosting tabs as "Release downloads", and nothing says that a person can run OpenTodo on their own computer without a server.

## What Changes

- `/apps/` in every language gets a section "On your computer" after the store apps: one link per macOS and Windows file of the pinned release, what the program is (it runs OpenTodo on your computer, you use it in your browser at `localhost:8080`, and it runs while its window is open), where the tasks are kept (a `data` folder in the folder it starts in, so it gets a folder of its own first), short numbered steps per system to start it there (Terminal on macOS, a double-click in its folder on Windows) with the first start of an unsigned file by macOS version and on Windows, that other devices on the same network can open it and the first account becomes the owner, how to keep it to this computer (`OPENTODO_ADDR=127.0.0.1:8080`), and a link to the release with every download and its checksums.
- The home hero in every language shows "Windows and Mac" beside the App Store and Google Play badges, leading to `/apps/#computer` in the page's language, like the badges. The note under the hero buttons speaks of the demo, so it does not contradict the download link.
- `scripts/fetch-bundle.mjs` keeps the file names of the pinned release's `SHA256SUMS`, which it already downloads to check the bundle, in `.bundle/.source.json`. The pages link only files that list names, at the pinned tag's download URL.
- Out of scope: native desktop apps, signing or notarising the files, an installer, the `ot` command line, Linux (the self-hosting pages cover it), and the German install path's platform pages.

## Capabilities

### New Capabilities

### Modified Capabilities

- `website-help`: adds "Desktop program downloads" and "Desktop links lead to the apps page".

## Impact

- `scripts/fetch-bundle.mjs`, `scripts/lib/bundle.mjs`, `src/lib/bundle.ts`, `src/components/AppsPage.astro`, `src/components/home/HomeStory.astro`, `src/styles/site.css`, the `apps` and `hero` strings of every dictionary, and the fetch-bundle tests.
- No new dependency and no script: plain links and one icon from the bundle's sprite (`laptop`). No request to GitHub from the visitor's browser until they choose a download.
