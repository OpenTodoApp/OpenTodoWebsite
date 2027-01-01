## Why

Release builds of the OpenTodo web app are signed, and installed apps check every update (OpenSpec `signed-web-app` in the app repository, task 5.5). The app's Settings → About links the website's Security page (`/security/#app-signing`) for the published key fingerprints, and its **Verify** button is meant to open `/security/verify#<fingerprint>`, a page that says whether a key is OpenTodo's. The maintainer confirmed the signing setup on 2026-12-30, so the keys are final.

## What Changes

- `/security/` gains "App signing keys" (`#app-signing`): the release and recovery keys' fingerprints, in full and in the short form the app shows, with a link to how signing works.
- A static page `/security/verify/` reads the fingerprint after `#` in its address, compares it in the browser with the published list and says "This is OpenTodo's release key.", "This is OpenTodo's recovery key." or "This key is not one of OpenTodo's." The fragment never reaches any server. Without JavaScript the page shows the list to compare by eye.
- The fingerprints come from the pinned app bundle (the key table of `docs/security/signed-app.md`), never typed in by hand.

## Impact

The Security page and one new page under it. No dependency, no third-party request.
