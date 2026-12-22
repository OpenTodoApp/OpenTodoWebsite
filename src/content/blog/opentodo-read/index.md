---
title: "OpenTodo Read is a separate app"
summary: "I made a reader for the sites, blogs and newsletters I follow. It is an app of its own: nothing changes in OpenTodo, and you can connect the two if you want."
publishedAt: 2026-12-22
author: raffaele
category: news
tags: [ownership]
---
<!-- no-claim -->
First of all, don't worry: this is not a new feature of OpenTodo. I promised that OpenTodo would stay focused on what it is for, and it does. There is no feed in your task list, and there won't be.

[OpenTodo Read](https://read.open-todo.app) is another app. You install it on its own, and if you never do, nothing changes for you.

## Why I made it

I follow too many sites. Every time I opened my reader it was full. I felt overwhelmed, picked something more or less at random, and closed it. A week later I couldn't find what I had read.

I wanted a reader where I can see everything, and that remembers what mattered to me.

<figure>
<video controls muted playsinline preload="none" poster="/media/blog/opentodo-read/tour-poster.jpg" width="1280" height="720">
<source src="/media/blog/opentodo-read/tour.mp4" type="video/mp4">
</video>
<figcaption>A tour of OpenTodo Read 0.4: the list of everything that came in, an article with two sentences highlighted, a watcher that follows one street across the sources, a recipe put off until the weekend, the page called Today, a search in what was kept, a route from one kept article to the next, and the same app on a phone. 57 seconds, no sound. The articles are made up, the app is real.</figcaption>
</figure>

You follow sites, blogs and newsletters, and everything they publish is in one list, newest first. You read an article, put it off until the weekend, or keep it with your highlights and notes. What you keep stays on your server, and you can find it again months later.

None of this needs an AI. If you want one, you bring your own key or a model on your own machine.

The rest is as in OpenTodo: your server, one container, open source, no telemetry.

## If you want, connect them

You can link the two in Read's settings. I put a recipe off until Saturday, and it is a task in OpenTodo, due on Saturday. When I tick it there, it is read in Read. When I read it first, the task is done.

You choose what goes across, and it is off until you set it up. The steps are in Learn: [What you want to read, among your tasks](/learn/ideas/articles-to-read/).

## It is early

Read is a young project. The first version came out this week, and things still move around from one version to the next. Podcasts are basic, a site without a feed can't be followed, and there is no iPhone app. If you are happy with a complete RSS app, keep it for now.

I still hope you'll try it:

- **Have a look:** the [demo](https://demo-read.open-todo.app) needs no installation.
- **Read more:** the [longer post](https://read.open-todo.app/blog/opentodo-stays-a-task-manager/) on Read's own site says what it does, what is missing and how to run it.
- **Tell me what doesn't work:** on [Discord](https://discord.gg/mmSsuCRduD) or in the [issues on GitHub](https://github.com/OpenTodoApp/OpenTodoRead/issues). At this stage that helps me more than anything else.
