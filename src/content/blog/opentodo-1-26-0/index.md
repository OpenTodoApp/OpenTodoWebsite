---
title: "OpenTodo 1.26: Today, quick add and the side panel, your way"
summary: "Today can also list a saved view, Completed groups each day by project, a new Week ahead board sorts your week by due date, the Project widget comes to the iPhone, and OpenTodo speaks Catalan and Danish."
publishedAt: 2026-12-22
author: raffaele
category: releases
release: 1.26.0
tags: [task-management]
---
<!-- no-claim -->
OpenTodo 1.26.0 is out, released on 22 December 2026. It collects the requests you opened over the last days: small changes that let Today, quick add, Completed and the side panel work the way you already do.

## Today also shows a saved view

<!-- no-claim -->
![Today with a group Errands, the saved view, listing Buy stamps, Return the library books and Pick up the new keys; below it Earlier with the electricity bill two days late, and Today with Call the printer technician, Water the tomatoes and Send the quote to Rossi & Co.](./today-also-shows.webp)

Pick a saved view under Today's **Display options → Also show**, and its tasks get their own group in Today, dated or not. Errands, a waiting-for list, the tasks of one client: whatever you keep in a view is there when you plan the day, and the Today widget, the briefing and Close the day count it. See [Arrange Today, Upcoming and the Inbox](/docs/arrange-built-in-views/#what-each-view-offers).

Today's Display options also offer **Wait for start times**, off by default: with it on, a task due today whose start time is later today waits for it before Today lists it. An overdue task always shows. See [Deadlines and start dates](/docs/deadlines-and-start-dates/).

## What you did, project by project

<!-- no-claim -->
![Completed grouped by day, then project: today has Home with Fix the leaking tap, Studio with Answer the Bianchi email and Print the invoices, and Garden with Mow the lawn, each block edged in its project's colour; yesterday follows the same way. Chips above the list name the three projects.](./completed-by-project.webp)

Completed can group by **Day, then project**: each day splits into blocks with the project's colour on their edge, and chips above the list turn a project off and on. See [The built-in views](/docs/built-in-views/#what-each-view-shows).

## A board for the week ahead

<!-- no-claim -->
![The Week ahead board in four columns: Today with the overdue electricity bill and the day's tasks, Tomorrow with Book the dentist and Review the brochure proofs, Rest of the week with Team lunch and Prune the roses, and Later with Clean the gutters and Order seeds for spring.](./week-ahead.webp)

**New board** now offers **Week ahead**: Today (with what is overdue), Tomorrow, Rest of the week and Later. Drag a card to another column and it moves to that day, keeping its time. Each column is a filter you can edit, for example to keep one project. See [Saving views](/docs/filters/#saving-views).

## Also new

- **Project widget on iPhone.** On iOS 17 and later, the Project widget shows the open tasks of a project or a saved view; on Android its picker now lists your saved views too. See [Widgets on iPhone](/docs/ios-app/#widgets) and [on Android](/docs/android-app/#widgets).
- **Quick add can keep dates in titles.** With Settings → Capture → Quick add → **Keep dates in titles**, "22 December Fix the car" keeps its whole title and is still due on 22 December. Subtasks now read quick-add syntax too. See [Quick add syntax](/docs/quick-add/).
- **Double-click can stay in the side panel.** If tasks open in the side panel, you can switch off Double-click opens the page. See [The task panel](/docs/task-panel/).
- **Totals for Number columns**, and a **Total** tile on a habit's page. See [Custom fields](/docs/custom-fields/) and [Habits](/docs/habits/).
- **Snoozed reminders close everywhere**, as completed ones already did. See [Reminders](/docs/reminders/).
- **Local apps such as Codex connect with OAuth**, without a pasted token. See [OAuth clients](/docs/mcp-oauth/).
- **Català and Dansk** join the community translations. See [The app in your language](/docs/language/#the-app-in-your-language).

## Upgrading

Back up first, then replace the image or the binary and restart. There is no database migration, but upgrade the server before your devices: Also show, Wait for start times, the side panel's double-click and Nest subtasks are new [synced](/docs/offline-and-sync/) settings an older server refuses. The full list is in the [release notes](/changelog/#v1-26-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.26.0).
