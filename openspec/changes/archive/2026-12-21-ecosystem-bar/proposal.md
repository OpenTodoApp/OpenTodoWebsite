# Proposal

## Why

OpenTodo is now one of three apps from the same project: OpenTodo, OpenTodoFamily and OpenTodo Read. OpenTodo Read's website (read.open-todo.app) opens every page with a thin "The OpenTodo ecosystem" bar that names the three apps and links them. OpenTodo's own site has no such line: a visitor here never learns that Read exists, and Family is only reachable from the header's announcement link. The maintainer wants the same bar on this site, so the two sites read as one family.

## What Changes

- Every page, in every language, opens with the ecosystem bar above the header: the label "The OpenTodo ecosystem", the three apps with their marks (OpenTodo marked as the current one, Family, Read), and "How they fit", a link to Read's `/ecosystem/` page.
- OpenTodo leads to this site's home page, Family to `/get/family/`, both in the page's language where it exists; Read leads to read.open-todo.app.
- The apps and the two addresses are one list in the site-wide constants; the marks are the same inline component as on Read's site, so they follow light and dark.

Pages affected: the shared layout (every page). Out of scope: the header's "New: OpenTodoFamily" link (stays), a page of our own on how the apps fit together, a Read page on this site. No new build dependency.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `website-platform`: a new requirement for the ecosystem bar in the shared layout.

## Impact

- `src/lib/site.ts` (`ECOSYSTEM`, `ECOSYSTEM_PAGE`), `src/components/EcosystemBar.astro` and `Mark.astro` (new, as on Read's website), `src/layouts/Base.astro` (one line), `src/styles/site.css` (the bar's rules, copied from Read's site), `src/i18n/path/en.mjs` and `de.mjs` (two labels), `scripts/test/ecosystem.test.mjs` (new).
