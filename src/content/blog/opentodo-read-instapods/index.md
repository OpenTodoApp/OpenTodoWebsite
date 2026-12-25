---
title: "OpenTodo Read can be hosted on InstaPods"
summary: "If you don't want to run a server yourself, InstaPods can run OpenTodo Read for you, from $3 a month. What you get, what to know before, and what stays the same."
publishedAt: 2026-12-25T13:34:00Z
author: raffaele
category: read
---
Until now, to use [OpenTodo Read](https://read.open-todo.app) you needed a server of your own. Some people have one at home, many don't, and "start a container" is not a nice first step if you only want to read your feeds.

Now you can also have it hosted: InstaPods has [a page for Read](https://instapods.com/apps/opentodo-read/?r=opentodo), and it costs from $3 a month. They already host OpenTodo.

<!-- no-claim -->
That is a referral link: if you use it, InstaPods gives the OpenTodo project a share of what you pay.

## What you get

You get a small Linux server with Read already installed, for you only. These are the details on InstaPods' page today, 25 December 2026:

<!-- no-claim -->
- The $3 plan has 512 MB of memory and 10 GB of disk.
- HTTPS is included, and you can use your own domain.
  <!-- no-claim -->
- There is a backup every day, and the last one is kept.
- You update from the page of your pod (that is what they call the server). It copies your data first, and goes back to the old version if the new one doesn't start.
- You can get into the server with SSH.

## How to start

1. Deploy Read from [its page on InstaPods](https://instapods.com/apps/opentodo-read/?r=opentodo).
2. Wait for the email with the setup code.
3. Open the address of your pod, enter the code and create your account.

<!-- no-claim -->
Then add a site, or import the OPML file from the reader you use now. The [install page](https://read.open-todo.app/run/install/#instapods) also says how to use your own domain.

## Is the small plan enough?

InstaPods tried it with a year of invented articles, 74,988 of them, on Read 0.6.0. The memory reached 390 MB of the 512, plus about 70 MB of swap, and the app kept running. So it fits, but without much room to spare. They haven't tried a bigger library.

If you follow a lot of very busy sites, there is a plan with 2 GB of memory for $7 a month. You can start with the small one and change later.

## Before you decide

<!-- no-claim -->
- Read is young. The first version came out on 21 December, new ones come often, and InstaPods marks it as an early release too.
- One server is for one person. If someone else at home wants Read, they need their own.
  <!-- no-claim -->
- InstaPods keeps only the last daily backup on the $3 plan. Read also makes [its own](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.7.0/docs/backups.md), one a day, and keeps seven, but they are on the same disk, so copy one somewhere else from time to time.
- If you use AI, you still bring your own key, and you pay that provider separately. Read works without it.

## Your own server is still free

<!-- no-claim -->
Nothing changes there. Read is open source, it is the same app in both places, and no feature is only for the hosted one. If you have a server, [run it yourself](https://read.open-todo.app/run/). If you start on InstaPods and want to leave, you can take a backup and restore it on another server.

If you only want to look around first, there is a [demo](https://demo-read.open-todo.app). And if you try the hosted one, tell me how it goes, on [Discord](https://discord.gg/mmSsuCRduD) or in an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues).
