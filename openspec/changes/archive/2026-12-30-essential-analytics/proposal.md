## Why

The maintainer asked (2026-12-30) to keep only the essential statistics. Five events that the site sends by itself while someone reads (`section-view`, `scroll-depth`, `engaged-time`, `page-summary`, `visit-context`) were most of what the analytics server stored: about a million in 30 days, next to 170,000 page views. Nobody looks at them.

## What Changes

- The site no longer records which sections are seen, how far a page is scrolled, how long it is in view, or display settings.
- It no longer records the use of the interactive examples (hero demo, feature tour, sync playground), jumps within a page, or that text was copied by hand.
- It still records page views, the links that lead somewhere (docs, demo, GitHub, the other apps, support, other sites), the install commands chosen or copied, documentation searches and copied examples, and script errors.
- `/privacy/` says so.

## Impact

- `public/analytics.js`, `/privacy/`. A smaller script, fewer requests per visit, no new dependency, no effect on build time.
