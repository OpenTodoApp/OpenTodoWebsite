---
title: "OpenTodo 1.29: capture from anywhere"
summary: "Add a task with Siri, from a button on the iPhone's Home Screen or Control Center, from Android's quick settings or with a double tap on the Apple Watch. On a computer, tasks open beside a calmer list."
publishedAt: 2026-12-25
author: raffaele
category: releases
release: 1.29.0
tags: [task-management, ownership]
---
<!-- no-claim -->
OpenTodo 1.29.0 is out, released on 25 December 2026. It is about the moment a task comes to mind: wherever you are, there is now a quicker way to get it in.

## Add a task from anywhere

On iPhone and iPad, say **"Add a task in OpenTodo"** and then the task, as you would type it: "call the dentist Friday at ten, priority two". It is saved without opening the app or unlocking the phone, also offline, and it works from the Shortcuts app and the Action Button too. See [Siri and Shortcuts](/docs/ios-app/#siri-and-shortcuts).

An **Add task** button opens quick add from the iPhone's Home Screen and Lock Screen, and from Control Center on iOS 18. A new **Today list** widget lists today's and overdue tasks with a circle to tick each one off on the widget itself. See [Widgets](/docs/ios-app/#widgets).

On Android, an **Add task** tile in the quick settings opens quick add from any app. See [Opening the app](/docs/android-app/#opening-the-app). On the Apple Watch, a double tap in the Add view starts dictation, and what you dictate is read like quick add.

## A calmer list on a computer

<!-- no-claim -->
![The project Home on a computer with six tasks. The task Paint the hallway is open in a side panel beside the list, its notes on the left and its project, date and priority in a column on the right.](./calm-list.webp)

From 768 px every page has the same compact header, and on a wide list each task is one line with its time at the end. A task now opens in a side panel beside the list, and until you pick one the list keeps the whole width; "As a page" is still in Settings. See [Open tasks beside the list](/docs/task-panel/#open-tasks-beside-the-list). Reminders sit as one line at the foot of the page, and Search is a field in the sidebar.

## Also new

- **`t` and `Shift+M` in a list** open the date dialog and Move to project for the selected task. See [Keyboard shortcuts](/docs/keyboard/#tasks-in-a-list).
- **Catalan, Russian and Swedish** now cover every surface, from emails to the phone apps. See [Language](/docs/language/).
- **Installing the app on an `http://` address** has its own page, on why the browser offers no install there and how to give the server an `https://` one. See [Install and offline on an http address](/docs/install-https/).

## Fixed

- **A hardware keyboard types in the iPad's quick add again** with Native screens on, and the iPad's sidebar has its icons back. See [iPad with a keyboard and trackpad](/docs/ios-app/#ipad-with-a-keyboard-and-trackpad).
- **A whole Obsidian vault mirrors deletions both ways**, and an overdue habit can fill in the days it missed.

## Upgrading

Back up first, then replace the image or the binary and restart. There is no database migration and no new setting. On a computer tasks now open beside the list; choose "As a page" in Settings → Appearance to keep the old behaviour. The full list is in the [release notes](/changelog/#v1-29-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.29.0).
