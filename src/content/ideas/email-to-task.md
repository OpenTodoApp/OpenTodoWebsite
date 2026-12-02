---
title: Forward an email, get a task
trigger: "The venue wrote with two dates, and the email is already sinking under twenty newer ones."
query: forward email to task list
seoTitle: Forward emails to your task list
description: Forward a message to your own OpenTodo address and it becomes an Inbox task, with the subject as its title and the message in its notes.
topic: Work
sources: [/docs/email/, /docs/filters/, /docs/saved-views/]
recipe:
  kind: filter
  line: "origin: email & no project"
  shows: Every task made from an email that is still in your Inbox, waiting to be filed.
shot:
  name: email-task
  caption: A task made from an email. The subject is its title, the message is in its notes, and Origin reads Email.
lastReviewed: 2026-12-02
---
## Set it up

1. Ask whoever runs your server to connect a mailbox: the feature is off until they do, and the steps are in the docs. [Operator setup](/docs/email/#operator-setup)
2. Open Settings → Capture → Email to task, turn it on and save the secret address in your contacts. [How it works](/docs/email/#how-it-works)
3. Forward a message to it. Within a minute it is an Inbox task: the subject as the title, the message as notes, no date or project yet. [What the task looks like](/docs/email/#what-the-task-looks-like)

## Good to know

- Attachments are not stored, only listed in the notes, and `#project` or dates in the subject are not read yet. [What the task looks like](/docs/email/#what-the-task-looks-like)
- The address is the key: anyone who has it can add tasks, so make a new one in Settings if it leaks. [Protection](/docs/email/#protection)
