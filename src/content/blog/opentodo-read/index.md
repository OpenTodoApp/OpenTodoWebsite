---
title: "OpenTodo Read, a new RSS reader"
summary: "A new app next to OpenTodo, for reading the sites, blogs and newsletters you follow. OpenTodo itself doesn't change, and you can connect the two if you want."
publishedAt: 2026-12-22
updatedAt: 2026-12-24
author: raffaele
category: read
tags: [ownership]
---
First of all, don't worry: this is not a new feature of OpenTodo. I promised that OpenTodo would stay a task manager, and it does. I won't put feeds in it.

[OpenTodo Read](https://read.open-todo.app) is a separate app. If you don't install it, nothing changes for you. If you use both, you can connect them, and I explain how below.

## Why

I follow too much. Every time I opened my feed reader it was full, I felt overwhelmed, I picked something more or less at random and closed it. A week later I couldn't find what I had read.

I wanted to see everything, have some help with where to start, and be able to find things again later.

## What it does

<figure>
<video controls muted playsinline preload="none" poster="/media/blog/opentodo-read/tour-poster.jpg" width="1280" height="720">
<source src="/media/blog/opentodo-read/tour.mp4" type="video/mp4">
</video>
<figcaption>A tour of OpenTodo Read 0.4: the list of everything that came in, an article with two sentences highlighted, a watcher that follows one street across the sources, a recipe put off until the weekend, the page called Today, a search in what was kept, a route from one kept article to the next, and the same app on a phone. 57 seconds, no sound. The articles are made up, the app is real.</figcaption>
</figure>

<!-- no-claim -->
It is a normal feed reader to begin with. You follow sites, blogs and newsletters, you put them in folders, and everything they publish is there, newest first. You can import an OPML file from another reader.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read/all-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read/all-light.webp" width="1600" height="1000" loading="lazy" alt="OpenTodo Read with the folders on the left, the list of everything that came in, newest first, in the middle, and an open article on the right" />
  </picture>
  <figcaption>Everything that came in, newest first. The articles in these pictures are made up, the app is real.</figcaption>
</figure>

It works without AI. You can connect one if you want, and I come to that later.

**Full text.** When a feed gives you only the first lines, Read gets the rest from the article's page and shows it in the same place.

**Later, collections and rules.** From the list you can put an article off until tonight or the weekend, put it in a collection, or skip it. If you always do the same thing with some articles, you can write a rule for it.

**Memory.** You can keep an article, with highlights and notes. The text is saved on your server, so you still have it if the site takes it down.

**Search.** It also searches by meaning, so you don't need to remember the exact words. When you open an article close to one you kept, Read tells you.

**Watchers.** You give it a word, for example a product or the name of your street, and it collects the new articles that have it, from all your sources.

**Today.** This is the first page you see. It suggests five articles to start with and says why it picked them, for example because several of your sources write about the same thing, or because you kept something similar. All the others are under Everything and in their folders.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read/five-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read/five-light.webp" width="1600" height="1092" loading="lazy" alt="Your five of today, each with a word on why it is there, and beside them how they were chosen from 29 articles, the next three in line and what is still to read" />
  </picture>
  <figcaption>The Today page. On the right, how the five were picked and what else there is to read.</figcaption>
</figure>

**Routes.** This one is an experiment. You write a question and put the articles you kept in a line under it, in the order you want. If an article contradicts the others, the line bends ([here is an example](https://read.open-todo.app/learn/a-decision-that-takes-months/)). I don't know if it is useful to anyone else, so tell me.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read/route-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read/route-light.webp" width="1520" height="1200" loading="lazy" alt="A route called: Is a heat pump right for an old house? Three kept articles on a line that bends at the second one, and three more offered at the end" />
  </picture>
  <figcaption>A route with three articles. The second one contradicts the first.</figcaption>
</figure>

**AI, if you want it.** You use your own key or a model on your own machine. It can write a summary of an article:

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read/ai-summary-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read/ai-summary-light.webp" width="1600" height="1231" loading="lazy" alt="An open article on three winters with a heat pump, with its summary above the text: one sentence and four points, and buttons to copy it" />
  </picture>
  <figcaption>A summary, above the article.</figcaption>
</figure>

You can also ask what you know about something, and it answers from the articles you kept, with your notes, and says which article each thing comes from:

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read/ai-know-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read/ai-know-light.webp" width="1600" height="1158" loading="lazy" alt="The answer to what I know about heat pumps: two short paragraphs with numbers that lead to the five kept articles listed below, beside the highlights and notes" />
  </picture>
  <figcaption>What I know about heat pumps. The numbers are the kept articles. Claude wrote the answers in these two pictures, from the prompts Read sends.</figcaption>
</figure>

<!-- no-claim -->
There is also an API, a command line tool and an MCP server.

Like OpenTodo, it is open source, it runs on your server in one container, and it has no telemetry.

## If you use OpenTodo

You can connect the two in Read's settings. It is off by default. If I put a recipe off until Saturday, I get a task in OpenTodo due on Saturday. If I tick the task, the article is marked as read in Read, and if I read the article, the task is completed.

You choose which articles become tasks: the ones you put off for later, the ones suggested for today, the ones you keep, or only the ones you send by hand. The steps are on this page: [Turn articles to read into tasks](/learn/ideas/articles-to-read/).

## What is missing

This is an early project. The first version came out this week and 0.4 came out today, 22 December, so expect things to change. If you use a complete RSS app now, this is what you would miss:

- Podcasts are basic. You can follow one and play an episode, but it doesn't remember where you stopped and there is no queue.
- There is no text to speech.
- It can't follow a site that has no feed.
  <!-- no-claim -->
- You can't use it with other reader apps, because it only has its own API.
- On a phone you use it in the browser. The Android app has no signed release yet, and there is no iPhone app.
- One server is for one person.

**Update, 24 December:** some of this is no longer missing. Since 0.5.0 Read follows sites that have no feed, podcasts go on from where you stopped, and RSS apps that work with FreshRSS can connect to it. The rest is in [Read's changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/main/CHANGELOG.md).

I use it with Docker. There are [templates for many other platforms](https://read.open-todo.app/run/install/), but I haven't tried most of them on the real platform.

## Try it

I hope you'll test it. There is a [demo](https://demo-read.open-todo.app), and to run it on your server:

```sh
docker run -d --name read --restart unless-stopped \
  -p 8082:8080 -v read:/data \
  ghcr.io/opentodoapp/opentodoread
```

Open port 8082 and type the setup code you find in `docker logs read`.

<!-- no-claim -->
If you already run Read, make a backup before you update to 0.4 (`otr backup`). Saved articles move into the memory, and you can only go back with a backup from before. If you have scripts, `otr save` is now `otr keep`, and the MCP tool `save_articles` is now `keep_articles`.

If something doesn't work, or you miss something, write me on [Discord](https://discord.gg/mmSsuCRduD) or open an [issue on GitHub](https://github.com/OpenTodoApp/OpenTodoRead/issues).
