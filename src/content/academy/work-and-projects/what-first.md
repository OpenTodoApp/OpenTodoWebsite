---
title: What first
need: "Everything is urgent."
query: prioritise tasks
seoTitle: Prioritise tasks when everything feels urgent
description: Give the one task that matters priority 1, order the project by urgency, read why each task sits where it does, and save a Do now view.
minutes: 7
sources: [/docs/priorities/, /docs/urgency-order/, /docs/filters/, /docs/tasks-and-projects/, /docs/saved-views/]
reuses: { guide: [eisenhower-matrix, eat-the-frog], howto: [save-a-filter-as-a-view], idea: [waiting-for-list] }
clips:
  - name: urgency-order
    caption: The quarterly report gets priority 1, the Work project is ordered by urgency, and Why here? shows how its score of 13.93 adds up.
shots:
  - name: scores
    caption: Ordered by urgency, each task shows its score at the end of the row; Why here? breaks the top one down.
  - name: do-now
    caption: A saved view for the Do now box of the Eisenhower matrix, ordered by urgency.
playground: filter
lastReviewed: 2026-12-02
---
<!-- no-claim -->
Seven tasks, and each one looks like it should have been done yesterday. When everything is urgent, nothing is: you end up doing the loudest thing, not the one that matters. In this lesson you mark what matters, let OpenTodo put the list in the order that needs you first, and keep a short list of what to do now.

## What you need

<!-- no-claim -->
- A project with the tasks of your job, some with dates. Lessons 1 and 2 of this path set one up.
- Two minutes of honesty about which task really matters this week.

## Steps

1. Pick the one task that would hurt most if it slipped, and give it priority 1: point at the row, choose the flag and pick **P1**. With the task selected, the keys <kbd>1</kbd> to <kbd>4</kbd> do the same, and `p1` works in quick add. [Quick changes from the list](/docs/tasks-and-projects/#quick-changes-from-the-list)
2. Keep priority 1 rare. Two or three other tasks can have P2; the rest can stay at **None**, the fourth level every task starts at. [No priority](/docs/priorities/#no-priority)
3. Open **Display options** in the project's header and set **Order by** to **Urgency**. Each open task gets a score from its date, deadline and priority, the tasks waiting for it and its age, and the most urgent comes first. Nothing changes on the tasks themselves. [Order by urgency](/docs/urgency-order/)
4. Not sure why a task is on top? Choose **Why here?** in its menu, or tab to its score and press <kbd>Enter</kbd>. In the clip the report reads *Due in 2 d +7.89, Priority 1 +6.00, Age 7 d +0.04*: a score of 13.93, ahead of a reply that is due today. [Order by urgency](/docs/urgency-order/)
5. Keep the short list one click away. Type `(p1 | p2) & due <= 3 days & open` as a filter, save it as *Do now*, and order it by urgency too; the how-to [Save a filter as a view](/learn/library/how-tos/save-a-filter-as-a-view/) has the steps. [Save your own views](/docs/saved-views/#save-your-own-views)

## Two methods that fit

<!-- no-claim -->
The [Eisenhower matrix](/learn/library/methods/eisenhower-matrix/) turns this into four saved views: do now, schedule, delegate and drop. [Eat the frog](/learn/library/methods/eat-the-frog/) keeps priority 1 for a single task, the one you would rather avoid, and does it first thing.

## Good to know

- Give the levels your own words in **Settings → General → Priorities**, such as Must, Should, Could and Won't. The names are yours alone, and `p1` to `p4` keep working in quick add and filters. [Rename a level](/docs/priorities/#rename-a-level)
- A task others wait on rises by 8; a task that is blocked, starts later or is parked in Someday sinks. [Order by urgency](/docs/urgency-order/)
- The weights are fixed. To rank by a score of your own, such as RICE, keep it in a Number field and order by that field instead. [Order by urgency](/docs/urgency-order/)
- What other people owe you is not your priority: a waiting label and its own view keep it out of the way, as in the idea [Everything you're waiting on](/learn/ideas/waiting-for-list/). [Filter queries](/docs/filters/#12-waiting-on-others-without-the-parked-ones)

## Next level

Knowing what comes first is half of it; the other half is a time to do it. The next lesson, [Give the work a place in the day](/learn/work-and-projects/time-for-the-work/), puts the report on the calendar.
