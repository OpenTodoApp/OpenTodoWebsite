# Proposal: hosting-deploy-buttons

## Why

The owner asked (2026-12-11) for each hosting company on `/get/run/` to use its own deploy button, and for InstaPods to be linked through the project's referral address (`https://app.instapods.com/signup?r=opentodo`) instead of its plain app page.

## What Changes

- On `/get/run/`, each hosting company's button is the host's own deploy button image ("Run on PikaPods", "Deploy on InstaPods"), linking the host's address in `MANAGED_HOSTS`. The own server keeps the site's primary button.
- The images are copies served by the site from `public/badges/`, so a visit makes no request to a host before the person clicks.
- InstaPods' address becomes the referral address everywhere the site links it.
- The page still says nothing about any arrangement between a host and the project.

## Capabilities

### Modified Capabilities

- `marketing-website`: "Hosting page" allows each host's own deploy button, served by the site, in place of a logo-free button.

## Impact

`src/lib/hosting.ts`, `src/pages/get/run/index.astro`, `src/styles/site.css`, `scripts/test/hosting.test.mjs`, two SVGs in `public/badges/` (1.3 kB and 6.2 kB). No new dependency, no script, no third-party request.
