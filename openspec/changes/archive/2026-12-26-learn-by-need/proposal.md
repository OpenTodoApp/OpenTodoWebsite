## Why

Learn holds 122 lessons, ideas, templates, methods, how-tos and guides, and its home opens 12 of them with one tap. The rest sit behind words for formats (Path, Library, Methods, How-tos), so a reader has to know which format holds the answer before looking for it. From 12 to 26 December 2026 `/learn/` was opened 1,448 times: 28% of the views reached the Library, and the page with all ideas was opened 57 times. The maintainer found it very hard to reach the pages that teach something, and no help to people who want to learn or be inspired, and chose "by need" among three prototypes on 26 December 2026.

## What Changes

- **`/learn/` starts from what a person wants to sort out**: the search, six needs of everyday life with a picture of the app, three jobs of setting up, good places to start and the fixes. The map of the stages leaves the home; every path, idea and library type stays linked at its end.
- **One page per need** at `/learn/for/<need>/`, with everything for it whatever its kind. It opens with the first lesson's sentence in the first person ("The bins go out every Tuesday…").
- **Every entry ends with three others for the same need**, of different kinds first.
- **Cards show the readable part of a screenshot** instead of the whole window.
- The home page in all eight languages, the blog's first page and the Docs home link the six needs.

Out of scope: the addresses of the entries, the paths and their downloads, the library and its topics, which stay as they are; Learn in other languages; a record of what a visitor has read.

## Impact

- Pages: `/learn/`, `/learn/for/<need>/` (nine new), the ends of lessons, ideas, methods, setup guides, how-tos, switch guides (English) and templates, `/` in eight languages, `/blog/`, `/docs/`.
- Code: `scripts/lib/learn-needs.mjs` (the table), `src/lib/needs.ts`, `src/components/learn/`, `src/pages/learn/`, `src/styles/site.css`.
- No new build dependency.
