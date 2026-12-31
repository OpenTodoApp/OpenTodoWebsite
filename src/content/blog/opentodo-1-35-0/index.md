---
title: "OpenTodo 1.35: Native screens grow on the iPhone"
summary: "Projects, the task page, search and boards are native on the iPhone. A calmer add row, a Sharing switch if you work alone, and instructions of your own for every AI app."
publishedAt: 2026-12-31
author: raffaele
category: releases
release: 1.35.0
tags: [task-management, ownership]
---
<!-- no-claim -->
OpenTodo 1.35.0 is out, the last release of 2026, a day after [1.34](/blog/opentodo-1-34-0/).

## More of the iPhone is native

With Native screens on, the iPhone app now draws **Projects**, the **task page**, **search** and **boards** itself, as it already did for your lists. The task page has Repeat and Reminder as menus you set in one tap, and the quick sheet picks any day from a month calendar. See [Native screens](/docs/ios-app/#native-screens).

On iOS 26 the tab bar is Apple's Liquid Glass. The app speaks Arabic and reads right to left, and it no longer freezes for half a minute right after it connects. See [Native screens](/docs/ios-app/#native-screens).

## A calmer add row

![The Home project with the add row at the top of the list: "Buy paint for the hall tomorrow" typed and Tomorrow understood, above Fix the bathroom tap, Book the boiler service and Hang the shelf in the hall.](./add-row.webp)

The row at the top of a list lines up with your tasks and keeps its room while you type. What it understood, such as a day, shows under it before you add the task. See [Preview chips](/docs/quick-add/#preview-chips).

## Hide sharing if you work alone

<!-- no-claim -->
![Settings, Features: Billing, Locations, Sharing with the line "Share projects, assign tasks and publish pages." and its switch on, and Desk.](./sharing-switch.webp)

Turn **Sharing** off in Settings → Features and Share, Assign, Assigned to me and publishing pages leave the app. Anything already shared keeps its controls, and nothing is deleted. See [Hide sharing](/docs/workspace-features/#hide-sharing).

## Your own instructions for AI apps

<!-- no-claim -->
![Settings, AI, AI apps: Instructions for AI apps holds "Start task titles with a verb. Use only labels that already exist. Put errands in the Home project."](./ai-instructions.webp)

Write your conventions once, and the server sends them to every AI app you connect, after its own instructions. They are guidance: what an app may do is still decided by your switches and its token. See [Your own instructions](/docs/mcp/#your-own-instructions).

## Also new

- **File many people at once:** put them in a circle, set how often to hear from them, or archive them, with one Undo. See [Several people at once](/docs/people/#several-people-at-once).
- **Keep a list out of Anytime**, such as a shopping list with a section for each store. See [Keep a list out of Anytime](/docs/lists-out-of-anytime/).
- **Habits ask "How did it go?" only when you want.** See [Habits](/docs/habits/).
- **On Android, Back no longer replays every tab,** and the Quick add widget opens as a floating sheet. See [Back](/docs/android-app/#back) and [Widgets](/docs/android-app/#widgets).

## Upgrade

<!-- no-claim -->
Back up first, then replace the image, the binary or the package and restart. No database migrations run, and nothing new is required. Upgrade the server before your phones: the new fields are kept by older apps but only used by 1.35. Existing habits stop asking how a check-in went until you tick it, and Docker Compose now passes every server variable to the container. Every change is in the [changelog](/changelog/#v1-35-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.35.0).
