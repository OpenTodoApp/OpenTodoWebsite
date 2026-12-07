---
title: "OpenTodo 1.17.2: all workspaces in one day"
summary: "Today, Upcoming and the Calendar across every workspace, sections in the Inbox, fields for every project, notifications chosen per device, and a Project widget on Android."
publishedAt: 2026-12-07
author: raffaele
category: releases
release: 1.17.2
tags: [task-management, time-management]
---
<!-- no-claim -->
OpenTodo 1.17.2 is out today, 7 December 2026. It is the first 1.17 release: 1.17.0 and 1.17.1 were tagged but never published. Most of it is about seeing more in one place and being reminded in the right place. Here is what changed.

## All workspaces

With two or more workspaces, pick **All workspaces** in the switcher to see Today, Upcoming and the Calendar of every workspace at once, each task with its workspace's picture. A workspace you would rather leave out can be turned off with **Show in All workspaces** in Settings → Workspaces. See [All workspaces](/docs/all-workspaces/).

## Sections in the Inbox

The Inbox has **+ Add section** under its list, so incoming tasks can be grouped, *Work* and *Home* for example, and processed one part at a time. Inbox sections work like a project's: rename, colour, reorder, fold and drag tasks in. They are yours alone. See [Ideas for sections](/docs/sections-and-boards/#ideas-for-sections).

## Fields for every project

A custom field can now apply to every project of yours, in every workspace: choose **Fields…** under Projects in Settings → Data. It comes first in each project, works offline and in filters, and only you see it. See [Fields of a workspace or of every project](/docs/custom-fields/#fields-of-a-workspace-or-of-every-project).

## Share a project with its sub-projects

In **Share**, a project with sub-projects offers **Include sub-projects**, on by default: the person or group gets the same role on every sub-project you may share. **Remove** offers **Also remove from sub-projects**. Nobody's role is lowered, and a sub-project another member keeps private is never touched. See [Sub-projects](/docs/sharing/#sub-projects).

## Assign a task as you add it

In a shared project, `&` and a member's name in quick add assigns the task to them: `Take out the bins tomorrow &vanessa`. Typing `&` lists the project's members, a chip shows who it will be, and a name that fits nobody stays in the title. See [Tokens](/docs/quick-add/#tokens-any-language).

## Notifications, chosen per device

Settings → Notifications lists a switch per kind for this device: Reminders, Assigned to me, Mentions, Ready to start, Completed or reopened, Task page replies and Routine notices. Mentions, tasks ready to start, task page replies and routine notices can now reach a device by push. Reminders stay on and the others off until you change them. See [Turn them on](/docs/assignment-notifications/#turn-them-on).

## Habits reminded several times a day

**Remind me** in the habit form has **Another time**, up to six times a day, and **Done** on a habit's reminder now checks in: ten push-ups at 10:00, 15:00 and 20:00 add up to 30. See [Start a habit](/docs/habits/#start-a-habit).

## A Project widget on Android

A new home-screen widget lists one project's open tasks, with circles to complete them. Pick the project when you add it, and tap its name at the top of the widget to switch to another without opening the app; each Project widget keeps its own project. It needs the new Android app. See [Widgets](/docs/android-app/#widgets).

## Colours for synced calendars

In a calendar sync connection's **Calendars**, pick a colour for each calendar shown in Day and Week; your choice stays when it syncs again. A calendar the service sends without a colour, such as Google's, gets a colour of its own instead of grey. See [Calendar colours](/docs/calendar-sync/#calendar-colours).

## Quick add in Russian

Quick add understands Russian dates, times, repeats, reminders and deadlines. It also reads `tod`, `tdy` and `tmr` in English, so `Do laundry tmr` is due tomorrow. See [Languages](/docs/quick-add/#languages) and [Dates and times](/docs/quick-add/#dates-and-times).

## Service desks, as a preview

Service desks and request forms arrive as a preview, off by default, for server owners to try: the owner turns them on through the API. The page a form's link opens for people without an account is not in this release yet, so a shared form link does not show a form; until it follows, requests come in through the API. See [Service desks](/developers/docs/api/#service-desks) and the [release notes](/changelog/#v1-17-2).

## Fixes worth naming

- **Repeating tasks and habits remind you again after a missed day.** A reminder used to fire only on the day the task was due; now it fires again on each later day it comes around, at the same time, until you complete or skip it. See [When a reminder goes off](/docs/task-reminders/#when-a-reminder-goes-off).
- **Sign in with Authelia 4.39 and later works on the first try.** Authelia sends the email and name only from its UserInfo endpoint, and OpenTodo now reads them from there, so no claims policy is needed. See [Create a client at the provider](/docs/self-hosting/sso/#2-create-a-client-at-the-provider).
- **Readable status icons in light mode on iPhone.** The time and status icons were white on the light page; they are dark now, and on Android the light-mode bars match the page too. It needs the new apps. See [Theme colours](/docs/ios-app/#theme-colours) and [Status and navigation bars](/docs/android-app/#status-and-navigation-bars).

## Upgrading

Back up first, then replace the image or the binary and restart. Two migrations run at start and only add tables, for the colours of synced calendars and for request forms' links. No new variable or setting is needed. See [Updating](/docs/self-hosting/docker/#updating).

The phone screens come with the server. The Project widget on Android, the iPhone status icons and the microphone in Android's quick add need the new apps. See [Several devices](/docs/offline-and-sync/#several-devices).

The full list of changes is in the [release notes](/changelog/#v1-17-2) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.17.2).
