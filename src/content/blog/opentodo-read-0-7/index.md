---
title: "Read 0.7: a new Today, and a map of articles"
summary: "Read is quieter now: fewer numbers, more room for the article. There is also a map of everything you follow, and rules are easier to build."
publishedAt: 2026-12-24T22:50:00Z
author: raffaele
category: read
---

<!-- no-claim -->
**Before you update, make a backup.** 0.6.0 can't open data that 0.7.0 has opened, so without a backup you can't go back:

```sh
docker exec read /opentodoread backup
```

<!-- no-claim -->
`read` is the name of the container. The backup is in `/data/backups`.

Now the new things. Read still looked too much like an inbox: numbers everywhere, and an article squeezed into a third of the window. Most of 0.7 is about that.

## Today

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-7/today-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-7/today-light.webp" width="1600" height="1125" loading="lazy" alt="The Today page: a good morning, one large article with its picture and first lines, and four smaller ones below" />
  </picture>
  <figcaption>The new Today page. The articles and their pictures are made up, the app is real.</figcaption>
</figure>

Today is now a page with one large article and a few small ones, without numbers. At the end there is something you once highlighted, a different one every day. If you left an article or an episode halfway, it is at the top.

All the other articles are still there, under Explore, together with your sources, collections and watchers.

## The sidebar

There are five places: Today, Listen, Later, Memory and Explore. Under them you can pin what you want at hand, for example a folder or a source.

Listen is new. It has the podcast episode you left halfway, the new episodes, and today's articles read aloud.

## Reading

An article now takes the whole window, and your notes are beside the words you highlighted. If you liked the list next to the article, press `]` and it comes back.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-7/article-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-7/article-light.webp" width="1600" height="900" loading="lazy" alt="An article on the whole window, with one sentence highlighted in yellow and a note beside it in the margin" />
  </picture>
  <figcaption>A note, next to the sentence it is about.</figcaption>
</figure>

## The galaxy

This one is an experiment, like the routes. It is a map of the articles you follow and keep: the ones that say similar things are close to each other, also when they come from different sources or are in different languages. You can zoom, search it, or mark a whole group as read.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-7/galaxy-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-7/galaxy-light.webp" width="1600" height="1000" loading="lazy" alt="The galaxy: coloured groups of dots named Concert, Train, Bicycle, Recipe, Heat pump, Garden, Telescope, Ocean and SQLite, and the list of themes on the right" />
  </picture>
  <figcaption>The galaxy with about 200 made-up articles. A dot with a ring is an article in the memory.</figcaption>
</figure>

It doesn't use an AI provider, and nothing leaves your server. The names of the groups come from the titles, so some are not great, and some groups have no name.

## Rules

You build a [rule](https://read.open-todo.app/docs/guide/rules/) with blocks now: when an article has this, do that. Besides words you can use the source, the folder, the length, and whether it is an article, a podcast or a newsletter. Next to it you see which articles of the last 30 days it would have taken. You can also pause a rule. The rules you already have stay as they are.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-7/rules-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-7/rules-light.webp" width="1540" height="1470" loading="lazy" alt="A new rule: when an article arrives with cycle lane or tram in the title, then put it off until the weekend. Beside it, the two articles it would have taken" />
  </picture>
  <figcaption>A rule that keeps cycle lanes and trams for the weekend.</figcaption>
</figure>

## Smaller things

- On a computer you can drag an article onto the sidebar to put it off or to file it in a collection or in the memory.
- Later now shows everything you put off. Before, an article you had already opened didn't appear there. The missing ones come back when you update.
- If you use AI to choose the articles of Today, you can try your instructions on today's articles before you save them.
- You can change your name, your email address and your picture.
- You can choose the accent colour.
  <!-- no-claim -->
- The settings are easier to follow, and the test notification says if it really arrived.

The [changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.7.0/CHANGELOG.md) has everything.

## What is still missing

- There is no queue for podcasts.
- It can't translate an article.
- Read can't sign in to a site, so what is behind a paywall stays there.
- The apps are not on Google Play or in the App Store yet. The Android app can be downloaded from the [release](https://github.com/OpenTodoApp/OpenTodoRead/releases/tag/v0.7.0).
- One server is for one person.

If you are new here, [this post](/blog/opentodo-read/) says what Read is, and there is a [demo](https://demo-read.open-todo.app). A lot has moved in this version, so I'd like to know if you find your way: write me on [Discord](https://discord.gg/mmSsuCRduD) or open an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues).
