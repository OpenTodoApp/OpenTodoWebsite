---
title: A project you can see at a glance
need: "The launch is a list of forty lines, and I can't tell what is done, what is next and what is waiting."
query: project board with sections
seoTitle: Project board with sections for each phase
description: Split a work project into phases, see it as a board with a column each, and make it sequential so only the next step is ready. With a 19-second clip.
minutes: 8
sources: [/docs/sections-and-boards/, /docs/project-flows/, /docs/templates/]
reuses: { howto: [turn-a-project-into-a-board], guide: [kanban], template: [product-launch] }
clips:
  - name: launch-board
    caption: The launch project switched to a board, a new card moved into Plan, the project made sequential and its first step ticked.
shots:
  - name: board
    caption: The launch as a board, one column per phase, with the later steps marked After Plan.
  - name: steps
    caption: The same project as a list, one step at a time; each waiting step names the one before it.
lastReviewed: 2026-12-02
---
<!-- no-claim -->
A launch, a report or a move to a new system starts as one long list. By the second week nobody can say which part is finished, what comes next or what is waiting for something else. In this lesson the list becomes phases you can see side by side, and the project shows you only the step you can do now.

## What you need

- A work project with ten or more tasks, or a new one started from a template such as Product launch. [Templates from the website](/docs/templates/#templates-from-the-website)
- About ten minutes to sort the tasks into phases.

## Steps

1. Give the project a section for each phase, such as Plan, Build, Announce and After launch, and put each task in its phase. [Turn a project into a board](/learn/library/how-tos/turn-a-project-into-a-board/) shows how. [Add a section](/docs/sections-and-boards/#add-a-section)
2. Press <kbd>V</kbd> at the top of the project, or choose **Board**: each phase becomes a column, with the open tasks counted at the top. [Switch to a board](/docs/sections-and-boards/#switch-to-a-board)
3. New tasks land under **No section**, the first column. Select one and press <kbd>Shift</kbd>+<kbd>→</kbd> to move it into its phase; it goes last in the new column. [Move cards between columns](/docs/sections-and-boards/#move-cards-between-columns)
4. When the phases must happen in order, make the project sequential: press <kbd>Ctrl</kbd>+<kbd>K</kbd>, type `flow`, choose **Set project flow…** and then **Sequential**. [Sequential projects](/docs/project-flows/#sequential-projects)
5. Now only the first open step is ready. The steps after it stay in place, dimmed, with **After** and the name of what they wait for. [Sequential projects](/docs/project-flows/#sequential-projects)
6. Tick the current step: the next one is ready at once, offline too. [Sequential projects](/docs/project-flows/#sequential-projects)

## How the order is read

The steps are the tasks without a section, in order, then each section. A section is one step; to let all the tasks of a phase be done together, set that section's own **Flow…** to Parallel in its heading or column menu. [Sequential projects](/docs/project-flows/#sequential-projects)

## Good to know

- The order is always the list's own order, whatever sort you chose to look at it. [Sequential projects](/docs/project-flows/#sequential-projects)
- Today puts a waiting step that is due into its folded Blocked group until it's its turn, and the filter keyword `available` lists only what you can do now. [Where it shows](/docs/project-flows/#where-it-shows)
- **Flow…** is also in the project's menu, except under Simple lists in How you work, where it appears only once a project has a flow other than Parallel; the command palette offers it in every mode. [Where it shows](/docs/project-flows/#where-it-shows)
- The board or list choice is remembered per project on each device. [Switch to a board](/docs/sections-and-boards/#switch-to-a-board)

## Next level

When the phases have dates, choose **Timeline** at the top of the project: tasks become bars from start to deadline that you drag to reschedule. [A project on a timeline](/docs/project-timeline/#a-project-on-a-timeline)
