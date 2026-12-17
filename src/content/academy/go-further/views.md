---
title: A view that fits the work
need: "The list is right for errands and wrong for the launch."
query: custom views list board calendar
seoTitle: Custom project views by date, priority and field
description: Group a project by due date, put P1 first, switch to detailed rows and give its tasks a field of their own, such as the channel of each post.
minutes: 7
sources: [/docs/group-and-order/, /docs/row-layouts/, /docs/custom-fields/, /docs/views/, /docs/saved-views/]
reuses: { howto: [turn-a-project-into-a-board, save-a-filter-as-a-view] }
clips:
  - name: launch-view
    caption: The Spring launch project regrouped by due date, ordered by priority with P1 first and switched to detailed rows, while the Channel field stays on its rows.
shots:
  - name: fields
    caption: The project's Fields dialog, with Channel as a choice and an empty row for the next field.
  - name: columns
    caption: The Columns layout gives the field a column of its own, next to the detailed rows.
lastReviewed: 2026-12-04
---
<!-- no-claim -->
A shopping list needs nothing more than a title and a tick box. A launch is different: on Monday you want to know what is due today and what matters most, and for the announcements, which channel each one is for. Sections are right while you plan the launch, and wrong for the week you run it. In this lesson you reshape one project for that week, without moving a single task.

## What you need

<!-- no-claim -->
- A project with a few weeks of work in it, some tasks with dates and priorities. The clip uses *Spring launch*, in three sections: Plan, Build and Announce.
- Lesson 2 of the work path, [A project you can see at a glance](/learn/work-and-projects/project-at-a-glance/), if you would rather see it as a board. [Switch to a board](/docs/sections-and-boards/#switch-to-a-board)

## Steps

1. Open the project and choose **Display options**, the sliders button at the right of the header. Labels and saved views have the same panel, and every change applies at once. [Group and order a list](/docs/group-and-order/)
2. Set **Group by** to **Due date**. The sections give way to **Today**, **Tomorrow**, the later days and **No date**; switch back to **Section** whenever you plan. [Group by](/docs/group-and-order/#group-by)
3. Set **Order by** to **Priority**, then open **More options** and choose **Descending (p1 first)**: the most important task comes first in each day. Ascending, the default, puts P4 first. [Order by](/docs/group-and-order/#order-by)
4. At the top of the panel, choose **Detailed**. Each row gets a second line with the date, the priority as P1 or P2, the estimate and the labels, so nothing hides in a column at the edge. [For one view, project or label](/docs/row-layouts/#for-one-view-project-or-label)
5. Give the project a field of its own: open its **⋯** menu and choose **Fields…**, or press <kbd>Shift</kbd> + <kbd>F</kbd>. Type a name, pick a type, such as **Choice** with Blog, Newsletter and Social, one per line, and select **Add field**. [Define the fields of a project](/docs/custom-fields/#define-the-fields-of-a-project)
6. Open a task and fill in its value under **Fields** in the task panel. The value appears on the row, *Channel Newsletter*, in both layouts; a row shows up to three. [See values on rows, cards and columns](/docs/custom-fields/#see-values-on-rows-cards-and-columns)

## A column for each field

On a wide screen, **Columns** above the tasks gives each field a column of its own, read-only, next to the rows; you edit the values in the task panel. That choice is remembered per project on that device. A field also works in a filter: `channel = "Newsletter"` lists every newsletter task, and `no channel` the ones nobody has decided yet. [Filter by a field](/docs/custom-fields/#filter-by-a-field)

## Good to know

- Grouping, order and row layout are kept for each project and label and sync to your devices. In a shared project they are yours alone. [Kept for each project and label](/docs/group-and-order/#kept-for-each-project-and-label)
- Order by offers Number and Date fields, so a *Cost* or *Go-live* field can sort a list; a Choice field like Channel cannot. [Order by](/docs/group-and-order/#order-by)
- Dragging a task while another order is shown switches the page back to **Manual order**, and keeps the grouping. [Drag while another order is shown](/docs/group-and-order/#drag-while-another-order-is-shown)
- Too much on a detailed row? **Show on rows**, lower in the same panel, turns off any property for that page only, the estimate or the labels say. [Choose what rows show](/docs/row-layouts/#choose-what-rows-show)
- **Settings › Appearance › Theme and density › Task rows** sets the layout for every list without its own choice. [For every list](/docs/row-layouts/#for-every-list)

## Next level

<!-- no-claim -->
When a view is right for the week, stop rebuilding it by hand. The next lesson, [Let rules do the routine](/learn/go-further/automations/), lets OpenTodo add the follow-up tasks for you.
