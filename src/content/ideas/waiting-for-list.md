---
title: Everything you're waiting on, in one list
trigger: "I sent the contract on Tuesday, asked finance about the laptop, and now I can't remember who still owes me what."
query: waiting for list
seoTitle: A waiting-for list for what others owe you
description: Tag what you are waiting for with @waiting, give it a day to chase it up, and keep one saved view that lists every one, from any project.
topic: Work
sources: [/docs/labels-and-filters/, /docs/tasks-and-projects/, /docs/filters/, /docs/saved-views/]
recipe:
  kind: filter
  line: "@waiting"
  shows: Every open task with the waiting label, in every project, grouped by project.
startFrom: { kind: howto, slug: save-a-filter-as-a-view }
shot:
  name: waiting
  caption: A Waiting for view with five tasks from Work and Home, each with the day to chase it up.
lastReviewed: 2026-12-02
---
## Set it up

1. When you hand something over, add a task that names who and what, such as "Priya: signed contract", with the label @waiting. [Add a label to a task](/docs/labels-and-filters/#add-a-label-to-a-task)
2. Give it a date: the day you will chase it up, not the day it is due. [Dates and times](/docs/tasks-and-projects/#dates-and-times)
3. Open a new view, type the query above and save it as Waiting for; it is pinned to the sidebar with a live count. [Save your own views](/docs/saved-views/#save-your-own-views)

## Good to know

- Waiting for another of your own tasks rather than a person? Use Blocked by instead, and the query `blocked` lists those. [Waiting for (save it as a view)](/docs/filters/#13-waiting-for-save-it-as-a-view)
