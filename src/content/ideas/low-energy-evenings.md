---
title: A list for low-energy evenings
trigger: "By eight in the evening I can still do small things, but the list shows me the budget proposal first."
query: low energy task list
seoTitle: A low-energy task list for tired evenings
description: Mark the easy tasks Low energy, then keep one saved view of the ones you can do right now, with their estimates beside them.
topic: Work
sources: [/docs/filters/, /docs/saved-views/, /docs/quick-add/, /docs/settings-you/]
recipe:
  kind: filter
  line: "energy: low & available"
  shows: Every open task marked Low energy that is not blocked, parked or starting later, grouped by project.
startFrom: { kind: howto, slug: save-a-filter-as-a-view }
shot:
  name: low-energy
  caption: A Low energy view with five small tasks from Work and Home, each with an estimate between 5 and 20 minutes.
lastReviewed: 2026-12-02
---
## Set it up

1. Turn on Energy levels in Settings, under How you work. [How you work](/docs/settings-you/#how-you-work)
2. Mark small tasks as you add them: `~low` in quick add, with an estimate such as `+15m` so the row shows how long each takes. [Dates and times](/docs/quick-add/#dates-and-times)
3. Type the query above on the New view page and save it as Low energy. [Saving views](/docs/filters/#saving-views)

## Good to know

- There is no filter term for estimates in this version, so the energy level does the sorting; the estimate is shown on each row. [Saving views](/docs/filters/#saving-views)
- For just today's easy tasks, add `& today` to the query. [The end of the day: easy tasks for today](/docs/filters/#28-the-end-of-the-day-easy-tasks-for-today)
