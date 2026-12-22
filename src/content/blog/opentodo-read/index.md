---
title: "OpenTodo Read, a reader for RSS feeds and newsletters"
summary: "A new app next to OpenTodo, for reading the sites, blogs and newsletters you follow. OpenTodo itself doesn't change, and you can connect the two if you want."
publishedAt: 2026-12-22
author: raffaele
category: news
tags: [ownership]
---
<!-- no-claim -->
Don't worry, this is not a new feature of OpenTodo. I said OpenTodo would stay a task manager, and I'm not putting an RSS reader inside it.

[OpenTodo Read](https://read.open-todo.app) is another app with its own installation. If you don't install it, you won't notice it exists.

## Why another app

I follow too many sites. I would open my reader, find a long list of unread articles, click on one or two more or less at random and close it again. And when I wanted to go back to something I had read a week before, I couldn't find it.

<figure>
<video controls muted playsinline preload="none" poster="/media/blog/opentodo-read/tour-poster.jpg" width="1280" height="720">
<source src="/media/blog/opentodo-read/tour.mp4" type="video/mp4">
</video>
<figcaption>A tour of OpenTodo Read 0.4: the list of everything that came in, an article with two sentences highlighted, a watcher that follows one street across the sources, a recipe put off until the weekend, the page called Today, a search in what was kept, a route from one kept article to the next, and the same app on a phone. 57 seconds, no sound. The articles are made up, the app is real.</figcaption>
</figure>

Read shows everything your sites, blogs and newsletters publish in one list, newest first. You can put an article off until the weekend, or keep it with your highlights and notes. The text of what you keep is saved on your server, so you can search it later even if the site has removed it.

It works without AI. If you want summaries or answers from your articles, you can add your own key or a model running on your machine.

Like OpenTodo, it is open source, runs as one container on your server and has no telemetry.

## Connecting it to OpenTodo

This is optional, and you turn it on in Read's settings. If I put a recipe off until Saturday, I get a task in OpenTodo due on Saturday. If I tick the task, the article is marked as read in Read, and if I read the article, the task is completed.

The steps are on this page: [Turn articles to read into tasks](/learn/ideas/articles-to-read/).

## What is missing

The first version came out this week, so expect bugs and changes. You can play podcasts, but Read doesn't remember where you stopped. It can't follow a site that has no feed. There is no iPhone app. If you already have an RSS app you like, Read will not replace it today.

If you want to try it anyway, there is a [demo](https://demo-read.open-todo.app), and the [longer post on Read's site](https://read.open-todo.app/blog/opentodo-stays-a-task-manager/) explains how to install it. When something doesn't work, please tell me on [Discord](https://discord.gg/mmSsuCRduD) or open an [issue on GitHub](https://github.com/OpenTodoApp/OpenTodoRead/issues).
