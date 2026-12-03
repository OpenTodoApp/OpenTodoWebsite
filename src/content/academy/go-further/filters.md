---
title: Lists that answer a question
need: "I want to see only what I can do from home this week."
query: custom task filters
seoTitle: Custom task filters that answer a question
description: Turn a question into a filter query with &, | and !, read it back as conditions, save it as a view and put several views on one dashboard.
minutes: 8
sources: [/docs/filters/, /docs/labels-and-filters/, /docs/saved-views/, /docs/built-in-views/, /docs/views/]
reuses: { guide: [eisenhower-matrix], idea: [waiting-for-list, low-energy-evenings], howto: [save-a-filter-as-a-view] }
clips:
  - name: build-a-filter
    caption: "g then f opens a new view; @home lists six tasks, & (due = this week | no date) leaves five, & !@waiting leaves four, and s saves them as From home this week."
shots:
  - name: builder
    caption: The builder reads the query back as conditions, All of these with a group Any of these inside it and one Not.
  - name: dashboard
    caption: A dashboard called Morning puts three saved views side by side, each with its count and its first tasks.
playground: filter
lastReviewed: 2026-12-02
---
<!-- no-claim -->
Your lists are sorted by project, but your questions rarely are. "What can I do from home this week?" cuts across Home and Work, and leaves out what is stuck with someone else. In this lesson you write that question as one line, check that it says what you meant, and keep the answer in the sidebar.

## What you need

<!-- no-claim -->
- A few tasks you can do at home, in any project, some with a date this week.
- Lesson 6 of Get started, [Find anything again](/learn/get-started/find-anything/), if you have never saved a view.

## Steps

1. Say the question in words, then find a term for each part. "From home" is a label: add `@home` to those tasks, in quick add or with the label picker. "This week" is `due = this week`. [Add a label to a task](/docs/labels-and-filters/#add-a-label-to-a-task)
2. Press <kbd>g</kbd> then <kbd>f</kbd> and type the first term, `@home`. The results appear as you type, grouped by project, and the panel's header counts them. [The New view page](/docs/filters/#the-new-view-page)
3. Add the date with `&` (and). Tasks without a date count too, so give the choice brackets and `|` (or): `@home & (due = this week | no date)`. Without the brackets, `&` binds first and the query asks something else. [Precedence and connectives](/docs/filters/#precedence-and-connectives)
4. Leave out what you can't move yourself with `!` (not): `@home & (due = this week | no date) & !@waiting`. In the clip that takes the list from six tasks to four. [Grammar](/docs/filters/#grammar)
5. Read it back in the builder above the query: **All of these**, a group **Any of these**, and **Not Label is waiting**. Click a condition to change it, or add one with **+ Condition** without typing; the query text follows. [Build a filter without typing](/docs/filters/#build-a-filter-without-typing)
6. Press <kbd>Enter</kbd> to jump to the results, then <kbd>s</kbd>, and name the view. The how-to [Save a filter as a view](/learn/library/how-tos/save-a-filter-as-a-view/) covers grouping it and changing it later. [Save your own views](/docs/saved-views/#save-your-own-views)

## A dashboard for the morning

One view answers one question. A dashboard puts up to six saved views side by side, each with its count and first ten tasks: open the views list (<kbd>g</kbd> then <kbd>v</kbd>), choose **New board**, then **Empty board**, and add views as panels. **New board** also offers the Eisenhower matrix, four filters by priority and date; the guide [The Eisenhower matrix with filters](/learn/library/methods/eisenhower-matrix/) explains the four boxes. [Build a dashboard](/docs/saved-views/#build-a-dashboard)

## Good to know

- The query language has no term for estimates. The **Filter** action in a list's header narrows a list to **Quick wins** (15 minutes or less), **Under 30 min** or **Over 1 h** on that device; or mark small tasks Low energy and add `energy: low`, as in the idea [A list for low-energy evenings](/learn/ideas/low-energy-evenings/). [Quick filters](/docs/built-in-views/#quick-filters)
- `this week` moves with you: a saved view of `due = this week` shows next week's tasks once next week comes. [Periods](/docs/filters/#periods)
- A mistyped query shows a message that says where, and the previous results stay on screen until it parses again. [Errors](/docs/filters/#errors)
- Names are looked up each time the view runs, so renaming a label keeps your views working, and `@home*` also matches a label such as home-office. Who owes you what is a view of its own: [Everything you're waiting on](/learn/ideas/waiting-for-list/). [Names, quoting and case](/docs/filters/#names-quoting-and-case)

## Next level

A saved view can show its tasks as a list or a board, grouped and ordered your way, with only the properties you need on each row. The next lesson, [A view that fits the work](/learn/go-further/views/), shapes one. [Conditions and display options](/docs/saved-views/#conditions-and-display-options)
