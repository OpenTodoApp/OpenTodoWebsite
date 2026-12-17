## 1. Cards

- [x] 1.1 A `price` per host and for the own server; whom it suits, the price and the button at the top of each card; the steps folded under "Set it up" (`src/lib/hosting.ts`, `src/pages/get/run/index.astro`, `src/styles/site.css`)

## 2. Other hosts

- [x] 2.1 `OTHER_HOSTS` with Werkstatt, checked on 2026-12-17, shown as "Also hosted by" under the options with a text link

## 3. Checks

- [x] 3.1 `scripts/test/hosting.test.mjs` covers the cards and the list of other hosts
- [x] 3.2 `npm run build`, `npm test`, `npm run check:dist`; `/get/run/` looked at in light and dark at 1280 and 390 px
