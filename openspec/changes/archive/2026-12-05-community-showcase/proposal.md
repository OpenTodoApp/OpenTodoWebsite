# Proposal: community-showcase

## Why

People who use OpenTodo have started building their own apps on its API: Odot, an offline-first Android client by driftywinds, and Buddy for OpenTodo, a keyboard-first desktop companion by GibaJr. Nothing on the site says they exist, so visitors who would want them do not find them, and their authors get no credit.

## What Changes

- A new page, `/get/community/` ("Made by the community"), under the Get OpenTodo hub: the projects by category (Phone apps, Desktop companions, Integrations and tools; an empty category is not shown), each with its icon, name, author, platforms, licence, description, highlights, a caveat where needed, its download and source links, a sideways gallery of screenshots and a "checked on" date. A note says the projects are not made by the OpenTodo project. The page ends with "Built something for OpenTodo?", linking an issue on the website repository and Discord.
- The list lives in one file, `src/lib/community.ts`; the screenshots and icons are copied from each project's repository under its licence into `src/assets/community/`, so the page loads nothing from GitHub.
- The Get OpenTodo page (English and German) shows the projects as cards with a link to the page.
- The home page, in every language, shows the cards inside its paths part from 640 px; below 640 px, where the home page has no room left within five screens, its closing line links the page instead.
- The footer's Product group links "Community apps" (German: "Community-Apps").

Out of scope: a submission form, fetching data (stars, releases) from GitHub at build or run time, translated versions of `/get/community/`, themes (they have their own library).

## Capabilities

### Modified Capabilities

- `website-community` gains "Made by the community".

## Impact

New: `src/pages/get/community.astro`, `src/components/community/CommunityCard.astro`, `src/lib/community.ts`, `src/assets/community/` (about 1 MB of source images). Changed: `GetPage.astro`, `HomeStory.astro`, `SiteFooter.astro`, the eight home dictionaries, the two path dictionaries, `site.css`. No new dependency. The images go through Astro's image pipeline (AVIF and WebP), adding a few seconds to the build; the community page loads lazily below its first project, and the home page adds two lazily loaded card images from 640 px.
