---
title: "OpenTodo 1.32: the people in your life"
summary: "People keeps the people you know beside your tasks. Also new: Won't do, an Outlook add-in, the fields a task always shows, Notes on Sheets and the server as a package."
publishedAt: 2026-12-28
author: raffaele
category: releases
release: 1.32.0
tags: [task-management, ownership]
---
<!-- no-claim -->
OpenTodo 1.32.0 is out, released on 28 December 2026, a day after [1.31](/blog/opentodo-1-31-0/). Much of what we do waits on other people, or is for them, so this release gives them a place.

## People

![Orbit in People: faces of ten people on rings around you, family on the inner ring, friends further out and old friends on the outer ring, with lines for the ties between them. Beside it, under Furthest away, the same people are listed, the longest over their rhythm first.](./orbit.webp)

Turn on **People** in Settings → Features and add the people you know. Nobody needs an account, and OpenTodo never contacts them. See [Turn People on or off](/docs/people/#turn-people-on-or-off).

**Orbit** puts everyone in a circle with a rhythm around you. Each ring is how often you want to hear from them, and someone you haven't heard from for a while drifts out from theirs. The lines are ties, and the list beside the picture starts with whoever is furthest away. **Circles**, such as Family or Old friends, carry that rhythm, from every week to every year. See [Orbit](/docs/people/#orbit) and [Circles, and whom to hear from](/docs/people/#circles-and-whom-to-hear-from).

![Marco Rossi's page: what you wait on him for, what to talk about and what to do, and beside it when you were last in touch, his circle, his ties (Giulia, his partner, and Lena, who introduced him), Lisbon with the time there, his birthday in nine days with the age he turns, and gift ideas.](./person.webp)

Each person gets a page with what is open between you: what you are **waiting on**, what **to talk about** next time, and what **to do** for them. A task can wait on them straight from the assignee picker. See [What is open with someone](/docs/people/#what-is-open-with-someone) and [Link a task](/docs/people/#link-a-task).

Beside the tasks are the details you'd want before you call. Their **birthday** and other days says how old they turn, and **gift ideas** sits right under it. Where they **live** comes with the time there now, and **Places** lists everyone by town. **Ties** say who is whose partner, sibling or manager, on both pages. See [Dates and gift ideas](/docs/people/#dates-and-gift-ideas), [Places](/docs/people/#places) and [Ties and details of your own](/docs/people/#ties-and-details-of-your-own).

![Today: above the tasks, In touch shows that Ana Lima turns 36 today, then Yuki, Lena and Marco, whom you haven't heard from for longer than their rhythm, each with a check for when you have been in touch.](./people-today.webp)

**Today** shows whose birthday it is, and up to three people you haven't heard from for longer than their rhythm. Tick one when you've been in touch, or choose **Not now** on their page. Nothing is ever sent, to them or to you. See [People in Today](/docs/people/#people-in-today).

With your calendars in OpenTodo, a meeting shows the saved people in it, each with the tasks open between you. **Import contacts** brings people in from iCloud, Fastmail, Nextcloud or any CardDAV address book, or from a vCard file exported from Google or Outlook: nobody is chosen at the start, and one Undo takes the whole import back. See [In your calendar](/docs/people/#in-your-calendar) and [Import contacts](/docs/people/#import-contacts).

## Won't do

![The Garden project: three open tasks, then the Completed group with Build a pond drawn faint with a dash, closed as Won't do, and Rake the leaves ticked.](./wont-do.webp)

Some tasks stop mattering. **Won't do** in a task's menu closes one without pretending it was done: it goes among the completed tasks with a dash, and it doesn't count in Done today or Statistics. CalDAV and the Markdown vault carry it too. See [Won't do](/docs/wont-do/#close-a-task).

## Also new

- **An Outlook add-in.** Add to OpenTodo on an email, in Outlook on the web, Windows, Mac and phones, makes it a task that links back to the message. The add-in comes from your own server. See [Outlook add-in](/docs/outlook/#install-it-once).
- **Choose which fields a task always shows**, in Settings → Appearance → Layout → Task details. See [Task fields](/docs/task-fields/).
- **Notes open on Sheets**, a wall of small pages with your pinned notes first. See [The Sheets](/docs/notes/#the-sheets).
- **The server as a package.** Every release has a `.deb` and an `.rpm` for amd64 and arm64, and Homebrew on a Mac. See [Linux packages](/docs/self-hosting/linux-packages/#debian-and-ubuntu).
- **Complete the parent with its last subtask**, when you turn it on in Settings → Tasks. See [Keep open subtasks](/docs/keep-open-subtasks/).
- **Import an OmniFocus backup** with folders, repeats, tags and the order of your actions. See [Switch from OmniFocus](/docs/switch/omnifocus/#export-from-omnifocus).
- **Quick add reads "project Home" and "label urgent"** at the end of a line. See [Tokens in any language](/docs/quick-add/#tokens-any-language).

## Fixed

- **Search is back at the top of Inbox, Today and Upcoming** in the iPhone and Android apps, and **Show full task titles** works in their lists. See [The task lists](/docs/phone-screens/#the-task-lists).
- **The iPhone app no longer stays frozen** when you come back to it, taps right after the app's page reloads are not lost, and the lists use the whole outer display of an iPhone Duo. See [iPhone app](/docs/ios-app/#opening-the-app).
- **A tick on an iPhone widget reaches your other devices at once**, and iPhone reminders keep their moment when you change time zone. See [Widgets](/docs/ios-app/#widgets).
- **Sync recovers** when the phone wrongly reports no network, and a new device's first sync no longer brings back older task notes. See [Offline and sync](/docs/offline-and-sync/).
- **Imports:** more Todoist dates come through, and TickTick checklists arrive as subtasks. See [Switch from Todoist](/docs/switch/todoist/) and [Switch from TickTick](/docs/switch/ticktick/).
- **Weekly habits follow your first day of the week**, and Subtract on an amount habit makes it due today again. See [Targets and amounts](/docs/habit-targets/).

## Upgrading

Back up first, then replace the image, the binary or the package and restart. One database migration runs on start. Before it, the server now copies its database into the data directory, so it needs free space for one more copy; `OPENTODO_UPGRADE_COPY=off` turns the copy off. See [The copy before an upgrade](/docs/backups/#the-copy-before-an-upgrade). Upgrade the server before your phones. Every change, with the details, is in the [changelog](/changelog/#v1-32-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.32.0).
