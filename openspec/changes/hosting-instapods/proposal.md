## Why

The owner, 3 December 2026: Railway leaves the site, and InstaPods joins it after PikaPods. InstaPods runs OpenTodo on a small server of your own, with HTTPS, a custom domain and daily backups. Its link is InstaPods' plain OpenTodo page, with no affiliate code, so the disclosure on `/hosting/`, which said every link passes a share to the project, would no longer be true.

## What Changes

- `/hosting/`: Railway is removed. InstaPods is added after PikaPods, with its six facts read from <https://instapods.com/apps/opentodo/> on 2026-12-03, its steps, and a button in the site's own style. The spec forbids logos on this page, so InstaPods' deploy-button image is not used here.
- The disclosure now names the one link that carries a share: "The PikaPods link supports the project, which receives a share when it's used. InstaPods is listed without one."
- The rule in `src/lib/hosting.ts` that listed only companies that share revenue now says a company is added on the owner's word.
- The app repository's README: Railway leaves the managed-hosting and support lines, and InstaPods follows PikaPods, with its deploy button. That is a separate pull request in OpenTodoApp/OpenTodo.

## Changed after review (3 December 2026)

The owner removed the "checked on" line under each host and the disclosure line from `/hosting/`. The date stays in `src/lib/hosting.ts`, to know when to read the hosts' pages again; the page says nothing about an arrangement with a host. The PikaPods note on `/start/` and `/install/` and the support page's line are unchanged.

## Out of scope

- The Railway guide in the app's docs (`/docs/self-hosting/railway/`) and its template. They stay in the app repository until the owner decides otherwise.
- An InstaPods guide in the app's docs. `/hosting/` links one automatically once the pinned bundle has `/docs/self-hosting/instapods/`.
- Prices are not compared, and no option is called recommended.

## Pages and sections affected

`/hosting/` only.

## New build dependency

None.
