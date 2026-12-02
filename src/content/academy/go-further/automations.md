---
title: Let rules do the routine
need: "Every time I finish a design task I add the review task by hand."
query: task automation rules
seoTitle: Task automation rules that add the next step
description: Build a routine that adds a review task each time you finish a design task, test it before you trust it, and undo a run if it got it wrong.
minutes: 8
sources: [/docs/automations/, /docs/routines/]
reuses: { idea: [waiting-for-list] }
clips:
  - name: review-rule
    caption: A routine built in the editor, when a task labelled design is completed, create "Review:" and its title in Website redesign; then a design task is ticked and the review task appears.
shots:
  - name: routine
    caption: The saved routine reads as two sentences, the trigger with its condition and the step that creates the review task.
lastReviewed: 2026-12-02
---
<!-- no-claim -->
Some steps always follow others. The design is finished, so someone has to review it; the invoice is sent, so in a fortnight someone has to check it was paid. Doing that by hand works until the day you forget. In this lesson you write the rule once, and from then on OpenTodo adds the next task for you.

## What you need

<!-- no-claim -->
- A project, such as *Website redesign*, and a label for the tasks the rule is for, such as *design*.
- A connection while you try it: the rule runs on your server, not in the browser.

## Steps

1. Open **More → Routines** in the sidebar and choose **New routine**, then give it a name, *Review after design*. A rule is a routine with one trigger and its steps; it runs on your server, so it works while every device is closed. [Automation rules](/docs/automations/)
2. Select the trigger word, **Only when I run it**, and choose **A task is completed**. Then select **any task** and, under **Have every label**, pick *design*. The card counts the open tasks that match now. [Make a rule](/docs/automations/#make-a-rule)
3. Select **+ Add step**, type `create` and choose **Create tasks**. [Steps and values](/docs/routines/#steps-and-values)
4. Select **write a text**, type `Review: ` and then <kbd>/</kbd>: the list offers **the task that triggered**, which puts the finished task's title in the text as a chip. Then pick the project, *Website redesign*. The card previews what it would do: *Would create 1 task in Website redesign*. [The editor](/docs/routines/#the-editor)
5. Select **Save**. Before you trust it, **Test** runs the routine against your tasks and writes nothing. [The editor](/docs/routines/#the-editor)
6. Tick a design task. A moment later *Review: Design the pricing page* is in the project. A rule writes the same changes you would, and each one appears in the task's history as **Routine** and its name. [What a rule changes](/docs/automations/#what-a-rule-changes)

## Rules that only change a task

When the next step is a change rather than a new task, one **Change tasks** card is enough: when the label *waiting* is added, move the task to a Waiting section; when a task is assigned to you, give it a date. The changes include priority, dates, labels, project and section, a comment, a notification and a webhook. A saved view's menu offers **Make an automation rule**, which starts one from the view's filter, as in [Everything you're waiting on](/academy/ideas/waiting-for-list/). [Turn a filter into a rule](/docs/automations/#turn-a-filter-into-a-rule)

## Good to know

- A rule fires only for your own edits, never for a teammate's change in a shared project or for an import. [What a rule changes](/docs/automations/#what-a-rule-changes)
- **History** in a rule's menu lists its recent runs with the tasks each one changed, and **Undo** on a run takes it back: what it created goes to the Trash. [Runs and undo](/docs/routines/#runs-and-undo)
- An account can have 50 rules, and rules that trigger each other stop after three in a row. **Pause all rules** stops every one until you resume. [Limits and pauses](/docs/automations/#limits-and-pauses)
- Whoever runs the server can turn rules off for every account, and a demo server never runs them. [For the server owner](/docs/automations/#for-the-server-owner)

## Next level

**Start from a starter** on the Routines page lists ready-made routines, such as *Done journal*, which adds "Done:" and the title of every task you complete to a project's note. [Start from a starter](/docs/routines/#start-from-a-starter)
