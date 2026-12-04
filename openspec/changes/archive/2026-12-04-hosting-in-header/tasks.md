# Tasks

## 1. Header

- [x] 1.1 Add Hosting (`/get/run/`) to `HUBS` after Get OpenTodo and make `currentHub` pick the longest matching prefix. Verify: `scripts/test/hubs.test.mjs` covers `/get/run/self-host/` (Hosting), `/de/get/run/self-host/` (Hosting) and `/get/apps/` (Get OpenTodo).
- [x] 1.2 Label it in German. Verify: `/de/` shows Hosting in its header, and `npm run check:structure` passes.
- [x] 1.3 Browser tests list Hosting in the header and the phone menu, and the header stays on one line at 768 px in English and German. Verify: `npm run test:browser`.
