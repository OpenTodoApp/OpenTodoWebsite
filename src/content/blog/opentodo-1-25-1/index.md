---
title: "OpenTodo 1.25: notes, redesigned"
summary: "Notes open on a home with today's note and your pinned notes, every note becomes a page with an Insert bar and a margin, and a note can hold formulas, diagrams, callouts and other notes. Also: a journal, versions, Chinese in quick add, and fixes for the phone apps."
publishedAt: 2026-12-20
author: raffaele
category: releases
release: 1.25.1
tags: [task-management]
---
<!-- no-claim -->
OpenTodo 1.25.1 is out, released on 20 December 2026 (1.25.0 never reached you: its build stopped before publishing). Most of it is about notes, which we redesigned from the ground up, and it carries the fixes for the Android and iPhone apps that people reported after 1.24.

## A home for your notes

<!-- no-claim -->
![The new Notes home: today's note with its plan, and the pinned notes New flat and Trip to Lisbon as cards.](./notes-home.webp)

The Notes page now opens on a home: today's note at the top, with a line to add to it, then your pinned notes as cards that say what they hold, then the rest. The sidebar gives Today's note, the Journal, the Graph and Resurface a place of their own. See [Find, pin and start notes](/docs/notes-home/).

## Every note is a page

<!-- no-claim -->
![The note New flat as its own page: a formula for the monthly cost, a diagram of moving day and a checklist, with the outline and version history in the margin.](./note-page.webp)

A note opens as its own page, with a large title, one toolbar and an **Insert** button that lists everything a note can hold. The margin keeps its outline, connections, versions and word count. See [The note page](/docs/note-insert-and-details/).

What a note can hold has grown too:

- **Formulas and diagrams.** A `math` block is drawn as a formula, a `mermaid` block as a diagram, on your device and offline. See [Formulas and diagrams](/docs/formulas-and-diagrams/).
- **Callouts**, and a note printed alone or downloaded as Markdown. See [Callouts, printing and downloading a note](/docs/callouts-and-printing/).
- **Another note inside it**, or one of its sections, kept up to date with the original. See [Show a note inside another](/docs/embed-notes/).
- **Versions.** See what changed since each one and restore an earlier version. See [Versions of a note](/docs/note-versions/).

## A journal

<!-- no-claim -->
![The journal: three daily notes one after the other, with a month beside them that marks the days written.](./journal.webp)

The journal reads your daily notes one after the other, with a month that marks the days you wrote. Type `[[tomorrow` or `[[friday` to link to a day. See [Journal](/docs/journal/).

## Fixes for the phone apps

- **Android 15 and later:** quick add no longer grows by the keyboard's height, and a list's header stays in place. See [Native screens on Android](/docs/android-app/#native-screens).
- **iPad:** the app no longer freezes after sign-in. See [Native screens on iPhone](/docs/ios-app/#native-screens).
- **iPhone Duo:** the app now fills the inner screen and uses the tablet layout when unfolded. See [Native screens on iPhone](/docs/ios-app/#native-screens).
- On a phone, Habits keeps its add button, the Projects tiles stay in one place, and Show notes as → List works.

## Also new

- **Quick add reads Simplified Chinese**, such as `明天下午3点开会`. See [Languages](/docs/quick-add/#languages).
- **Apple Watch:** a clearer Today complication and a new Add task one. See [Apple Watch](/docs/ios-app/#apple-watch).
- **Turn on Desk in Settings** instead of through the API. See [Service desk](/docs/service-desk/).
- **More display options in Completed**, a project as the start view, and tasks without a date at the top when you want them there.

## Upgrading

Back up first, then replace the image or the binary and restart. There is no database migration, but upgrade the server before your devices: who created a task and where tasks without a date go are new [synced](/docs/offline-and-sync/) fields an older server refuses. The full list is in the [release notes](/changelog/#v1-25-1) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.25.1).
