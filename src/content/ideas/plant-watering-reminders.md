---
title: Plants watered on their own rhythm
trigger: "The fern wants water every three days, the cactus every three weeks, and I never remember which was last."
query: plant watering reminders
seoTitle: Plant watering reminders that fit each plant
description: Give every plant its own repeat rule, counted from the day you last watered it, so the list always says which plant is next.
topic: Home
sources: [/docs/repeat-rules/, /docs/quick-add/]
recipe:
  kind: quick-add
  line: "Water the fern every 3 days after completion #plants"
  shows: A task in Plants that comes back three days after you tick it, not three days after it was due.
startFrom: { kind: howto, slug: make-a-task-repeat }
shot:
  name: plants
  caption: A Plants project where each plant has its own rule and its next watering day.
lastReviewed: 2026-12-02
---
## Set it up

1. Make a project called Plants, then add one task per plant with its rule, as in the line above. [Rules you can write](/docs/repeat-rules/#rules-you-can-write)
2. Use `after completion` for plants: the next date counts from the day you water, so a late watering does not leave the next one too close. [Rules you can write](/docs/repeat-rules/#rules-you-can-write)
3. Tick a plant when you water it; it moves to its next date by itself. [Complete, skip or split off one occurrence](/docs/repeat-rules/#complete-skip-or-split-off-one-occurrence)

## Good to know

- Away for a week? Skip moves a plant to its next date without counting a watering. [Complete, skip or split off one occurrence](/docs/repeat-rules/#complete-skip-or-split-off-one-occurrence)
