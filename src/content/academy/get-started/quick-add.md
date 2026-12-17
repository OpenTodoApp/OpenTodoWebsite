---
title: Say it in one line
need: "Typing a date, a project and a label takes longer than the task itself, so I put it off and forget it."
query: add tasks with natural language
seoTitle: Add tasks in plain words, with dates and projects
description: Type a task the way you would say it, like "Call Sarah next Wednesday at 3pm #work", and OpenTodo fills in the date, project, label and estimate.
minutes: 6
sources: [/docs/quick-add/, /docs/your-first-task/]
reuses: { howto: [add-a-task-with-everything-in-one-line] }
merges: [write-it-the-way-you-say-it]
clips:
  - name: one-line
    caption: One line typed into quick add, its chips appearing as it is typed, and the task landing in Work.
shots:
  - name: chips
    caption: What quick add understood, as chips under the line, and the title it will save.
playground: quick-add
datePublished: 2026-11-09
lastReviewed: 2026-12-02
---
<!-- no-claim -->
A task arrives while you are doing something else: someone mentions a call, a bill turns up, a colleague asks for an invoice. If writing it down means a date picker, a project menu and a label field, you put it off. In this lesson you write it the way you would say it, in one line, and move on.

## What you need

<!-- no-claim -->
- A project called Work, or any project of yours. Lesson 1 adds your first tasks.
- Two minutes and one thing you have to do this week.

## Steps

1. Press <kbd>q</kbd> in any list, or click the add box at the top of it. <kbd>Shift</kbd>+<kbd>Q</kbd> opens the same popup from any screen. [Quick add syntax](/docs/quick-add/)
2. Type the task with everything it needs: `Call Sarah next Wednesday at 3pm #work @call +30m`. As you type, each part OpenTodo understood becomes a chip under the box, and the preview shows the title it will save, *Call Sarah*. [Preview chips](/docs/quick-add/#preview-chips)
3. Press <kbd>Enter</kbd>. What the line says wins over the view you are in: the task goes to Work on that Wednesday at 15:00, even though you typed it in Today. [Views and defaults](/docs/quick-add/#views-and-defaults)
4. Type the next one. The box stays open, so a whole list goes in one line at a time. [Add your first task](/docs/your-first-task/#add-your-first-task)

## The parts of a line

The tokens are short and the same in every language: `#` for a project (a unique start of its name is enough), `@` for a label (a new name creates the label), `p1` to `p4` for priority and `+30m` or `+2h` for an estimate. [Tokens](/docs/quick-add/#tokens-any-language)

Dates are everyday words: `tomorrow`, `fri`, `in 2 weeks`, `3 Feb`, `at 9`, `noon`. Bare numbers are never times, so `Buy 3 apples` stays as typed: write `at 3`, `3pm` or `15:00`. [Dates and times](/docs/quick-add/#dates-and-times)

## Good to know

- A word read by mistake, like May the name rather than the month, keeps its place in the title when you click the × on its chip, or when you put it in double quotes. [Preview chips](/docs/quick-add/#preview-chips)
- Paste several lines into an empty quick add and OpenTodo offers to add one task per line, each read like a line you typed, with one Undo for all of them. [Paste a list](/docs/quick-add/#paste-a-list)
- An unknown `#name` stays in the title unless you pick Create project from the list. [Not understood](/docs/quick-add/#not-understood)

## Next level

Lines that come back every week can say so too: `Put the bins out every tuesday` makes a chore that returns by itself. [Repeat rules](/docs/repeat-rules/)
