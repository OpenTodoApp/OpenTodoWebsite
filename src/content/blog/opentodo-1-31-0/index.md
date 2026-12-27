---
title: "OpenTodo 1.31: do a habit with someone"
summary: "Invite someone on your server to cheer you on or to do a habit with you. Also new: several people on one task, Nearby, now in quick add, habits to avoid and a calmer calendar."
publishedAt: 2026-12-27
author: raffaele
category: releases
release: 1.31.0
tags: [habits, task-management]
---
<!-- no-claim -->
OpenTodo 1.31.0 is out, released on 27 December 2026. Habits are easier to keep with someone beside you, so this release lets you bring someone in, and it gathers everything built since 1.29.

## Do a habit with someone
<!-- no-claim -->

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

- **Several people on one task.** In a shared project, check more than one person under Assignee: the row reads "Ben +1", and one tick completes it for everyone. See [Assign tasks](/docs/roles-and-assignments/#assign-tasks).
- **Nearby** lists the open tasks within 500 m, 2 km or 5 km of you, nearest first; your position stays on the device. See [Nearby](/docs/nearby/).
- **`now` in quick add.** End a line with `now`, as in "Call Anna now", and the task is due today at this minute. See [Dates and times](/docs/quick-add/#dates-and-times).
- **Habits to avoid.** Set a habit to Avoid: a day you don't log counts as clean, and a slip is logged on purpose. See [Start a habit](/docs/habits/#start-a-habit).
- **Tasks that follow a calendar event**, such as "Prepare the slides" for a meeting, move by themselves when the meeting moves. See [Tasks for events](/docs/tasks-for-events/).
- **One task, several time blocks** in Day or Week, each counted on its own day. See [Several time blocks](/docs/several-time-blocks/).
- **Your own tab bar on the phone.** Settings → Appearance → Layout → Tab bar picks its four places. See [Tab bar](/docs/tab-bar/).
- **Notify me of changes** in a shared project's menu tells you when someone else changes a task there, in one entry per project. See [Changes to a shared project](/docs/assignment-notifications/#changes-to-a-shared-project).
- **Task names in the Calendar widget**, which now comes to the iPhone too. See [Widgets](/docs/ios-app/#widgets) on the iPhone and [Widgets](/docs/android-app/#widgets) on Android.
- **Ukrainian** joins the interface languages, and quick add reads Ukrainian dates. See [Languages](/docs/quick-add/#languages).

## Also improved

- **Every list ends with what you ticked off**, in a folded Completed group, so a task completed by mistake is one click away. See [The Completed group](/docs/completed-in-projects/#the-completed-group).
- **Multiple choice fields** hold more than one option, and a filter finds every task that holds one. See [Custom fields](/docs/custom-fields/#define-the-fields-of-a-project).
- **Routines can start when another app calls them**, from a phone shortcut, Home Assistant or n8n. See [Run a routine from another app](/docs/routines/#run-a-routine-from-another-app).
- **Your own look and priority names in each workspace.** See [Workspace look](/docs/workspace-look/) and [Other names in a workspace](/docs/priorities/#other-names-in-a-workspace).
- **Picture covers on board cards**, off by default. See [Card covers](/docs/card-covers/).
- **Quantities in reusable lists**: "Eggs 12" updates the Eggs already there instead of adding a second one. See [Quantities](/docs/reusable-list-quantities/).
- **A task's time with its subtasks** under the total of its time entries. See [Time entries](/docs/time-tracking/#time-entries).
- **AI assistants can ask what changed, undo their own changes and make saved views** over MCP. See [History, audit and undo](/docs/mcp/#history-audit-and-undo).
- **Import every issue of chosen repositories** from GitHub, GitLab or Gitea/Forgejo, not only yours. See [Issue import](/docs/issue-import/#connect-an-account).
- **The command line** lists and adds sections, records when a task was done with `--completed-at`, and writes a SilverBullet vault. See [Sections](/docs/cli/#sections) and [In SilverBullet](/docs/vault/#in-silverbullet).
- **Open in maps** can use Google Maps, Apple Maps, OpenStreetMap or a link of your own. See [Maps and privacy](/docs/locations-and-places/#maps-and-privacy).
- **OpenTodo in Firefox's sidebar** with the browser extension 0.8.0. See [Browser extension](/docs/capture/#browser-extension).
- **A shortcut back to your start view**, <kbd>g</kbd> then <kbd>Shift</kbd>+<kbd>V</kbd>, and completing a repeating task says when it comes back. See [Go to a view](/docs/keyboard/#go-to-a-view).
- **Subtasks wait with their parent** while it is in Someday or starts later, and come back to Anytime with it. See [Today and Upcoming](/docs/today-and-upcoming/).
- **A first-install guide** for people who have never run a server. See [Your first install](/docs/self-hosting/first-install/).
- **The app starts with less to download**, and Swedish has clearer words.

## Fixed

- **Android reminders follow changes made on other devices**, so a reminder moved or completed elsewhere no longer rings late or by mistake, and the Android app shows every push you chose, not only reminders. See [Reminders on Android](/docs/android-app/#reminders) and [Push notifications](/docs/push-notifications/#in-the-android-app).
- **Dragging a task in the Android app's lists** scrolls at the edges and shows where the task will land; a widget's "+" and Add task from the app icon open the native sheet. See [Native screens](/docs/android-app/#native-screens).
- **Repeating tasks:** an "after completion" task completed twice in a day keeps its due date, and rescheduling a late one moves only this time. See [Completion-relative rules](/docs/recurrence/#completion-relative-rules).
- **Habits:** a week away no longer resets a weekly or monthly streak, and habits to avoid stay out of the widgets. See [Away](/docs/away/#what-it-does).
- **Calendar apps' high and low priorities** arrive as high and low over CalDAV and in `.ics` files. See [What maps to what](/docs/caldav/#what-maps-to-what).
- **Quick add** reads counts written as words ("in two weeks"), its time field follows your Time format, and Clear takes a task out of Someday. See [Dates and times](/docs/quick-add/#dates-and-times).
- **Turning on whole-vault sync in the Obsidian plugin works again.** See [Sync the whole vault](/docs/obsidian/#sync-the-whole-vault).
- **iPad and tablets:** quick add sits above the keyboard on an iPad mini, the native sidebar lists your other workspaces, and pages reach the screen's edge. See [Tablets and foldables](/docs/android-app/#tablets-and-foldables).
- **Keyboard shortcuts work in open menus**, and moving the cursor beside the side panel is quick again. See [Keyboard shortcuts](/docs/keyboard/#all-shortcuts).
- **Reusable lists suggest ticked items again** in the phone apps with native screens. See [Reusable lists](/docs/reusable-lists/#ticked-items-completed).

## Upgrading

Back up first, then replace the image or the binary and restart. Three database migrations run on start, and there is no new server setting. Upgrade the server before your phones. 1.30 was never published on its own, so its changes are all in 1.31.0. Every change, with the details, is in the [changelog](/changelog/#v1-31-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.31.0).
