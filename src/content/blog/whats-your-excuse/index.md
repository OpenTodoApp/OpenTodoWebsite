---
title: "So, what's your excuse?"
summary: "Your tasks can come with you from fifteen apps, and the issues assigned to you in Jira, Trello, GitHub and eleven other trackers can follow you as tasks. A friendly look at the reasons left for not trying OpenTodo."
publishedAt: 2026-12-23
author: raffaele
category: news
---
<!-- no-claim -->
Let me say one thing first: the app you use today is probably a good app. Todoist, Things, TickTick and the others are made by people who care, and many of you are happy with them. This post is not about them being bad.

It's about the reasons people give me for not trying OpenTodo. I hear the same few again and again, and most of them have an answer by now. So, with a smile: what's your excuse? 🙂

## "All my tasks are in another app"

They can come with you. OpenTodo [imports from fifteen task apps](/docs/switch/README/), and each one has a short guide with the export steps, what comes with you and what stays behind:

- [Todoist](/docs/switch/todoist/)
- [TickTick](/docs/switch/ticktick/)
- [Things 3](/docs/switch/things/)
- [OmniFocus](/docs/switch/omnifocus/)
- [Any.do](/docs/switch/anydo/)
- [Microsoft To Do](/docs/switch/microsoft-todo/)
- [Google Tasks](/docs/switch/google-tasks/)
- [Apple Reminders](/docs/switch/apple-reminders/)
- [Vikunja](/docs/switch/vikunja/)
- [Trello](/docs/switch/trello/)
- [Asana](/docs/switch/asana/)
- [Notion](/docs/switch/notion/)
- [Super Productivity](/docs/switch/super-productivity/)
- [Tududi](/docs/switch/tududi/)
- [Linear](/docs/switch/linear/)

Your app isn't in the list? A spreadsheet works too: the [CSV columns](/docs/import/#csv-csv) cover every field a task has, and an [iCalendar file of tasks](/docs/import/#icalendar-ics) from Nextcloud Tasks or Thunderbird is read as it is. Notes from Obsidian, Bear or Evernote [come in as notes](/docs/import/#notes-from-other-apps-markdown-notes-enex).

The list has grown a lot since [0.10.0](/blog/opentodo-0-10-0/), when Trello, Asana and four others arrived. Every guide is honest about the gaps. Some things don't come across, like other people's assignments in [Todoist](/docs/switch/todoist/) or locations in [Apple Reminders](/docs/switch/apple-reminders/), and the guide says so before you start.

## "But what if I don't like it?"

Then you go back, and nothing is lost. An import [shows you a preview](/docs/import-steps/) before it writes anything, and you can [undo the whole import](/docs/import-steps/#undo-an-import) with one click. Your old app keeps everything it had, because exporting from it doesn't remove anything there.

And if you stay for a while and leave later, [your export is one file](/docs/import-export/) with everything you have.

## "My work lives in Jira, Trello and GitHub"

Mine too, partly. You don't have to move it. Connect the tracker and the [issues assigned to you become tasks](/docs/issue-import/) in OpenTodo: GitHub, GitLab, Gitea and Forgejo, Jira, Linear, Trello, Redmine, OpenProject, Nextcloud Deck, Azure DevOps and ClickUp.

They sit in Today next to your other tasks, and they follow the issue: when it is closed there, the task is completed here; when it is renamed, the task is renamed. It only reads. Nothing is ever written back to the tracker, so your team won't notice anything.

There is one thing to know. Importing and connecting are not the same. Trello and Linear can do both: you can bring a board over once, or keep following the cards assigned to you. Asana, for now, is only an [import of a project](/docs/switch/asana/), with no live connection.

## "I plan my days in my calendar"

Good, keep doing that. [Calendar sync](/docs/calendar-sync/) puts your dated tasks into iCloud, Google, Outlook, Fastmail, Nextcloud or any CalDAV calendar, and when you move the event, the task moves. You can also [show your other calendars](/docs/calendar-feeds/) next to your tasks.

## "My notes are in Obsidian"

Keep them there as well. The [Obsidian plugin](/docs/obsidian/) sends a line of a note to OpenTodo as a task that links back to the note, and it can keep a folder of task files in sync both ways.

## "Everything else at home is automated"

Then you probably have Home Assistant or n8n. There is a [Home Assistant integration](/docs/home-assistant/), [n8n nodes](/docs/n8n/), and [webhooks](/docs/webhooks/) for anything else.

<!-- no-claim -->
## Out of excuses?

I'm not trying to win you over from an app you love. If yours works for you, keep it, really. But if you've been curious and one of the reasons above was the one holding you back, maybe it isn't anymore.

<!-- no-claim -->
Have a look around the [demo](https://demo.open-todo.app) first, then [put it on your own server](/get/) and bring your tasks over. And if your app or your tracker is missing, tell me on [Discord](https://discord.gg/mmSsuCRduD) or in an [issue on GitHub](https://github.com/OpenTodoApp/OpenTodo/issues). That's one excuse fewer for the next person. 🙂

<!-- no-claim -->
If you'd like to follow along, [this is what the blog is for](/blog/welcome/).
