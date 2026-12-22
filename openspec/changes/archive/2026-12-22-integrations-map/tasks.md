# Tasks

## 1. The map

- [x] 1.1 Add `src/lib/integrations.ts` with every integration, its direction, kind, docs page, `since` and German twin; a shipped entry whose docs page is missing fails `npm run build`.
- [x] 1.2 Add `IntegrationsMap.astro` and show it on the Integrations group page in English and German; the rail counts the map's entries; verify in the built `/features/integrations/` and `/de/features/integrations/`.

## 2. Checks

- [x] 2.1 Run `npm run check`, `npm run build`, `npm run check:dist` and `npm test`, and look at `/features/integrations/` at 1280 and 390 px in light and dark, with and without JavaScript.
