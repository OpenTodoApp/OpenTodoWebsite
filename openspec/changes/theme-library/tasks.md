## 1. Pins and data

- [x] 1.1 `themes.json` and `scripts/fetch-themes.mjs` (download once per commit into `.themes/`, `THEMES_DIR` override), run by `npm run bundle`. Verify: `scripts/test/themes.test.mjs` (a cached commit is not downloaded again; a bad pin is refused).
- [x] 1.2 `scripts/lib/themes.mjs`: read, derive, encode and order the library with the bundle's kit; refuse a bad document or a missing kit with the file named. Verify: `scripts/test/themes.test.mjs` (ordering, pair title, refusal messages, payload decodes to the documents).

## 2. Pages

- [x] 2.1 `ThemePreview.astro`: a sketch of the app (sidebar, list, a selected row, priority, a button) coloured by `--ot-*` tokens. Verify: the gallery and theme pages at 360 px in `tests/widths.spec.ts`.
- [x] 2.2 `/themes/` with cards and the filter pages `/themes/kind/<kind>/`; `/themes/<slug>/` with the preview, Light and Dark switch, credits, Open in, Copy theme and Download; `/themes/<slug>/<side>.json`. Verify: `npm run build`, `tests/no-js.spec.ts` and `tests/islands.spec.ts` (filters, switch, `#from=` stored and removed, Open in href, a `javascript:` origin refused).
- [x] 2.3 Privacy page line and the footer's Themes link. Verify: `npm run check:links`.

## 3. Release and checks

- [ ] 3.1 `bundle.json` pins the first release with `theme-kit/`; `themes.json` pins the themes repository's first commit. Verify: `npm run build` against the release.
- [ ] 3.2 Website checks. Verify: `npm test`, `npm run check`, `npm run build`, `npm run check:dist`, `npm run test:browser`, `openspec validate --all --strict`.
