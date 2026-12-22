---
title: Turn articles to read into tasks
trigger: "You save an article for the weekend, and at the weekend you have forgotten it."
query: read later list with due dates
seoTitle: A read later list among your tasks
description: Link OpenTodo Read, a separate app, and an article you put off until Saturday becomes a task due on Saturday. Tick it, and it is read.
topic: Connected
sources: [/docs/settings-data/, /docs/projects/]
shot:
  name: reading
  caption: A Reading project with the articles put off in OpenTodo Read, each due on the day it was put off to.
lastReviewed: 2026-12-22
---
## Set it up

1. In OpenTodo, open Settings → Integrations → API tokens and make a token with Full access for Read. [Integrations](/docs/settings-data/#integrations)
2. In [OpenTodo Read](https://read.open-todo.app), open Settings → OpenTodo, enter the address of your OpenTodo and the token, and choose **Try and link**. [Read's guide](https://read.open-todo.app/docs/guide/opentodo/)
3. Complete the sentence there: when you put an article off for later, create a task per article, in the [project](/docs/projects/) you choose. The next article you put off until Saturday is a task due on Saturday.

## Good to know

- OpenTodo Read is a separate app with its own installation. You don't need it to use OpenTodo.
- It goes both ways: tick the task and the article is read in Read, within about three minutes; read the article there and the task is done. You can turn off either way.
- If one task per article is too many, choose a digest a day or a week: one task, with the articles as a list to tick.
- If your OpenTodo has an address on your home network, start Read with `OTR_ALLOW_PRIVATE=true`, or it refuses to connect.
