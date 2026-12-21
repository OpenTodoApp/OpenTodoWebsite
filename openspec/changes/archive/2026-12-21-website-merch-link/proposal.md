# Proposal

## Why

OpenTodo now has a merch shop on Spreadshop (https://opentodo.myspreadshop.de): tees, hoodies, mugs and totes with the mark and a few short lines. Spreadshop prints and ships each order. The site links every other way to support the project from the footer and from Support; the shop is not reachable from the site.

## What Changes

- The footer's Community list, on every page in every language, gets a "Merch" item after Sponsor, pointing at the shop.
- The Support page's "If you'd like to help" callout gets one line after the PikaPods line: a link to the shop.
- The address is one entry in the site-wide constants, like the coffee and Sponsors pages, so a changed shop address is one edit.

Pages affected: the shared footer (every page), `/support/`. Out of scope: embedding the shop with Spreadshop's script (the site loads no third-party scripts), product pictures or prices on the site (they change in the shop), a header item. No new build dependency.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `website-community`: a new requirement for the merch link in the footer and on Support.

## Impact

- `src/lib/site.ts` (the `merch` constant), `src/components/SiteFooter.astro` (one list item), `src/i18n/path/en.mjs` and `de.mjs` (the label), `src/pages/support.astro` (one line), `scripts/test/community.test.mjs` (one test).
