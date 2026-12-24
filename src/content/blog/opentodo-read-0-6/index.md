---
title: "Read 0.6: podcasts to read, articles to hear"
summary: Read also follows sites without a feed now, and works with other RSS apps. What is new in 0.5 and 0.6, and what is still missing.
publishedAt: 2026-12-24T11:00:00Z
author: raffaele
category: read
---

[The post about 0.4](/blog/opentodo-read/) ended with a list of what was missing in Read: podcasts were basic, there was no text to speech, a site without a feed couldn't be followed, and no other reader app could connect to it. Those four are done. Some came with 0.5, which I didn't write about, so this post is about both versions.

As before, Read is a separate app from OpenTodo, and everything here works without AI unless I say otherwise.

## Podcasts

Read now remembers where you stopped in an episode, on all your devices. The player stays at the bottom while you read something else.

Some podcasts publish a transcript. If yours does, Read shows it under the notes, and you can search it, highlight it and keep it like an article. Press a paragraph and the episode plays from there.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-6/podcast-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-6/podcast-light.webp" width="1600" height="1000" loading="lazy" alt="An episode open in Read: what is said, with the names of the speakers and the times, the paragraph being played in green, and the player at the bottom at 1:41" />
  </picture>
  <figcaption>A transcript that follows the sound. The podcast and the articles are made up, the app is real.</figcaption>
</figure>

If there is no transcript, a speech-to-text model can write it. You choose the model: a provider with your key, or a server at home such as whisper.cpp. Before it starts, Read tells you how long the episode is and where the sound goes.

## Listening to an article

<!-- no-claim -->
The headphones above an article [read it aloud](https://read.open-todo.app/docs/guide/deciding/), with the voice of your phone or computer. It works offline, and the text doesn't leave your device. When you go back to reading, you are at the paragraph where you stopped listening.

The voices on some devices are not great. If you want a better one you can connect a text-to-speech service, here too with your key or on a server at home.

## Sites without a feed

Give Read the page where a site lists its news, and it follows that page. You see the articles it found before you follow it, and if it took the wrong part of the page you can choose another ([here is an example](https://read.open-todo.app/learn/a-site-without-a-feed/)).

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-6/nofeed-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-6/nofeed-light.webp" width="1280" height="990" loading="lazy" alt="The window to add a source with the address of a town hall. It says: No feed, Read follows this page, about 3 articles a week. Below, the articles it found" />
  </picture>
  <figcaption>A page with no feed, before following it.</figcaption>
</figure>

It is also better at finding the feed when there is one, and it can follow feeds that ask for a name and a password.

## Other RSS apps

<!-- no-claim -->
If you already have an RSS app you like, you can keep it and [connect it to Read](https://read.open-todo.app/docs/guide/apps/), if it works with FreshRSS or the Google Reader API. What you read or star there changes in Read too. We tried RSS Guard, NewsFlash and FeedFlow, on Linux. I haven't tried any phone app yet, so if you do, tell me how it went.

## Muting a subject

When everyone writes about the same thing, you can [mute it](https://read.open-todo.app/docs/guide/rules/) for a day, a week, a month or always. Before you confirm, you see which articles will leave your lists. Nothing is deleted, and a search still finds them.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-6/mute-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-6/mute-light.webp" width="1280" height="920" loading="lazy" alt="The window to mute a subject: the words Harbour Street, for 1 week, and the two unread articles that will leave the lists" />
  </picture>
  <figcaption>Muting a street for a week.</figcaption>
</figure>

## On a phone

Read now looks like OpenTodo on a phone: large titles, cards with the first lines of the article, and a few buttons instead of a row of small icons. Hold a card to see what you can do with it, and pull a list down to look for new articles. On a computer the layout is the same as before.

## Smaller things

- Any web page can go into the memory, also from a site you don't follow.
  <!-- no-claim -->
- If you have an export from Pocket or Omnivore, you can import it.
- Articles are copied to your device with their images, so you can [read them on a train](https://read.open-todo.app/learn/two-hours-on-a-train/).
- An article opens where you left it.
- You can change the size of the text and the width of the column, and read a list from the oldest.
- In a search, `-word` leaves something out and `"two words"` finds exactly those.
  <!-- no-claim -->
- A [watcher](https://read.open-todo.app/docs/guide/watchers/) can send a notification to your phone or computer.
  <!-- no-claim -->
- A [collection](https://read.open-todo.app/docs/guide/collections/) can be shared as a feed.
- It has the same themes as OpenTodo.
- If you forget your password, one command on your server gives you a new one.
- If you keep a lot of articles, Read needs less memory on the server.

The [changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/main/CHANGELOG.md) has everything.

## What is still missing

- There is no queue for podcasts.
- It can't translate an article.
- Transcripts and the better voice have only been tried with a test server, not with the real services. If you use one, let me know if it works.
- Read can't sign in to a site, so what is behind a paywall stays there.
- There is an Android app you can download from the [release](https://github.com/OpenTodoApp/OpenTodoRead/releases/latest), but it isn't on Google Play yet, and the iPhone app isn't in the App Store yet. In the Android app you can't listen with the voice of the phone. In the browser you can.
- One server is still for one person.

## Updating

<!-- no-claim -->
Make a backup first, because an older version can't open the data once the new one has used it:

```sh
docker exec read /opentodoread backup
```

`read` is the name of the container. Then pull the new image and start it again. If your AI provider or OpenTodo stops answering after the update, it is probably because its address redirects to another site, which Read no longer follows with your key. Write the final address in the settings.

If you don't have Read yet, there is a [demo](https://demo-read.open-todo.app) and a page on [how to install it](https://read.open-todo.app/run/install/). It is still an early project and I'd like to know what doesn't work for you: write me on [Discord](https://discord.gg/mmSsuCRduD) or open an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues).
