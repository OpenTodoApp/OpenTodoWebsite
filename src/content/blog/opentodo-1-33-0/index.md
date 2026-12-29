---
title: "OpenTodo 1.33: People grows up"
summary: "People syncs with your phone's contacts, reminds you before a birthday and remembers what you lent. Settings show what each choice does, and backups download from the browser."
publishedAt: 2026-12-29
author: raffaele
category: releases
release: 1.33.0
tags: [task-management, ownership]
---
<!-- no-claim -->
OpenTodo 1.33.0 is out, released on 29 December 2026, a day after [1.32](/blog/opentodo-1-32-0/) brought People. Your first days with it showed what was missing, so most of this release is for People.

## People

![Marco Rossi's page: what you wait on him for and what to talk about, then under Lent the Bosch drill with the day it is due back and under Borrowed The Overstory. Beside it, every two weeks with In touch today and Pause, his birthday in nine days with its alarm clock, gift ideas, Lisbon with the time there, his circle and his partner Giulia.](./lent.webp)

**Lent and borrowed.** ⋯ → **Lent or borrowed…** on someone's page keeps a book, a drill or twenty euros, with the day it should come back. See [Lent and borrowed](/docs/people/#lent-and-borrowed).

**Be reminded before a birthday.** Beside each date you choose a reminder: on the day, or a day, a week or two weeks before. See [Be reminded before a birthday](/docs/people/#be-reminded-before-a-birthday).

**Your phone's contacts.** ⋯ → **Sync with phone** connects an iPhone, an Android phone with DAVx⁵ or another CardDAV app, so the people you keep are in your contacts too. Import again from Google or iCloud and you choose which changes to take over, instead of getting someone twice. See [Sync with your phone](/docs/people/#sync-with-your-phone) and [Import again to update](/docs/people/#import-again-to-update).

**Circles that fill themselves**, such as friends who live in Berlin, a **rhythm for one person** whatever their circles say, **Merge** for two entries of the same person, **Archive** for someone you no longer see, **vCard export**, and import from **Monica** with notes, dates and money owed. See [Circles, and whom to hear from](/docs/people/#circles-and-whom-to-hear-from), [The same person twice](/docs/people/#the-same-person-twice), [People you no longer see](/docs/people/#people-you-no-longer-see), [Export contacts](/docs/people/#export-contacts) and [From OpenTodo People or Monica](/docs/people/#from-opentodo-people-or-monica).

## Settings show what they do

![Settings, Appearance: two sample tasks at the top of the page, then the choices for light or dark and the colour theme, which change the samples as you pick.](./appearance.webp)

Settings are in five groups now, and the pages that change how tasks look show a few sample tasks that change as you pick. **Today** and **Tasks** have pages of their own, and every old address still opens the right place. See [Settings](/docs/settings/).

## Also new

![The Kitchen project: three tasks, and under them its notes, Shelf ideas and Fitters, each with the start of its text.](./project-notes.webp)

- **A project's notes on its page**, under its tasks, also in the iPhone and Android apps. See [Project notes](/docs/project-notes/#the-projects-other-notes).
- **Download a backup from the browser**: the owner saves the whole server as one archive. See [Download a backup](/docs/backups/#download-a-backup).
- **Sixteen background pictures** made for OpenTodo, in Settings → Appearance. See [Background picture](/docs/themes/#background-picture).
- **Completed subtasks fold away** into one line under their task. See [Subtasks](/docs/notes-and-subtasks/#break-a-task-into-subtasks).
- **Ring on time on Android**, for phones that hold reminders back. See [When the app is closed](/docs/android-app/#when-the-app-is-closed).
- **One List widget on the iPhone** for the list you choose, and **Done, Snooze and Dismiss** on a reminder no longer open the app. See [Widgets](/docs/ios-app/#widgets) and [Reminders](/docs/ios-app/#reminders).

## Fixed

- **Reminders follow you to another time zone**: a reminder for 09:00 rings at 09:00 where you are. See [Reminders](/docs/reminders/).
- **Android opens faster** from a widget or a reminder, and a swiped row always slides back. See [Opening the app](/docs/android-app/#opening-the-app).
- **Quick add** reads `today 17.00`, `14 h 30` and "last Friday of every month". See [Quick add](/docs/quick-add/).

## Upgrading

Back up first, then replace the image, the binary or the package and restart. One database migration runs on start. Upgrade the server before your phones: People's new fields are kept by older apps but only shown by 1.33. Every change is in the [changelog](/changelog/#v1-33-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.33.0).
