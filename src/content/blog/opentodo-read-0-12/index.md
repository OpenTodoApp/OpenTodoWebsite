---
title: "Read 0.12: prices, edits and new sites"
summary: "Read tells you when a price or a page changes, shows what was edited in an article, and finds new sites on the web. The same news comes once, and lists look better."
publishedAt: 2026-12-30T09:06:00Z
author: raffaele
category: read
---

<!-- no-claim -->
**Before you update, make a backup.** 0.11.0 can't open data that 0.12.0 has opened, so without a backup you can't go back:

```sh
docker exec read /opentodoread backup
```

<!-- no-claim -->
`read` is the name of the container. The backup is in `/data/backups`.

<!-- no-claim -->
This is a big release. I'll go through the things you will notice first, and there is a list of the rest at the end.

## Lists

<!-- no-claim -->
If you follow a few newspapers, you know how it goes: the same news comes five times, with five titles. Now a list shows it once. **+2 sources** opens the other articles under it, and when you read one, the others don't stay unread. Read finds them by their titles and texts, on your server and without AI. Sometimes it gets it wrong, and you can turn it off in **Settings › Appearance**.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-12/list-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-12/list-light.webp" width="1600" height="900" loading="lazy" alt="The folder City: the news on Harbour Street is on one row, with the articles of two other sources open under it; every row has the same buttons, and some have a picture" />
  </picture>
  <figcaption>One piece of news from three sources. The articles are made up, the app is real.</figcaption>
</figure>

Lists have pictures now and are divided by day. The buttons for read, later, keep and skip are always there, in the same order, on every article and episode. Before, you had to go over a row with the mouse to see them.

You can also [choose many articles](https://read.open-todo.app/docs/guide/deciding/) and decide on all of them together, or on a whole list. One **Undo** takes it back.

## When a page changes

<!-- no-claim -->
Some things you want to know about don't have a feed: the price of a lamp, a "Sold out", the terms of a service. Write the address of the page in **Add a source** and choose what to watch: the price, the whole page, or only the piece with some words.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-12/price-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-12/price-light.webp" width="1280" height="1440" loading="lazy" alt="The Add a source window for the page of a lamp: What to watch, with the price of 49 euros chosen, the whole page, or words on the page" />
  </picture>
  <figcaption>Next to each choice you see what the page says now.</figcaption>
</figure>

<!-- no-claim -->
When it changes you get an article, such as "€49 → €39". Read looks every three hours. It doesn't work everywhere: some shops don't answer to servers, and pages that need a sign-in or that are made only by scripts can't be watched.

Articles change too, after they come out. If one was edited, there is a line under its title, and it opens the paragraphs that are different.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-12/edited-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-12/edited-light.webp" width="1280" height="1140" loading="lazy" alt="An article with the line Edited today open under its title: in the paragraph the word six is struck through and nine is underlined" />
  </picture>
  <figcaption>The work on the bridge takes longer than they said yesterday.</figcaption>
</figure>

## New sites

Until now you had to know the address of a site to follow it. In [Explore](https://read.open-todo.app/docs/guide/explore/) you can now write a subject, and Read looks on the web for sites that write about it, that still publish, and that you can follow.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-12/find-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-12/find-light.webp" width="1600" height="1000" loading="lazy" alt="Explore after a search for stars: four sites, each with what it is about, how often it writes and the button Follow" />
  </picture>
  <figcaption>You can look at the latest articles of a site before you follow it.</figcaption>
</figure>

<!-- no-claim -->
For this you need your own search engine. Tavily gives you a free key without a card, Brave and Exa work too, and so does your own SearXNG. Without one, the rest of Read works as before.

With the same engine, a [watcher](https://read.open-todo.app/docs/guide/watchers/) can follow a subject on the whole web and not only in your sources. It searches three times a day.

## Reading

<!-- no-claim -->
You can read an article in pages, like a book, instead of scrolling it. On a wide window you see two pages side by side, and on the phone you swipe. It's in the **Aa** menu, where you can now also choose the typeface and the space between the lines.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-12/pages-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-12/pages-light.webp" width="1600" height="950" loading="lazy" alt="An article in two pages side by side, with the number of the pages and two arrows at the bottom" />
  </picture>
  <figcaption>Pages 1 and 2 of 4.</figcaption>
</figure>

## Podcasts

In [the post on 0.10](/blog/opentodo-read-0-10/) I wrote that there was no queue for podcasts. Now there is one: it's called **Up next**, and you can put articles in it too, which are read aloud. If you have half an hour, press **30 min** and Read fills it with episodes that fit.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-12/queue-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-12/queue-light.webp" width="1600" height="1025" loading="lazy" alt="Up next, with three episodes and an article in a row, and the buttons 15, 30 and 60 minutes at the bottom" />
  </picture>
  <figcaption>You change the order by dragging.</figcaption>
</figure>

## The rest

<!-- no-claim -->
- What you keep can go to Notion by itself, to a folder on Nextcloud or a NAS, or to an address of yours. The [guide](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.12.0/docs/guide/services.md) says how.
  <!-- no-claim -->
- You can get a notification for each new article of a source. It's off until you turn it on.
- Read can bring in the whole archive of a blog, if the site still gives the old articles.
- Articles are translated into more than thirty languages, not only into the language of the app.
- Read speaks Ukrainian, thanks to [Oleksandr](https://github.com/kryvets), and Russian. No native speaker has checked the Russian yet, so tell me what sounds wrong.
- With your mailbox connected, you can make an address only for newsletters. Whoever writes to it is followed by itself.
- You can drop a Word document or a picture on Read, or paste a text.
  <!-- no-claim -->
- You can change every key in **Settings › Keyboard**.
- If you don't want the five of today, turn them off, and Read opens on everything unread.

<!-- no-claim -->
Many fixes are by [giba0](https://github.com/giba0), and the cards in the lists are by [winslowb](https://github.com/winslowb). Thank you! The [changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.12.0/CHANGELOG.md) has everything.

## If you copy your backups elsewhere

<!-- no-claim -->
The files of your books and PDFs are not inside the backup any more, because they made each one bigger. They are in `originals/`, next to the backups. So copy the whole folder, not only the latest archive.

## What I haven't tried

<!-- no-claim -->
- Notion with a real account. I tested it against a copy that behaves as its documentation says.
- The search with a real key of Tavily, Brave or Exa. With SearXNG it works.
  <!-- no-claim -->
- Notifications in the Android app on a real phone. They need version 0.12.0 of the app, which you find in the [release](https://github.com/OpenTodoApp/OpenTodoRead/releases/tag/v0.12.0), and they come about every 15 minutes. The iPhone app doesn't have them yet, because this version of it is not out.

If you try one of these, tell me how it went, on [Discord](https://discord.gg/mmSsuCRduD) or in an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues). If you are new here, [this post](/blog/opentodo-read/) says what Read is, and there is a [demo](https://demo-read.open-todo.app).
