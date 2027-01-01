---
title: "Read 0.13: finding things again"
summary: "The library can be narrowed by source, collection and month, categories and collections are one thing now, and Today helps you when you come back after some days away."
publishedAt: 2027-01-01T10:21:00Z
author: raffaele
category: read
---

<!-- no-claim -->
**Before you update, make a backup.** 0.12.0 can't open data that 0.13.0 has opened, so without a backup you can't go back:

```sh
docker exec read /opentodoread backup
```

<!-- no-claim -->
`read` is the name of the container. The backup is in `/data/backups`.

## The library

If you follow many sources, you soon have thousands of articles. The search helps if you remember a word. If you only remember that it was on that cooking blog, around October, it doesn't.

Now you can narrow [the library](https://read.open-todo.app/docs/guide/library/) by source, by collection and by date, also while you search. With the date you go to a month, and the list starts there.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-13/library-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-13/library-light.webp" width="1600" height="938" loading="lazy" alt="The library on Never opened, with one line for each article, and the Date menu open on the months that have articles" />
  </picture>
  <figcaption>The months that have articles. I made up the articles, the app is real.</figcaption>
</figure>

<!-- no-claim -->
On a computer each article takes one line, so you see many more at once. If you liked the rows with pictures, turn off **One line each** behind the three dots.

There is also only one search now. If you search from a folder or a source, the library opens on that folder or source.

## Collections

<!-- no-claim -->
Until now there were collections for the articles to read, and categories for the ones you kept. I had to explain the difference in the guide, and that was a bad sign. Now there are only [collections](https://read.open-todo.app/docs/guide/collections/).

<!-- no-claim -->
Your categories become collections by themselves when you update, with everything that was in them. If a category and a collection had the same name, they become one. A collection can be inside another, and the outer one shows the articles of both.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-13/collection-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-13/collection-light.webp" width="1600" height="938" loading="lazy" alt="The collection Home with the articles of the two collections inside it, Cooking and Heating" />
  </picture>
  <figcaption>Home has two collections inside, Cooking and Heating.</figcaption>
</figure>

<!-- no-claim -->
If you already shared a collection as a feed, what was in the category with the same name doesn't go into it by itself. Turn the feed off and on again if you want that.

## After some days away

<!-- no-claim -->
You come back from a week of holidays, and there are hundreds of new articles. If you were away for more than three days, [Today](https://read.open-todo.app/docs/guide/five/) looks at all those days and not only at the last three. It starts from the news that many of your sources wrote about, and from the sources that seldom write.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-13/back-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-13/back-light.webp" width="1600" height="1125" loading="lazy" alt="Today after nine days away: Welcome back, Robin, what mattered in the last 9 days, with a large article and four smaller ones" />
  </picture>
  <figcaption>Back after nine days.</figcaption>
</figure>

<!-- no-claim -->
Everything else is still there. If you don't want to go through it, press **Skip the rest** at the end of the page: it leaves alone what you put off, started or kept. You can undo it, and the search still finds the skipped articles. If you don't like any of this, turn it off in **Settings › Appearance**.

## The Galaxy

<!-- no-claim -->
The [Galaxy](https://read.open-todo.app/docs/guide/galaxy/), the map of your articles by subject, is back in the sidebar, under the library. On a phone you open it from the strip of stars at the top of the library.

## Fixes

- Some articles you had read came back as new. It happened with feeds of more than 500 articles, or with dates that Read didn't understand.
- One broken feed or page could stop the whole server. Now only that source stops, and it says so.
- A feed that gave its articles new names at every fetch slowly filled the disk. Now there is a limit for each source.
- If Notion or your folder refused one article, the ones after it waited too. Now they go on.
- Read is faster if you have many sources. With 200 sources and 70,000 articles, **Later** opens almost at once, where it took a third of a second.
- A folder of podcasts opened an empty list if one of its podcasts had no episode yet. The fix is by [giba0](https://github.com/giba0), thank you!

<!-- no-claim -->
The [changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.13.0/CHANGELOG.md) has the rest, also for scripts and agents. There is no new iPhone app with this version.

If you still lose an article, tell me what you remembered about it, on [Discord](https://discord.gg/mmSsuCRduD) or in an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues). If you are new here, [this post](/blog/opentodo-read/) says what Read is, and there is a [demo](https://demo-read.open-todo.app).
