## 1. Release files

- [x] 1.1 `fetch-bundle` keeps the names in the release's `SHA256SUMS` as `assets`; `desktopDownloads()` picks the macOS and Windows files (`npm test`: fetch-bundle tests)

## 2. Pages

- [x] 2.1 `/apps/` in every language shows the section "On your computer" with the downloads, the line about the program, the first start and the release link (`/apps/#computer` in the build)
- [x] 2.2 The home hero in every language links "Windows and Mac" to `/apps/#computer` (`/`, `/it/` in the build)
- [x] 2.3 The strings in every dictionary (`npm test`: i18n shape)

## 3. Check

- [x] 3.1 `npm run check`, `npm test`, `npm run build`, `npm run check:dist`, `npm run test:browser` (with `/apps/` and every home page), `openspec validate --all --strict`
