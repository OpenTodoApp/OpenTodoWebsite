---
title: "OpenTodo 1.34: Reminders on time on the iPhone"
summary: "A reminder set on another device now reaches the iPhone on time, even with the app closed. People keeps the days you were in touch, and tasks from the Apple Watch arrive again."
publishedAt: 2026-12-30
author: raffaele
category: releases
release: 1.34.0
tags: [task-management, ownership]
---
<!-- no-claim -->
OpenTodo 1.34.0 is out, released on 30 December 2026, a day after [1.33](/blog/opentodo-1-33-0/).

## Reminders on time on the iPhone

![Settings, Delivery channels, the iPhone app card: Push through OpenTodo's relay is on, at push.open-todo.app, with the line "The relay and Apple wake iPhones but never see a task, a name or an account."](./iphone-push.webp)

Until now the iPhone app could only ring for reminders it already knew about. A reminder you set on your computer waited until you opened the app. Now your server can wake the iPhone through a small relay that the project runs, and the reminder comes on time even while the app is closed. See [Reminders on time on iPhone](/docs/push-relay/#reminders-on-time-on-iphone).

It is off until your server's owner turns it on in Settings → Notifications → Delivery channels, and you turn on **Deliver on time** on your iPhone. See [Turn it on](/docs/push-relay/#turn-it-on).

The relay and Apple see that a phone should wake up, never a task, a name or an account. Your iPhone asks your own server what is due. Both switches say so, with a link to the [privacy policy](/privacy/#push-relay). See [Who sees what](/docs/push-relay/#who-sees-what).

## People keeps your history

![Marco Rossi's page with the days you were in touch: a call three days ago about his new job and the summer house, a message with photos from the trip, and dinner at Giulia's new flat a month ago.](./in-touch.webp)

**A history of the days you were in touch**, each with how it was and what it was about, both optional. After a meeting with someone you keep, Today asks whether you met. See [History](/docs/people/#history).

**A photo and a picture on top** for each person, kept on your own devices and encrypted with end-to-end encryption. See [A photo and a picture on top](/docs/people/#a-photo-and-a-picture-on-top).

**`&name` in quick add** links a new task to someone, and the task shows whom it is with. See [Link a task](/docs/people/#link-a-task).

## Also new

- **Tasks added on the Apple Watch reach the iPhone again.** They were lost while the iPhone was in reach. See [Apple Watch](/docs/ios-app/#apple-watch).
- **Select several tasks on the phone apps' lists**, and complete, move or drag them together. See [Bulk actions](/docs/bulk-actions/).
- **Put your habits in your own order**, by menu, keyboard or drag. See [The Habits screen](/docs/habits/#the-habits-screen).
- **Hide empty sections**, such as the empty aisles of a shopping list. See [Aisles](/docs/reusable-list-aisles/).
- **Make any repeat without typing a rule.** See [Repeat rules](/docs/repeat-rules/).
- **Colours of its own on one device**, such as Graphite on an e-ink tablet. See [One device](/docs/themes/#one-device).
- **Encrypted accounts are better protected** against a server that serves old versions of your data. See [Threat model](/docs/e2ee/#threat-model).

## Upgrading

Back up first, then replace the image, the binary or the package and restart. Four database migrations run on start, and nothing new is required. Upgrade the server before your phones: the new fields are kept by older apps but only shown by 1.34. Every change is in the [changelog](/changelog/#v1-34-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.34.0).
