---
title: A task when the washing machine finishes
trigger: "The wash finishes, nobody hears the beep, and the laundry sits damp until evening."
query: home assistant washing machine
seoTitle: Washing machine done? A task to hang it up
description: With the Home Assistant integration, the washer finishing adds a task to hang the laundry to your Home project, due today.
topic: Connected
sources: [/docs/home-assistant/]
shot:
  name: laundry
  caption: The task Home Assistant adds, in the Home project, due today with priority 2.
lastReviewed: 2026-12-02
---
## Set it up

1. Install the OpenTodo integration in Home Assistant and connect it with a Full access token from Settings → Integrations → API tokens. [Connect it](/docs/home-assistant/#connect-it)
2. In Home Assistant, add an automation that runs when your washer's status turns to `finished` and calls `opentodo.add_task` with the text `Hang the laundry today p2 #Home`. [Automation examples](/docs/home-assistant/#automation-examples)
3. Home Assistant creates the task through OpenTodo's API. The text is read like quick add, so it lands in Home, due today, with priority 2. [To-do lists](/docs/home-assistant/#to-do-lists)

## Good to know

- You need a sensor in Home Assistant that reports when the washer finishes; OpenTodo only receives the task. [Home Assistant](/docs/home-assistant/)
- Ticking the task fires `opentodo_task_completed` in Home Assistant, for a second automation if you want one. [Events](/docs/home-assistant/#events)
