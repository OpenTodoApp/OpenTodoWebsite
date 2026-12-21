# Tasks

## 1. The link

- [x] 1.1 Add `merch` to `SITE` in `src/lib/site.ts` (D3), the "Merch" item after Sponsor in the Community list of `src/components/SiteFooter.astro` with its label in `src/i18n/path/en.mjs` and `de.mjs`, and the line under PikaPods in `src/pages/support.astro` (D2); verify `npm run build` passes and the built home page and Support page carry the link.
- [x] 1.2 Extend `scripts/test/community.test.mjs` so the footer of the home page and of the German home page links to the shop after Sponsor, Support links it, and no built page requests anything from Spreadshop; verify `npm test` passes after the build.

## 2. Checks

- [x] 2.1 Run `npm run check`, `npm run build`, `npm run check:dist` and `npm test`, and verify they pass; look at the footer and Support at 360 px in both themes.
