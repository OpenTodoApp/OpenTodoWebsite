## 1. Release files

- [x] 1.1 `fetch-bundle` keeps the names in the release's `SHA256SUMS` as `assets`; `desktopDownloads()` picks the macOS and Windows files (`npm test`: fetch-bundle tests)

## 2. Pages

- [x] 2.1 `/apps/` in every language shows the section "On your computer" with the downloads, the line about the program, the first start and the release link (`/apps/#computer` in the build)
- [x] 2.2 The home hero in every language links "Windows and Mac" to `/apps/#computer` (`/`, `/it/` in the build)
- [x] 2.3 The strings in every dictionary (`npm test`: i18n shape)

## 3. Review fixes

- [x] 3.1 Where the data goes, the steps per system and the window: `computerIntro`, `computerMac`, `computerWindows` in every dictionary (`/apps/#computer` in the build, `npm test`: i18n shape)
- [x] 3.2 The network: reachable on the same network, first account owner, the Windows firewall prompt, `OPENTODO_ADDR=127.0.0.1:8080` for macOS and Windows, link to `/docs/self-hosting/configuration/#server-and-network` (`npm run check:links`)
- [x] 3.3 The hero note speaks of the demo in every language (`/`, `/it/` in the build)

## 4. Check

- [x] 4.1 `npm run check`, `npm test`, `npm run build`, `npm run check:dist`, `npm run test:browser` (with `/apps/` and every home page), `openspec validate --all --strict`
