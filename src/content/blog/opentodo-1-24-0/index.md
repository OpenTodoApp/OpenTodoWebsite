---
title: "OpenTodo 1.24: widgets, native screens and request forms with your look"
summary: "The iPhone's Today widget becomes a ring, with a dial on the Lock Screen and the Apple Watch; the phone apps draw their screens natively by default; request forms carry your logo and colour; and a picture of your own can sit behind the app."
publishedAt: 2026-12-18
author: raffaele
category: releases
release: 1.24.0
tags: [task-management, teamwork]
---
<!-- no-claim -->
OpenTodo 1.24.0 is out, released on 18 December 2026. It is the first release to collect everything since 1.21 on the website: the calmer phone app of 1.23, and now widgets, native screens by default and a service desk that looks like your own.

## Your day as a ring

<!-- no-claim -->
On the iPhone, the Today widget comes in small, medium and large. It shows your day as a ring that closes as you complete tasks, your next task with the minutes to it, and a **Done** button. On the Lock Screen and on the Apple Watch, a dial shows the same day at a glance. See [Widgets](/docs/ios-app/#widgets) and [Apple Watch](/docs/ios-app/#apple-watch).

## Native screens by default

<!-- no-claim -->
The Android and iOS apps now draw the tab bar, Today, the lists, quick add and the tablet sidebar themselves, so they scroll and respond like the rest of your phone. If you prefer the web screens, the switch stays in Settings → Appearance. See [Native screens on Android](/docs/android-app/#native-screens) and [on iPhone](/docs/ios-app/#native-screens).

## Request forms with your look

<!-- no-claim -->
![A request form as a client sees it: the logo and the name Studio Verdi, the form Printer support, an introduction, the fields Subject and Details, the requester's name and email, and a Send button in the studio's orange.](./request-form-look.webp)

A service desk turns a shared project into a place where clients, tenants or the rest of the office open requests through a form, without an account. Its form can now carry your logo, the name beside it, a short introduction and your colour, and it leaves out the logo and name when you embed it in your own site. The new [Service desk](/docs/service-desk/) guide walks through it, from turning desks on to replying to requesters.

## A picture of your own

<!-- no-claim -->
![Today with a picture of an evening sky behind its title, and below it the day's tasks: Call the printer technician at 10:00, Pick up the dry cleaning at 18:30, Send the quote to Rossi & Co., Water the balcony plants and Book the dentist.](./background-header.webp)

Settings → Appearance → **Background picture** puts a picture behind Today and Upcoming's title (Header) or, blurred under a veil, behind the whole app (Veil). It stays on the device where you chose it. Thanks to @Aahlad78 for the first version. See [Background picture](/docs/themes/#background-picture).

## Also new

- **A reminder by touch in quick add.** A bell beside the date offers At due time, 15 minutes, 1 hour or 1 day before, or Tomorrow 09:00 in one tap. See [Repeat and remind](/docs/quick-add/#repeat-and-remind).
- **Archive a section**, and move a section with its tasks to another project. See [Sections and boards](/docs/sections-and-boards/).
- **Include sub-projects** in a project's list, at any depth. See [Group and order](/docs/group-and-order/).
- **Snooze until a time you pick**, and reminders without sound. See [Notifications](/docs/notifications/).
- **Completed tasks close their reminders on the iPhone**, even when someone else completed them. See [Reminders](/docs/ios-app/#reminders).
- **Settings has fewer sections**, in clearer groups, and the app downloads less before its first screen.

## Upgrading

Back up first, then replace the image or the binary and restart. There is no database migration, but upgrade the server before your devices: archived sections, Include sub-projects and a form's look are new [synced](/docs/offline-and-sync/) fields an older server refuses. The full list is in the [release notes](/changelog/#v1-24-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.24.0).
