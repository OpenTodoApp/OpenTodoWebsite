---
title: "OpenTodo 1.27: issues from nine more services"
summary: "Issue import now reads Jira, Linear, Trello, Gitea and Forgejo, Redmine, OpenProject, Nextcloud Deck, Azure DevOps and ClickUp. Labels can have an icon, tasks copy as text, and late tasks drag into Today."
publishedAt: 2026-12-23
author: raffaele
category: releases
release: 1.27.0
tags: [task-management, teamwork]
---
<!-- no-claim -->
OpenTodo 1.27.0 is out, released on 23 December 2026. It brings in the work assigned to you from the tools your team already uses, and it closes the bugs and small wishes of our last triage round.

## Issues from nine more services

<!-- no-claim -->
![Settings, Integrations, Issues with the Connect issues panel open and Jira chosen as the service: the site address, the token, the project the tasks go to and which issues to import.](./issue-import.webp)

Until now, issue import read GitHub and GitLab. It now also reads Jira (Cloud and Data Center), Linear, Trello, Gitea and Forgejo (Codeberg too), Redmine, OpenProject, Nextcloud Deck, Azure DevOps and ClickUp. Connect one under **Settings → Integrations → Issues** with a read-only token, and what is assigned to you becomes tasks in the project you pick. They complete when the issue closes there. Nothing is ever written back. See [Issue import](/docs/issue-import/#connect-an-account).

## Labels with an icon

<!-- no-claim -->
![Anytime with six tasks; their label chips start with an icon: a cart for errand, a phone for call, an hourglass for waiting and a car for car. The same icons stand beside the labels in the sidebar.](./label-icons.webp)

A label's **Appearance…** now offers icons after the colours. The icon takes the place of the dot in the sidebar and on the label's page, and shows before the name on every chip, so a list of errands and calls reads at a glance. Labels without an icon look as before. See [Manage labels](/docs/manage-labels/#rename-recolour-and-reorder).

## Also new

- **Copy tasks as text.** A task's right-click menu, also for several selected tasks, has **Copy as text**: the titles as a list with their open subtasks indented, ready for an email or a chat. See [Notes and subtasks](/docs/notes-and-subtasks/).
- **A subtotal per section** in the Columns layout, under each Number column, with the Total still at the bottom. Custom fields came in [OpenTodo 0.6.0](/blog/opentodo-0-6-0/); a project's sections now add up on their own. See [Custom fields](/docs/custom-fields/#see-values-on-rows-cards-and-columns).
- **Shorter task menus.** Picking Someday again brings a parked task back, and a task's menu leaves out what you don't use.
- **For assistants:** `update_tasks` can set or clear a task's parent, and `list_sections` lists a project's sections. See [MCP](/docs/mcp/).

## Fixed

- **Late tasks drag into today.** In Today, dropping a task from Earlier on the Today heading, or under Morning or Afternoon, now plans it for today. See [Today and Upcoming](/docs/today-and-upcoming/#plan-your-day-with-today).
- **Back on a task returns to where you opened it** in the iPhone and Android apps, also from a widget.
- **A habit you missed is no longer counted as late** in the briefing, the widgets and the assistants.
- **The phone's add sheet in Today and Upcoming shows the day** the task goes on.
- **The Russian translation has been reviewed**, with 221 fixes. See [The app in your language](/docs/language/#the-app-in-your-language).

## Upgrading

Back up first, then replace the image or the binary and restart. There is no database migration, but upgrade the server before your devices: a label's icon is a new [synced](/docs/offline-and-sync/) field an older server refuses. The full list is in the [release notes](/changelog/#v1-27-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.27.0).
