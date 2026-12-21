---
title: "OpenTodo 1.25.2: the phone lists get back what they lost"
summary: "With the native screens on, the iPhone and Android lists can again reorder and move tasks by dragging, show every action on a hold, show each row's details and open the list and section menus. Also: Close the day follows Reviews, and Traditional Chinese."
publishedAt: 2026-12-21
author: raffaele
category: releases
release: 1.25.2
tags: [task-management]
---
<!-- no-claim -->
OpenTodo 1.25.2 is out, released on 21 December 2026. Since 1.24, the iPhone and Android apps draw their lists natively, and that made them faster, but it left behind a few things the web lists could do. You told us which ones you missed, and this release brings them back.

## Drag tasks where you want them

Drag a task to reorder it in Upcoming, the Inbox, a project or a label, not only in Today. A drag also carries a task to another day, another part of the day, another project group or another section. On a touch screen, a task's menu in a project or the Inbox now has **Make subtask of** and **Move out of** for the sideways move a finger can't make. See [Native screens on iPhone](/docs/ios-app/#native-screens) and [on Android](/docs/android-app/#native-screens).

## Every action on a hold

Holding a task shows Today, Tomorrow, Move up and Move down again, and **More actions…** opens the full menu: Edit, Add subtask, Deadline, Labels, Assign, Duplicate and the rest. See [Native screens on iPhone](/docs/ios-app/#native-screens).

## Rows that show what you chose

Task rows show the start, the estimate, the energy, the assignee and where a task came from, as **Show on rows** sets them, and **Detailed** rows show the first lines of the notes and every detail, as on the web. See [Choose what rows show](/docs/row-layouts/#choose-what-rows-show).

## Menus for lists and sections

**More options** in the header opens the whole menu of a project, a label, the Inbox, Today or Upcoming. Sections have their menu again, and a project offers **Add a section**. See [Native screens on Android](/docs/android-app/#native-screens).

## Also in this release

- **Close the day follows Reviews.** When Reviews is off in a workspace, Today no longer ends with a Close the day link that leads nowhere. See [Today and Upcoming](/docs/today-and-upcoming/).
- **Traditional Chinese (Taiwan)** joins the languages as a community translation. See [The app in your language](/docs/language/#the-app-in-your-language).
- **Apple Watch:** the add button shows its plus again on watchOS 26. See [Apple Watch](/docs/ios-app/#apple-watch).

## Upgrading

Back up first, then replace the image or the binary and restart. There is no database migration and no new setting. The app fixes need both the new app and a 1.25.2 server; either one alone keeps working as before. The full list is in the [release notes](/changelog/#v1-25-2) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.25.2).
