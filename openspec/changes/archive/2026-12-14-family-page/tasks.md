## 1. Header

- [x] 1.1 "New: OpenTodoFamily" pill in the header from 1200 px and first in the phone menu below 768 px, German label on German pages (`SiteHeader.astro`, `site.css`, `de.mjs`); at 1200 and 1280 px in English and German the header stays on one line and the page does not scroll sideways (Playwright measure)

## 2. Page

- [x] 2.1 `/get/family/` with what it is, why, early work, how it relates to OpenTodo, what you need, screenshots and links (`src/lib/family.ts`, `src/pages/get/family/index.astro`, `src/assets/family/`); reads at 360 px without JavaScript, light and dark
- [x] 2.2 `npm run build`, `npm test`, `npm run check:dist`, `npm run check:structure`, `openspec validate --all --strict`
