---
title: "Read 0.10: a library, and a place for podcasts"
summary: "Every article is in one place now, also the ones you only opened, and podcasts have their own pages with covers. Routes are gone."
publishedAt: 2026-12-28T06:08:00Z
author: raffaele
category: read
---

<!-- no-claim -->
**Before you update, make a backup.** 0.9.0 can't open data that 0.10.0 has opened, so without a backup you can't go back:

```sh
docker exec read /opentodoread backup
```

<!-- no-claim -->
`read` is the name of the container. The backup is in `/data/backups`.

## The library

Every now and then I had the feeling of losing articles in Read. If you opened one and closed it after two lines, it counted as read and left every list. What you put off was in one place, what you kept in another, and each had its own search.

Now there is [one library](https://read.open-todo.app/docs/guide/library/) instead of Later and Memory. It has all the articles, also the ones you skipped or never opened, and one search for everything.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-10/library-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-10/library-light.webp" width="1600" height="1125" loading="lazy" alt="The library on Recent, by the day: each article says Started, Read, To read or Skipped, and the menu of the first one is open with To read, Read, Never opened and Keep" />
  </picture>
  <figcaption>The library. The articles are made up, the app is real.</figcaption>
</figure>

If you don't remember where an article went, look under **Recent**: it has everything you touched, the last one first. At the end of each row you see where the article is, and you can press it to change that.

Opening an article doesn't mark it as read any more. It is **Started** until you get to the end, or until you say that you have read it.

<!-- no-claim -->
What you kept is still there, with its highlights, notes and categories. You find it under **Kept**.

## Podcasts

Podcasts were mixed with the articles, but you don't get through an episode like you get through an article. So they have [their own place](https://read.open-todo.app/docs/guide/listen/) now, where Listen was. The episodes are not in Today any more, and they don't count as unread articles.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-10/podcasts-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-10/podcasts-light.webp" width="1600" height="1250" loading="lazy" alt="The Podcasts page: a large cover with a lighthouse and the episode left halfway, with 18 minutes left; below it the covers of six podcasts, and the new episodes of today" />
  </picture>
  <figcaption>The episode you left halfway is the first thing you see. I made up these podcasts too.</figcaption>
</figure>

First comes the episode you left halfway, then the podcasts you follow with their covers, and then the new episodes by day. Each podcast has its page with all its episodes, and you can start from the oldest if it tells a story in order.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-10/show-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-10/show-light.webp" width="1600" height="1025" loading="lazy" alt="The page of a podcast: its cover, what it is about, the button Go on, and its episodes, one with a check because it was heard" />
  </picture>
  <figcaption>The page of one podcast.</figcaption>
</figure>

After the update Read loads your podcasts once more to get the covers, so they can take a moment to appear.

## No more routes

I removed the routes. They were an experiment, and in the end they didn't convince me. If you made some, you don't lose them: each one becomes a collection with the same articles in the same order, and what you wrote along the way goes into the notes of the articles.

## Smaller things

- What you pinned in the sidebar opens on all its articles, not only on the unread ones.
- The bar on the phone has four places instead of five.
  <!-- no-claim -->
- On the keyboard, `g` `l` opens the library and `g` `m` what you kept.
- The contents of a book mark the right chapter after you go to one. In 0.9 they marked the one before.
- The version number is not in the sidebar any more. It is in Settings, under About.

<!-- no-claim -->
If you use Read from scripts or with an assistant: the routes are gone from the API, `otr` and MCP too, and the lists give only articles unless you ask for episodes. The [changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.10.0/CHANGELOG.md) has the details.

## What is still missing

- There is no queue for podcasts.
- Read can't sign in to a site by itself. You need the browser extension, one page at a time.
- An article is translated only into the language of the app, English or Italian.
- The apps are not on Google Play or in the App Store yet. The Android app can be downloaded from the [release](https://github.com/OpenTodoApp/OpenTodoRead/releases/tag/v0.10.0).
- One server is for one person.

If you are new here, [this post](/blog/opentodo-read/) says what Read is, and there is a [demo](https://demo-read.open-todo.app). The library changes how you move around in Read, so I'd like to know if you still lose something: write me on [Discord](https://discord.gg/mmSsuCRduD) or open an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues).
