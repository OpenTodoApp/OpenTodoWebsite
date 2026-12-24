## Why

Three people asked on 24 December 2026 what the site already answers, but not where they looked: whether OpenTodo syncs between devices, whether it needs their own server or a paid service, and why it would not install or work offline on an `http://` address at home. Above the fold the home page says "A calm task list", and none of free, open source, server, sync or offline. The answers sit in the Docs, three clicks away. The maintainer asked for a site in layers, where the most important facts are clear in five seconds and each layer gives more detail.

## What Changes

- **Layer 0, the hero**: the headline stays; the line under it says OpenTodo is free and open source and that the phone and computer stay in sync through a server you run at home or rent from the cheapest host's monthly price. The second button reads "Get started".
- **Layer 1, How OpenTodo works**: a new part right after the stage, replacing "Yours, for good" and "Use it, or run it". It shows the devices and the server they sync through, the promises row, where the server runs (at home and free, hosted from the cheapest price, invited by someone), the OpenTodo Family row, and six common questions that open without JavaScript. The everyday pillars follow it; the last part keeps the community apps and the latest posts.
- **Layer 2**: `/get/` opens with "Do you have an OpenTodo address?" and three answers (yes, no, just looking). `/get/run/` says under its title that the app needs an `https://` address to install and work offline.
- In all eight home languages, and English and German on `/get/`.

Out of scope: the header's hubs (a menu of five items is a later change), a separate questions page, and the Docs page on installing without HTTPS (that lives in the app's repository and reaches the site with a bundle).

## Impact

- Pages: `/` and its seven translations, `/get/` and `/de/get/`, `/get/run/`.
- Code: `src/components/home/HomeStory.astro`, `src/components/pages/GetPage.astro`, `src/pages/get/run/index.astro`, `src/lib/hosting.ts` (`cheapestPrice()`), `src/i18n/*.mjs`, `src/i18n/path/{en,de}.mjs`, `src/styles/site.css`, the home tests.
- No new build dependency.
