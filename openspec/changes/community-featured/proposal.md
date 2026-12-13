# Proposal: community-featured

## Why

The showcase grows: Dayline (iPhone, Mac and Apple Watch) and otclip (a terminal client) join Odot and Buddy. The owner asked (2026-12-13) for Buddy and Dayline to stay in front, and for the others to be listed with less weight. With every project shown as a card on the home page and on `/get/`, four cards would crowd both. Dayline has also not published its source code yet (it will with version 1.0), so the rule that every project links its repository and copies its screenshots from it cannot hold for it.

## What Changes

- A project can be **featured**. The Get OpenTodo page and the home page show the featured projects as cards; `/get/community/` keeps listing every project, the featured ones first in their category. Buddy and Dayline are featured.
- A project whose source code is not published yet shows when it will be, in the project's words, in place of its licence and the Source code link.
- Screenshots come from the project's repository under its licence, or from its website with its author's permission; the page says which.
- Dayline joins the Phone apps and otclip the Desktop companions.

Out of scope: a ranking or votes, and any change to the client list on `/developers/build/`.

## Capabilities

### Modified Capabilities

- `website-community`: "Made by the community" gains featured projects, projects without published source, and screenshots from a project's website.

## Impact

`src/lib/community.ts`, `src/pages/get/community.astro`, `src/components/pages/GetPage.astro`, `src/components/home/HomeStory.astro`, images in `src/assets/community/dayline/` and `src/assets/community/otclip/`. No dependency, no script, nothing loaded from elsewhere.
