---
title: Changes you approve
need: "I want help, but I want the last word."
query: ai assistant approve changes
seoTitle: An AI assistant that asks before it changes
description: The assistant proposes, you decide. Uncheck what you don't want, edit an item, apply the rest, and take it all back with one Undo.
minutes: 7
sources: [/docs/assistant-proposals/, /docs/assistant-ask/, /docs/assistant-settings/, /docs/assistant-skills/, /docs/assistant-memory/, /docs/assistant-setup/]
merges: [assistant-asks-first]
clips:
  - name: approve-and-undo
    caption: Three proposed tasks for Alex's birthday. One is unchecked, one gets priority 1 with the pencil, two are applied, and one Undo restores them. The wait for the model is cut.
shots:
  - name: small-changes
    caption: The only way round the review, Small changes without review, is off unless you turn it on, and only for this device.
datePublished: 2026-11-10
lastReviewed: 2026-12-02
---
<!-- no-claim -->
An assistant that changes your tasks on its own is hard to trust: you find out what it did afterwards. One that only talks leaves the work to you. OpenTodo's assistant takes the middle way: it reads, shows and proposes, and nothing changes until you say so. In this lesson you shape a proposal, apply part of it, and take it back.

## What you need

- The assistant turned on, and your consent given once; lesson 1 shows both. [Set up the assistant](/docs/assistant-setup/)
- A few jobs you want on the list, such as the restaurant, the cake and a present for Alex's birthday.

## Steps

1. Ask for something that changes your list, here three tasks with **Turn this into tasks**. The answer ends with **Proposed changes**: one line per change, in words, every item checked. Nothing has changed yet. [Ask and review](/docs/assistant-ask/#ask-and-review)
2. Uncheck what you don't want. The head counts what is still selected, such as "2 of 3 selected". [Ask and review](/docs/assistant-ask/#ask-and-review)
3. Select the pencil next to an item to change its proposed title, dates, time or priority. The item is marked edited, and what you entered is what applies. [Edit an item](/docs/assistant-proposals/#edit-an-item)
4. Select **Apply** (or press <kbd>Enter</kbd>) for the checked items, or **Discard** (<kbd>Esc</kbd>) to drop the lot. Applied changes are ordinary edits on your device: they sync, work offline and show in each task's history as Assistant. [Ask and review](/docs/assistant-ask/#ask-and-review)
5. Changed your mind? **Undo** puts back every value the proposal changed and moves the tasks it created to the Trash, in one step, also offline. If you edited one of those fields since, your edit stays. [Undo](/docs/assistant-ask/#undo)

In the clip, recorded with a small local model, the request is kept plain. With any model the review is the same. [Safety](/docs/assistant-skills/#safety)

## A proposal in its own shape

A proposal that moves tasks within one week shows as a calendar with the days' other tasks around it; one that creates a project shows as an outline, and one that sets places as a map. **List** switches to the lines. In the calendar you can drag an item to another day, or use <kbd>Alt</kbd>+<kbd>↑</kbd> and <kbd>Alt</kbd>+<kbd>↓</kbd>. [Its own shape](/docs/assistant-proposals/#its-own-shape)

While a proposal is open, your next message amends it instead of starting over ("also add a task to call the plumber"), and **Before and after** shows each value now and as proposed. [Ask for more](/docs/assistant-proposals/#ask-for-more)

## Good to know

- It never applies a change by itself unless you turn on **Small changes without review**: off by default, per device, and only for completion, dates, priority or labels of at most 3 existing tasks. New tasks, moves, deletions and text edits are always shown. [Small changes without review](/docs/assistant-settings/#small-changes-without-review)
- Items in a shared project are marked, because other people see the change. An item that changed on another device since it was proposed is unchecked and marked changed since proposed. [Ask and review](/docs/assistant-ask/#ask-and-review)
- It cannot change sharing, members, settings or tokens, delete anything permanently, browse the web or send messages. [Safety](/docs/assistant-skills/#safety)
- Memory works the same way: a fact the assistant proposes to remember exists only after you apply it. [Only what you confirm](/docs/assistant-memory/#only-what-you-confirm)

## Next level

<!-- no-claim -->
Not every question needs a change: lesson 4, [Ask your list](/academy/assistant/ask-your-list/), asks the assistant what you promised and when.
