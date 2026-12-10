---
title: "OpenTodo 1.18: goals, agent accounts and calmer settings"
summary: "Goals with progress from your habits and projects, agent accounts that let an AI assistant take assigned tasks, a Settings home and a clearer AI section, notes on detailed rows, completed tasks that stay in place, Czech, and Native screens on iPhone."
publishedAt: 2026-12-10
author: raffaele
category: releases
release: 1.18.0
tags: [task-management, time-management]
---
<!-- no-claim -->
OpenTodo 1.18.0 is out today, 10 December 2026, three days after 1.17.2. It brings goals, gives AI assistants an account of their own, and makes Settings quieter. Here is what changed.

## Goals

Goals have their own space in the sidebar, next to Tasks, Notes and Habits. A goal has a start and an end date, and its progress comes from what you link to it: the habits you keep, the tasks you finish in a project or under a label, sub-goals, and numbers you enter yourself. Each goal shows whether it is on pace, and **Pin tracker to Today** puts a small tracker on Today. Goals are off by default: turn them on in **Settings → Features → Goals**. See [Goals](/docs/goals/) and [How progress is calculated](/docs/goals/#how-progress-is-calculated).

## Agent accounts

An AI assistant can now have an account of its own, for example *Chore manager*. You create it in **Settings → AI → Agent accounts** in three steps: name it, choose the projects it works in, and copy its first token, which you can revoke at any time. Tasks in those projects can then be assigned to it; its comments and edits appear under its own name. It can only read and write tasks and comments in the projects it belongs to, and it cannot change settings or membership. See [Agent accounts](/docs/mcp/#agent-accounts).

An agent account can also hand its assigned tasks to a remote agent that speaks the A2A 1.0 protocol. The remote agent reports back as comments, and nothing completes a task on its own. Tasks in encrypted projects are never sent. It is off until the server owner turns it on. See [Delegate tasks to an A2A agent](/docs/a2a/).

## Calmer settings

Settings has five groups: You, App, Connections, Data and Server. On a wide screen it opens on a home page with **Needs attention** at the top, for things such as outgoing email that isn't set up or two-factor authentication that is off, and one card per group. **AI** and **Integrations** sit under Connections. **Settings → AI** opens on the three ways to use AI, each with its state in a word: the **Assistant** inside OpenTodo, **AI apps** such as Claude or ChatGPT that use your tasks, and **Agent accounts**. Wherever you give an AI access, one line says what it may do (nothing, read your tasks, or read and change them) and offers the switch that decides it. API tokens are back under Integrations. The optional features, from Habits to Billing, have their own **Features** page. Older links still open the right page. See [Settings](/docs/settings/) and [AI settings](/docs/settings-ai/).

## Notes on detailed rows

Detailed rows now show the first two lines of a task's notes under its title, as a board card does, so short notes can be read without opening the task. Turn it off per list with **Notes** under **Show on rows**. See [Choose what rows show](/docs/row-layouts/#choose-what-rows-show).

## Completed tasks can stay where they were

With **Show completed tasks** on, a project's menu offers **Keep completed tasks in place**. Completed tasks then stay under their parent, in their section and in their order, struck through, instead of moving to the Completed group. See [Keep them in place](/docs/completed-in-projects/#keep-them-in-place).

## Also new

- **The app speaks Czech**, a community translation reviewed by a native speaker. See [The app in your language](/docs/language/).
- **Quick add in Latvian**: dates, times, repeats, reminders and deadlines. See [Languages](/docs/quick-add/#languages).
- **Create the task a task waits for** from its **Blocked by** picker: type a title that matches no open task and choose **Create**. See [Wait for another task](/docs/notes-and-subtasks/#wait-for-another-task).
- **Request forms take files and confirm the requester's email**, and the requester can follow the request from its page. Service desks are still a preview the server owner turns on through the API. See [Service desks](/developers/docs/api/#service-desks).

## On your phone

**Native screens (beta)** come to iPhone: with **Settings → Appearance → Theme → Native screens** on, the app draws the tab bar and the add button itself, slides tasks and pages in, and goes back with a swipe from the left edge. It needs iOS 17 or later. See [Native screens on iPhone](/docs/ios-app/#native-screens-beta).

On Android, Native screens now draw the Inbox, Upcoming, projects and labels as well as Today. They have **Process** at the top of the Inbox, an arrow that folds subtasks, a project's colour dot, **Display options** in the **•••** menu, and a quick add that tints each word it understood. Back on the first screen opens the sidebar, and list widgets have a **⋯** menu and a theme of their own. See [Native screens on Android](/docs/android-app/#native-screens-beta), [Back](/docs/android-app/#back) and [Widgets](/docs/android-app/#widgets).

## Fixes worth naming

- **The Today count matches the Today list.** A graduated habit or a task in an archived project no longer counts in the sidebar, the tab bar or the app icon badge. See [Plan your day with Today](/docs/today-and-upcoming/#plan-your-day-with-today).
- **A short calendar block keeps its length on a phone or tablet**, instead of stretching in the day and week grid.
- **A backup to a local folder works on Windows.** See [Folder on the server](/docs/backups/#folder-on-the-server).

The rest is in the [release notes](/changelog/#v1-18-0).

## Upgrading

Back up first, then replace the image or the binary and restart. Three migrations run at start and only add tables: for request forms waiting for an email confirmation, for agent accounts and for A2A delegations. No new variable or setting is needed. See [Updating](/docs/self-hosting/docker/#updating).

Native screens on iPhone and the new native lists on Android need the new apps; everything else comes with the server. The full list of changes is in the [release notes](/changelog/#v1-18-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.18.0).
