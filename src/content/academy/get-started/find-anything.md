---
title: Find anything again
need: "I know I wrote it down somewhere."
query: find a task
seoTitle: Find a task you wrote down, and keep it found
description: Search every task by a word from its title or notes, save a search you repeat as a view in the sidebar, and get back what you finished or deleted.
minutes: 6
sources: [/docs/search/, /docs/saved-views/, /docs/filters/, /docs/built-in-views/, /docs/trash-and-history/]
reuses: { howto: [save-a-filter-as-a-view, find-a-missing-task, restore-from-the-trash] }
clips:
  - name: search-and-save
    caption: Ctrl+K and one word from a task's notes find it; the same box turns a filter query into a view pinned in the sidebar.
shots:
  - name: search
    caption: The search box finds Book the boiler service by a word in its notes, and highlights where it matched.
  - name: trash
    caption: A deleted task waits in the Trash, with the days it has left and a Restore button.
playground: filter
lastReviewed: 2026-12-02
---
<!-- no-claim -->
You wrote it down weeks ago: the engineer's number, the train to Leeds, the thing Alex asked for. Now you need it, and you remember one word, not the project. In this lesson you find it in a few keystrokes, keep the searches you repeat one click away, and get back what was finished or deleted.

## What you need

<!-- no-claim -->
- A few tasks of your own. Lessons 1 and 2 add them.
- One word you remember from one of them.

## Steps

1. Press <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> on a Mac) anywhere in the app, or select the magnifying glass at the top of the sidebar. The search box opens over the page you are in. [Open the box](/docs/search/#open-the-box)
2. Type the word you remember. It does not have to be in the title: `engineer` finds *Book the boiler service*, because the word is in its notes. Case and accents do not matter, and the start of a word is enough. [What it finds](/docs/search/#what-it-finds)
3. Move with <kbd>↑</kbd> and <kbd>↓</kbd> and press <kbd>Enter</kbd>. The task opens, with its project named above it, ready to change. [What it finds](/docs/search/#what-it-finds)
4. Looking for the same kind of task every week? Type a filter query into the same box, such as `@call & due <= 7 days`, and choose **Open as a new view**. [Filter queries inline](/docs/search/#filter-queries-inline)
5. Choose **Save as view** and give it a name, such as *Calls this week*. The how-to [Save a filter as a view](/learn/library/how-tos/save-a-filter-as-a-view/) shows how to group, sort and change it later. The view is pinned to Favourites in the sidebar, with a live count, on all your devices. [Save your own views](/docs/saved-views/#save-your-own-views)

## Finished, or deleted

A task you ticked off leaves its list, but it is not gone. **Completed** in the sidebar (<kbd>g</kbd> then <kbd>c</kbd>) lists what you finished, newest first, and has its own search box. Search finds completed tasks too, marked as done. [Built-in views](/docs/built-in-views/#what-each-view-shows)

A deleted task never shows up in search. It waits in the **Trash** for 30 days, and comes back to its project with one click: [Restore something you deleted](/learn/library/how-tos/restore-from-the-trash/) has the steps. If it is in neither place, [A task seems to be missing](/learn/library/how-tos/find-a-missing-task/) lists where else to look. [Restore something from the Trash](/docs/trash-and-history/#restore-something-from-the-trash)

## Good to know

- Search runs on your device, over what is already stored there. Nothing you type is sent to the server, so it works offline too. [Privacy](/docs/search/#privacy)
- Plain words are always a text search, so a half-typed filter query never shows an error. [Filter queries inline](/docs/search/#filter-queries-inline)
- Changed rather than deleted? The History tab of a task shows every change, newest first, and can put an earlier value back. [See what changed on a task](/docs/trash-and-history/#see-what-changed-on-a-task)
- In a filter, `search: invoice` matches a phrase in titles and notes; `search: invoice & completed` looks only among finished tasks. [Open, completed and deleted tasks](/docs/filters/#open-completed-and-deleted-tasks)

## Next level

This is the end of Get started. From here, write the views you will open every morning: the filter queries reference has worked examples, from "Waiting for" to "What I finished last week", and up to six saved views can sit side by side on one dashboard. [Filter queries](/docs/filters/#examples) and [Build a dashboard](/docs/saved-views/#build-a-dashboard)
