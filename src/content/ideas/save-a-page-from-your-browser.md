---
title: Save a web page as a task from your browser
trigger: "You find the recipe for Saturday, and by Saturday it is lost in your tabs."
query: save web page as task
seoTitle: Save web pages as tasks with a browser extension
description: "The OpenTodo button in Chrome, Edge, Brave or Firefox turns the page you are on into a task, with its day and project typed in one line."
topic: Connected
sources: [/docs/capture/, /docs/quick-add/]
feature: /docs/capture/
recipe:
  kind: quick-add
  line: "Pastéis de nata at home saturday #Cooking"
  shows: The page's title becomes a task in Cooking, due on Saturday, with the recipe's address as where it came from.
shot:
  name: saved-page
  caption: The OpenTodo button on a recipe page. The line starts with the page's title, "saturday #Cooking" shows as Sat 8 Mar and Cooking, and the page is kept under From.
lastReviewed: 2026-12-29
---
## Set it up

1. Install OpenTodo Capture from the [Chrome Web Store](https://chromewebstore.google.com/detail/opentodo-capture/aohlkamgjanbbmkobfhhemdbliadlned) (also for Edge, Brave and other Chromium browsers) or [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/opentodo-capture/). Settings → Capture in OpenTodo links to both. [Browser extension](/docs/capture/#browser-extension)
2. The first time, enter the address of your OpenTodo. [Browser extension](/docs/capture/#browser-extension)
3. On a page you want to keep, press the OpenTodo button (or Alt+Shift+O). The line starts with the page's title: add "saturday #Cooking" and save. [Quick add](/docs/quick-add/)

## Good to know

- By default Save opens your server's capture screen to check the task first. With an API token in the extension's options, Quick save adds it at once and shows what it understood as you type. [Browser extension](/docs/capture/#browser-extension)
- The task remembers the page it came from: the row shows the site's name, and the link opens the page. [Where a task came from](/docs/capture/#where-a-task-came-from)
- In Firefox, OpenTodo can also sit in the sidebar, beside the page you are reading. [Browser extension](/docs/capture/#browser-extension)
- The extension talks only to your own server, and only when you use it. [Browser extension](/docs/capture/#browser-extension)
