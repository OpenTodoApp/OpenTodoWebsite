---
title: "OpenTodo 1.19: a security release, and notes that turn into work"
summary: "The fixes of December's security audit, then notes: the Stream for quick notes, live Markdown, Make task that keeps the note, task lines that tick, Resurface and Shelve, New note from anywhere, and Native screens on iPhone and Android tablets."
publishedAt: 2026-12-12
author: raffaele
category: releases
release: 1.19.1
tags: [task-management, ownership]
---
<!-- no-claim -->
OpenTodo 1.19.1 is out today, 12 December 2026, two days after 1.18.0. It is first of all a security release, so please upgrade. It also brings a new way to work with notes: I wanted a place where a thought can land in a second and turn into work later without being copied around. (1.19.0 was tagged but never published: a last check failed, and 1.19.1 carries the fix.)

## A security release

<!-- no-claim -->
In December the server, the web app, the phone apps and the image went through a security audit, and 1.19.1 carries every fix. The ones that matter most: nothing can write in a deactivated account's name any more, including its routines; "Keep away from AI assistants" now holds for routines too; removing someone from a workspace ends their access to its sub-projects; attachments are shown in the browser only as one plain media type; and a stored token is sent only to the address it was entered for. The full list is in the [release notes](/changelog/#v1-19-1).

## The Stream

The Notes page has a third mode beside List and Graph: the **Stream**. At the top is a field for a quick note; below it, your notes as a journal, grouped by the day you wrote them. Type `#Kitchen` and `@call` in the field and the note goes into that project with that label. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> saves it and keeps the field ready for the next one. A phone opens the Stream first. See [Write in the Stream](/docs/notes-stream/).

## Nicer writing

While the caret is inside a bold, italic, struck, code or linked phrase, its Markdown shows faintly around it, and a heading shows its `#` in the margin. <kbd>Backspace</kbd> right after a shortcut gives back what you typed, quotes and dashes become typographic as you type (never in code), code blocks with a language are coloured, and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> pastes plain text. See [Markdown while you write](/docs/note-markdown-source/#markdown-while-you-write).

## From a note to a task, and back

**Make task** on a note makes a task and keeps the note. The task takes the note's first line, project and labels, its chip opens the note again, and under the note **Tasks from this note** lists what came of it. Press <kbd>t</kbd> on a focused note. See [Making a task from a note](/docs/notes-to-tasks/#making-a-task-from-a-note).

A line that links to a task now shows the task's circle. Tick it in the note and the task is done; complete the task anywhere else and the line ticks. See [Tasks from checklist lines](/docs/notes-to-tasks/#tasks-from-checklist-lines).

## Resurface and Shelve

Notes are easy to write and easy to forget. **Resurface** brings a few older notes back each day, one at a time: keep it for later, make a task of it, or shelve it. Open it from the Notes sidebar or with <kbd>g</kbd> <kbd>b</kbd>; the weekly review gains a Notes step. See [Resurface older notes](/docs/notes-resurface/).

**Shelve** clears a note away without deleting it: it leaves the list, the Stream and the graph, and search still finds it. Press <kbd>e</kbd>, and type `shelved` in the search field to see the shelf. See [The shelf](/docs/notes-bulk/#the-shelf).

## Also new in notes

- **New note from anywhere.** **New note** in the command palette opens the Stream's field over any screen, and the share screen can save a page as a note. See [Find, pin and start notes](/docs/notes-home/#start-a-note-from-the-search-field) and [Capture](/docs/capture/).
- **The assistant and your notes.** With a note open, the palette offers **Propose labels**, and on selected text **Shorten**, **Rephrase** and **Extend selection**, always as a change to review. **Nearby** lists notes that share a note's less common words, worked out on your device. See [Nearby and the assistant](/docs/note-connections/#nearby-and-the-assistant).
- **A year of notes** in Statistics: a heatmap of the notes you wrote each day, with no streaks and no scores. See [Statistics](/docs/statistics/).

## On your phone

Native screens (beta) now draw Today, Inbox, Upcoming, projects and quick add on iPhone, and on Android tablets the app shows its own sidebar, opens a task in a pane beside its list and shows quick add as a dialog. Turn them on in **Settings → Appearance → Theme → Native screens**. See [Native screens on iPhone](/docs/ios-app/#native-screens-beta) and [Native screens on Android](/docs/android-app/#native-screens-beta).

## Upgrading

Back up first, then replace the image or the binary and restart. There is no migration and no new setting. See [Updating](/docs/self-hosting/docker/#updating). Native screens on iPhone and Android tablets need the new apps; everything else comes with the server. The full list of changes is in the [release notes](/changelog/#v1-19-1) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.19.1).
