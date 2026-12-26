## 1. The table and the pages

- [x] 1.1 `scripts/lib/learn-needs.mjs` with every published entry under one need; the build fails on a missing, doubled or gone entry (`learn-needs.test.mjs`)
- [x] 1.2 `/learn/` by need (`learn-needs.test.mjs`: the home links every need)
- [x] 1.3 `/learn/for/<need>/` (`learn-needs.test.mjs`: each page links all its entries)
- [x] 1.4 Readable card pictures, also on `/learn/ideas/` (shots at 390 and 1280 px)

## 2. Links

- [x] 2.1 Three others for the same need at the end of lessons, ideas, articles, how-tos, switch guides and templates (`learn-needs.test.mjs`)
- [x] 2.2 The six needs on the home page in eight languages, the blog's first page and the Docs home (`home.spec.ts` height, built pages)
- [x] 2.3 Need pages in the search index and in the content check's list of pages (`npm run check:links`)

## 3. Checks

- [x] 3.1 `npm run check`, `npm test`, `npm run check:dist`, `npm run test:browser`; shots at 390 and 1280 px, light and dark
