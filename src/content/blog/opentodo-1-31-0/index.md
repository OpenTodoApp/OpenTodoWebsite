---
title: "OpenTodo 1.31: do a habit with someone"
summary: "Invite someone on your server to cheer you on or to do a habit with you. Also new: your own tab bar on the phone, a calmer calendar, and alerts when someone changes a shared project."
publishedAt: 2026-12-27
author: raffaele
category: releases
release: 1.31.0
tags: [habits, task-management]
---
<!-- no-claim -->
OpenTodo 1.31.0 is out, released on 27 December 2026. Habits are easier to keep with someone beside you, so this release lets you bring someone in.

## Do a habit with someone

<figure>
<video controls muted playsinline preload="none" poster="/media/blog/opentodo-1-31-0/shared-habits-poster.jpg" width="1920" height="1080">
<source src="/media/blog/opentodo-1-31-0/shared-habits.mp4" type="video/mp4">
</video>
<figcaption>Sam invites Robin to a habit and chooses who does it: Both of us, or Only me. With Only me, Robin accepts on a phone, sees Sam's days and cheers. With Both of us, each does their own Morning run and the two rings join when both are done; the page counts the days together and holds a sealed note that opens later. About 30 seconds, no sound.</figcaption>
</figure>

<!-- no-claim -->
![Run, done with Bob Okafor: two blue rings joined with a check, the days kept together, the week of both of them, emoji and a field to write to him, a sealed note waiting and his message "Rain and you still went. Hero".](./habit-partners.webp)

Open a habit and choose **Invite a partner**, then type the address of someone on your server. Pick who does it. With **Only me**, they see your days and cheer you on. With **Both of us**, you each have your own habit, and your two rings join on the days you both keep it. See [Habit partners](/docs/habit-partners/#invite-someone).

**Days together** only grows: a missed day never resets it, and nobody is ever told about one. Send an emoji, a few words or a wave. You can also leave a **sealed note**, such as *Dinner is on me*, that opens only after more kept days. See [Cheer](/docs/habit-partners/#cheer).

A partner sees your habit's name, colour and schedule, its last seven days and its streak. They never see its notes, project or reminders, and they can't change it. **Stop being partners** ends it for both of you at once. See [What a partner sees](/docs/habit-partners/#what-a-partner-sees).

## A calmer calendar

<!-- no-claim -->
![The calendar in Month view: Day, Week and Month in the switch, today in a filled circle, and each task as a quiet line with a coloured dot for its project, such as Dentist, Quarterly review and Send the invoice.](./calendar-month.webp)

The switch holds Day, Week and Month; Quarter and Plan moved to the More actions menu, with the same shortcuts. In the Month each task is a quiet line with its project's dot, and today's date sits in a filled circle. On a phone the row under the title is Previous, Day/Week/Month and Next. See [See the month](/docs/calendar-views/#see-the-month).

## Also new

- **Your own tab bar on the phone.** Settings → Appearance → Layout → Tab bar picks its four places: Calendar, Notes, Habits, a saved view or a project can sit beside Inbox and Today. See [Tab bar](/docs/tab-bar/).
- **Notify me of changes** in a shared project's menu tells you when someone else adds, edits, completes or deletes a task there, in one entry per project. See [Changes to a shared project](/docs/assignment-notifications/#changes-to-a-shared-project).
- **Task names in the Calendar widget**, which now comes to the iPhone too. See [Widgets](/docs/ios-app/#widgets) on the iPhone and [Widgets](/docs/android-app/#widgets) on Android.

## Fixed

- **Android reminders follow changes made on other devices**, so a reminder moved or completed elsewhere no longer rings late or by mistake. See [Reminders on Android](/docs/android-app/#reminders).
- **Turning on whole-vault sync in the Obsidian plugin works again**, and quick add reads counts written as words, such as "in two weeks".

## Upgrading

Back up first, then replace the image or the binary and restart. One database migration (habit partners and their cheers) runs on start, and there is no new setting. Upgrade the server before your phones. 1.30 was never published on its own, so its changes are all in 1.31.0. The full list is in the [release notes](/changelog/#v1-31-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.31.0).
