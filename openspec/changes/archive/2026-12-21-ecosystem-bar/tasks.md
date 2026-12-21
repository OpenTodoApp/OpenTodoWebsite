# Tasks

## 1. The bar

- [x] 1.1 Add `ECOSYSTEM` and `ECOSYSTEM_PAGE` to `src/lib/site.ts`, `src/components/EcosystemBar.astro` and `Mark.astro` from Read's website (D1), the bar in `src/layouts/Base.astro` before everything else (D2), its CSS in `src/styles/site.css` (D3), and the two labels in `src/i18n/path/en.mjs` and `de.mjs`; verify `npm run build` passes and the built home page shows the bar.
- [x] 1.2 Add `scripts/test/ecosystem.test.mjs`: the English, German and About pages carry the bar before the header, labelled in their language, with OpenTodo, Family and Read in that order, OpenTodo current, and "How they fit" leading to Read's `/ecosystem/`; verify `npm test` passes after the build.

## 2. Checks

- [x] 2.1 Run `npm run check`, `npm run build`, `npm run check:dist` and `npm test`, and verify they pass; look at the home page at 1280 and 390 px in both themes, in English and German.
