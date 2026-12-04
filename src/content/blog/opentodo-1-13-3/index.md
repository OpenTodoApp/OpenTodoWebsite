---
title: "OpenTodo 1.13.3: a new look and a fuller Loop"
summary: "Every page has the same, tighter frame, quick filters open in a small panel, habits are cards on Today, and Close the day has Undo. The calendar's Quarter shows its tasks, Statistics shows the tasks behind every number, Locations has a map, and phones get an Inbox widget."
publishedAt: 2026-12-02
author: raffaele
category: releases
release: 1.13.3
tags: [task-management, time-management]
---
<!-- no-claim -->
OpenTodo 1.13.3 is out today, 2 December 2026. It is the first 1.13 release: 1.13.0, 1.13.1 and 1.13.2 were tagged but never published. Most of it is about how the app looks and reads, and about the Loop saying why it shows what it shows. Here is what changed.

## A new look across the pages

Every page now has the same frame: the header and the content sit closer to the edges, and lists no longer start lower than other pages. The button that folds the sidebar moved out of every page header onto the sidebar's edge, a small round button that shows while you point at the sidebar; <kbd>[</kbd> works as before. See [Fold the sidebar to icons](/docs/sidebar-counts-and-order/#fold-the-sidebar-to-icons).

Task rows line up with their group headers: the completion circle stands at the list's edge, under the group's arrow, and subtasks step in by one circle. A group's count is a small pill beside its name, so a date and a number no longer read as one. Pickers and menus open next to their buttons, with a shadow that also shows in dark mode. See [Rows and chips](/developers/docs/interface-guide/#rows-and-chips).

## Quick filters, and Custom…

A list's **Filter** button opens a small panel beside it with the quick filters, one per line, such as Quick wins and Under 30 min. **Custom…** takes a query right in the panel instead of a dialog, now also in the Inbox and Today. **Edit quick filters…** chooses which ones show and in what order, on all your devices. See [Quick filters](/docs/built-in-views/#quick-filters).

## Habits as cards on Today

Each habit due today has a card at the top of Today with its ring and title; on a wide screen it also says how it is going, such as "5 of last 7". A habit kept today fills its ring and takes its colour. See [Habits in Today](/docs/habits/#habits-in-today).

## Close the day, with Undo

Close the day now looks like the weekly review: numbered steps, one card per step, Back and Next at its foot. **Undo** at the top of the card, or <kbd>Ctrl</kbd>+<kbd>Z</kbd>, takes back a choice on the screen, newest first. The Undo on Done for today returns you to the steps with your choices kept, and a task under What got done can be unticked if it was not done after all. See [Close the day](/docs/method/rhythms/#close-the-day).

## The calendar: Quarter and Plan

Quarter fills the page, its three months shaped like the Month. Each day shows its first three planned things as small bars in their colour, dashed for a repeating task's occurrence, with their titles on a wide screen, then +N. See [See the quarter](/docs/quarter-calendar/#see-the-quarter).

The bar under each day in Plan explains itself. Each part looks like the rows it counts: solid for tasks, hatched for meetings, lighter for repeating tasks. A tick marks the day's length and turns red on an over-full day, and hovering the bar shows a legend. See [Read the Plan's bar](/docs/quarter-calendar/#read-the-plans-bar).

## The Loop and Next say why

The Loop home's Place move says why each project is listed: what it holds, when something in it was last done, and how many tasks are from earlier. See [Projects without a next action](/docs/method/place/#projects-without-a-next-action).

Some projects never have a next step, such as a family list or a reference project. Uncheck **Needs a next action** in the project's menu and it is no longer flagged as without a next action or stalled, in the app, the weekly review and the weekly email. See [Projects that never have a next step](/docs/method/place/#projects-that-never-have-a-next-step).

Next shows a line saying what it holds, and lists the projects without a next action after the list, each with a field to add one. See [The Next view](/docs/method/do/#the-next-view).

## Statistics: the tasks behind the numbers

Select a tile, a day, a bar or an hour in Statistics and it lists the tasks behind it. See [The tasks behind a number](/docs/statistics/#the-tasks-behind-a-number).

Statistics also lists your own time entries for the period under the tiles, with the task, start and end, duration and note, and offers **Today** as a period. Select an entry to open its task's Time tab and correct it. The tracked total in Today's header opens Statistics on Today. See [Entries in Statistics](/docs/time-tracking/#entries-in-statistics).

## Locations with a map

On a computer with maps on, the Locations page has a map beside the list. Select a location to see it on the map, or click a pin to find it in the list; click the map to add a location at its nearest address. Maps can be turned off for all your devices. See [Saved locations](/docs/locations-and-places/#saved-locations) and [Maps and privacy](/docs/locations-and-places/#maps-and-privacy).

## An Inbox widget on Android and iPhone

A new home-screen widget lists the tasks in your Inbox, in the Inbox's order, with a circle to complete each. It needs the new phone apps. See [Widgets on Android](/docs/android-app/#widgets) and [Widgets on iPhone](/docs/ios-app/#widgets).

## Fixes worth naming

- **Emptying a large Trash takes seconds.** After an import of thousands of tasks, emptying the Trash could keep the server busy for hours. See [Delete for good](/docs/trash-and-history/#delete-for-good) and the [release notes](/changelog/#v1-13-3).
- **Two calendar apps no longer keep a task bouncing between them.** A task written back unchanged by one calendar app no longer shows up as a change in the other. See [Calendar apps](/docs/caldav/) and the [release notes](/changelog/#v1-13-3).
- **A weak connection no longer hides your tasks.** When the server does not answer, the app opens the tasks already on the device after two seconds and syncs once the server answers. See [Working offline](/docs/offline-and-sync/#working-offline) and the [release notes](/changelog/#v1-13-3).

## Upgrading

Back up first, then replace the image or the binary and restart. One migration runs at start and only adds two indexes. No new variable or setting is needed. See [Updating](/docs/self-hosting/docker/#updating).

A project's **Needs a next action** and the order of a list's quick filters are new synced values, so update every device that shares an account. The Inbox widget and the fixes to the phone apps need the new apps; everything else comes with the server. See [Several devices](/docs/offline-and-sync/#several-devices).

The full list of changes is in the [release notes](/changelog/#v1-13-3) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.13.3).
