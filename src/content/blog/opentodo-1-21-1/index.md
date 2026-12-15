---
title: "OpenTodo 1.21: shared calendars and repeating tasks that grow up"
summary: "A calendar shared with everyone in a workspace, subtasks that reopen each time a task repeats, repeating reminders, a start time, a board column per person, app lock on Android, and a server that keeps its version to itself."
publishedAt: 2026-12-14
author: raffaele
category: releases
release: 1.21.1
tags: [task-management, teamwork]
---
<!-- no-claim -->
OpenTodo 1.21.1 is out, released on 14 December 2026, two days after 1.20. It is mostly about the things a household or a small team does every week: the school calendar everyone needs to see, the checklist you go through every Friday, the reminder you ignored the first time. (There is no public 1.21.0: it was tagged, a last check stopped it, and I folded it into this release.)

## A calendar for everyone in a workspace

<!-- no-claim -->
Until now every person had to subscribe to the school's calendar or the bin rota on their own, and the address, which is often the only thing protecting it, went around in messages.

Now, when you subscribe to a calendar, choose a workspace under **Share with**: everyone in it sees the events next to their tasks, and only you see its address and can change it. An API token limited to the workspace can read those calendars too, which is how OpenTodo Family shows them on the kitchen tablet. See [Share a calendar](/docs/shared-calendars/).

## Repeating tasks grow up

<!-- no-claim -->
![Weekly review, due Friday and repeating every week on Friday, with its When editor open on Repeat: the rule every friday, its next dates and the ticked box Reopen subtasks when it repeats. Beside it, four subtasks, two already ticked.](./reopen-subtasks.webp)

A repeating task can now be a checklist that comes back. Tick **Reopen subtasks when it repeats** under the rule of a task such as "Weekly review", and its ticked subtasks open again at every new occurrence. One Undo takes back both the completion and the reopening. See [Completing, skipping and editing](/docs/recurrence/#completing-skipping-and-editing).

- **Several days of the month.** `every 1st, 10th` repeats on both days, so one task does what took two, and `every 3 months on the 2nd tuesday` works too. See [Rules you can write](/docs/repeat-rules/#rules-you-can-write).
- **When it was done.** A repeating task lists under **Completed** the days its occurrences were completed, and any completed task can say it was done on another day. See [Complete, skip or split off one occurrence](/docs/repeat-rules/#complete-skip-or-split-off-one-occurrence).
- **Reminders that ring again.** A reminder can go off again every 15 or 30 minutes, or every hour, until the task is done. See [When a reminder goes off](/docs/task-reminders/#when-a-reminder-goes-off).
- **A start time.** Give a task's start a time and it stays out of Today until then, so "call the bank" shows up at 09:00, not at midnight. See [When a task starts](/docs/deadlines-and-start-dates/#when-a-task-starts).

## A board column per person

<!-- no-claim -->
![The shared Home project as a board with a column per person: Unassigned with two tasks, Sam with Pay the council tax and Renew the car insurance, and Alex with three tasks such as Take the bottles to recycling.](./board-by-person.webp)

In a shared project, **Columns › Assignee** in the project's menu turns the board into one column per member, after **Unassigned**. Drag a card to someone's column to give them the task. See [A column per person](/docs/fold-columns/#a-column-per-person).

## Also new

- **Open tasks in a dialog.** On a wide screen a task can open in a large dialog over the list or board, which stays in view behind it. See [Open tasks beside the list](/docs/task-panel/#open-tasks-beside-the-list).
- **Custom fields with a default**, so a new task in a project starts with "Quote" in its Status field. See [Custom fields](/docs/custom-fields/).
- **Copy subtasks to a project.** Select a few recipes, choose **Copy subtasks to project**, and their ingredients become one shopping list, each item once. See [Copy subtasks](/docs/copy-subtasks/).
- **Habits that ask how much.** An amount habit can ask for the day's amount at each check-in, so "Meditate, 5 minutes" can take 20 in one go. See [Amounts](/docs/habit-targets/#amounts).
- **Zoom the Day and Week grid** with Ctrl and the scroll wheel, or a pinch. See [Zoom the hours](/docs/calendar-add-and-colour/#zoom-the-hours).
- **Hide one calendar event from Today**, and bring it back with Undo. See [Hide one event](/docs/calendar-events-in-today/#hide-one-event).
- **Links to other apps** such as `obsidian://` can be attached to a task. See [Where links open](/docs/app-links/#where-links-open).
- **Several projects to the Trash at once** from the Projects page. See [Several at once](/docs/all-projects/#several-at-once).

## On Android

The Android app gets an **app lock**: it asks for your fingerprint, face or screen lock when it opens and after a minute away. See [App lock](/docs/android-app/#app-lock). It also connects to a server behind mutual TLS, opens attached images and PDFs in the phone's viewer without saving a copy, and a widget's tick works again without the server. See [Client certificates](/docs/android-app/#client-certificates-mutual-tls) and [Saving files](/docs/android-app/#saving-files).

## Quieter and safer

The server no longer tells visitors its version: the sign-in page and the health checks name it only to a request with a session or an API token. `ot vault` now writes its files so that only you can read them. claude.ai and Gemini can connect again, and the web app signs in again behind Cloudflare Access and oauth2-proxy. See [Health](/docs/self-hosting/docker/#health), [The files](/docs/vault/#the-files) and [Connecting claude.ai](/docs/mcp-oauth/#connecting-claude-claudeai).

## Upgrading

Back up first, then replace the image or the binary and restart. One migration adds an empty table for shared calendars and runs by itself; going back to 1.20 means restoring the backup. A monitor that reads the version from `/healthz` now needs an API token. App lock, client certificates and the image viewer need the new Android app. See [Updating](/docs/self-hosting/docker/#updating). The full list is in the [release notes](/changelog/#v1-21-1) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.21.1).
