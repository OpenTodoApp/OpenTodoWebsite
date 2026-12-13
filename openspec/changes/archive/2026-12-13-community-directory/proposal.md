# Proposal: community-directory

## Why

The community showcase grew from two projects to five in a week (Dayline, DoFlow, Odot, Buddy, otclip), and more are coming. One long page with every project's full entry and gallery does not scale: the fifth project sits thousands of pixels down, and a visitor who wants to compare has to scroll through every screenshot. The owner asked (2026-12-13) for the community apps to be one click away in the header, and for a page made for the quantity.

## What Changes

- **The header gains Community**, linking `/get/community/`, between Hosting and Blog. It owns `/get/community/` and is current there, as Hosting does inside Get OpenTodo's addresses. The header's limit goes from six links to seven.
- **`/get/community/` becomes a directory**: per category, a grid of compact cards (icon, name, a short line, author, platforms, a Featured mark), featured first. Each card opens the project's own page.
- **Each project gets its own page**, `/get/community/<slug>/`: the full entry (facts, description, highlights, caveat, links, gallery, checked-on date), the other projects of its category, and breadcrumbs that start at Community.
- **The featured cards** on the Get OpenTodo page and the home page open the project's page.
- **DoFlow** (Android, Wear OS and Windows) joins the Phone apps. Its repository states no licence; its page says so.

Out of scope: search, filters by platform and sorting, which a directory of this size does not need yet; translations of the directory.

## Capabilities

### Modified Capabilities

- `marketing-website`: "Five-destination navigation" adds Community.
- `website-community`: "Made by the community" becomes a directory with a page per project.
- `website-platform`: the structure check allows seven header links.

## Impact

`scripts/lib/hubs.mjs`, `scripts/checks/structure.mjs`, `scripts/test/hubs.test.mjs`, `src/lib/community.ts`, `src/pages/get/community/index.astro` (was `community.astro`), new `src/pages/get/community/[slug].astro`, `src/components/community/CommunityCard.astro`, images in `src/assets/community/doflow/`. No dependency, no script, nothing loaded from elsewhere.
