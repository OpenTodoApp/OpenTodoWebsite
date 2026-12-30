## Why

The maintainer wants to close 2026 with a post about the year in numbers, with charts a reader can explore. Posts are Markdown and have had no interactive charts so far.

## What Changes

- A News post, `/blog/opentodo-2026-in-numbers/`, on pull requests, fixed bugs, stars, contributors, community apps, languages and costs of the three apps.
- The post fills the page and is told by the scroll: a night sky with one point for each GitHub star, charts that draw themselves week by week, the community apps sideways, a sunrise at the end, two large links and share links with ready texts. It is dark in both themes.
- A post may carry charts drawn by the site's own script, over figures that are already in its text as tables or lists.

Out of scope: a general chart component for every post, live figures, and any number that would need telemetry.

## Impact

The blog section only: `src/content/blog/opentodo-2026-in-numbers/`, `src/components/blog/YearStory.astro`, `public/media/blog/opentodo-2026-in-numbers/`, `src/scripts/year-charts.ts` and `src/pages/blog/[slug].astro`. No new dependency. Only this post loads the script.
