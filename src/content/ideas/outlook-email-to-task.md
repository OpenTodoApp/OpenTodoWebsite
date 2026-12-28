---
title: Turn an email into a task from Outlook
trigger: "The client's email says what they need by Friday, and Outlook is where you read it."
query: outlook email to task
seoTitle: Turn Outlook emails into tasks
description: One button on an email in Outlook, on the web, Windows, Mac and your phone, makes it a task that links back to the message.
topic: Work
sources: [/docs/outlook/, /docs/capture/, /docs/filters/]
recipe:
  kind: filter
  line: "origin: outlook & no project"
  shows: Every task saved from Outlook that still waits in your Inbox for a project.
shot:
  name: outlook-task
  caption: A task saved from Outlook. The subject is its title, the sender starts its notes, and Origin reads Outlook, a link back to the email.
lastReviewed: 2026-12-28
---
## Set it up

1. In OpenTodo, open Settings → Capture → Bookmarklet and extension and choose Download next to Outlook. The add-in comes from your own server, not from Microsoft's store. [Install it once](/docs/outlook/#install-it-once)
2. In Outlook, choose My add-ins → Add a custom add-in → Add from file and pick the file. Once covers every Outlook where you use that mailbox. [Install it once](/docs/outlook/#install-it-once)
3. Open an email and choose Add to OpenTodo: the capture screen opens with the subject as the task. Pick a project, type "friday", and save. [Use it](/docs/outlook/#use-it)

## Good to know

- It reads the subject, the sender and the message's id. The email's text goes in only if you tick Add the email text, and the attachments never do. [What it reads](/docs/outlook/#what-it-reads)
- Outlook loads add-ins only from an https address, so your server needs one. [Install it once](/docs/outlook/#install-it-once)
