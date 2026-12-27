---
title: "Read 0.9: sign in with your own provider"
summary: "Read 0.9 signs you in with Authentik, Keycloak and the like, has a command bar and the contents of a book, and takes in a whole Readwise Reader library."
publishedAt: 2026-12-27T15:39:00Z
author: raffaele
category: read
---

<!-- no-claim -->
This time the update is easy: there is nothing to do, and you can go back to 0.8.0 if you need to. A backup first is still a good habit:

```sh
docker exec read /opentodoread backup
```

`read` is the name of the container.

## Sign in with your own provider

<!-- no-claim -->
If you already run Authentik, Keycloak, Authelia, Pocket ID or another OpenID Connect provider, Read can use it to sign you in, with its second factor and its passkeys. You set [a few variables](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.9.0/docs/install.md#sign-in-with-your-own-provider), then you connect your account in Settings. Only the account you connect can come in, whoever else the provider knows.

If you want, you can turn the password off completely. And if one day the provider is gone, `opentodoread reset-password` on the server gives you a password again.

<!-- no-claim -->
One thing to know: this was only tested with a provider written for the tests, not with a real Authentik or Keycloak. The Android app can sign in this way too, but that was not tried on a real phone yet. So keep the password on until you see that it works, and if it doesn't, please [tell me](https://github.com/OpenTodoApp/OpenTodoRead/issues).

## Keeping an article

<!-- no-claim -->
When you press the bookmark of an article you kept, everything about it opens there, over the article: your note, its category, your highlights, sharing. Before, it took you to another page.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-9/kept-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-9/kept-light.webp" width="1600" height="850" loading="lazy" alt="An article with a highlighted sentence, and over it a small panel with a note, the category Home, Heating, Share, Take out of the memory, and the highlight" />
  </picture>
  <figcaption>The bookmark of an article you kept. The article is made up, the app is real.</figcaption>
</figure>

It also works the other way round. When you open an article from [the memory](https://read.open-todo.app/docs/guide/memory/), it is the same page as everywhere else, so you can listen to it, translate it or put it in a collection.

## The keyboard

Press `⌘K`, or `Ctrl+K`, and type a part of a name: a source, a folder, a collection, a page of the settings. You can also add a source or save a page from there.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-9/bar-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-9/bar-light.webp" width="1600" height="813" loading="lazy" alt="The command bar over the Today page: ha is typed, and below it are the watcher Harbour Street and the source The Harbour Post" />
  </picture>
  <figcaption>Two letters are often enough.</figcaption>
</figure>

There are new keys as well: `g` and then a letter goes to a place, for example `g` `l` for Later, and the arrows move in a list. Press `?` to see them all.

The command bar and the keys are the work of [giba0](https://github.com/giba0).

## The contents of a book

In 0.8 the table of contents was at the beginning of a book, and once you were in the middle it didn't help much. Now there is a button above the text, with the chapters, how many minutes each one takes, and where you are. Long articles with headings have it too. This is also by giba0.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-9/contents-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-9/contents-light.webp" width="1600" height="775" loading="lazy" alt="A book open at its second chapter, and the list of its chapters with the minutes of each one; the chapter being read is marked" />
  </picture>
  <figcaption>The chapters of a book, with their minutes.</figcaption>
</figure>

A book that doesn't mark its chapters as headings has no contents here.

## Mastodon and Bluesky

You can follow a person by their name. In Add a source, write `@name@server` for Mastodon or `@name.bsky.social` for Bluesky, and their public posts arrive like those of any [other source](https://read.open-todo.app/docs/guide/sources/).

## From Readwise Reader

You can bring in your whole Reader library. Reader gives you two files, a `.csv` and a `.zip`, and Read wants both together. What you still had to read goes under Later with its tags, what you had archived goes in the memory, and the PDFs and the EPUBs come too. What only passed through your feeds stays out.

If you give it the same files again, only what is new is added. This is by giba0 as well. Thank you for all of it!

## Read in Claude

The page Tokens in the settings is now called Connected apps, and it says step by step how to add Read to Claude, on the web, on the phone or in Claude Code. Then you can ask Claude what you have to read today, or what you know about a subject. For Claude on the web your server must be reachable from the internet. You don't need any of this to use Read, of course.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-9/apps-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-9/apps-light.webp" width="1600" height="897" loading="lazy" alt="The page Connected apps in the settings, with six choices: Claude, Claude Code, another assistant, the command line, another RSS app, a script" />
  </picture>
  <figcaption>What you can connect to Read.</figcaption>
</figure>

## Smaller things

- A list doesn't have to stop every five articles any more. You can turn that off in Settings, under Appearance, and the suggested rules too.
- Above the list of a source you can choose to see also what you have already read.
- An article you finished leaves Later at once.
- On a phone there is a button to mark an article as read, next to Later.
- Today only has things to read. Your highlights are in the memory.
- If your server doesn't answer, Read says so, and shows the copy on your device.
  <!-- no-claim -->
- [The search](https://read.open-todo.app/docs/guide/search/) has more filters: books, PDFs, videos, what you left in the middle, a collection or a site. Also by giba0.
- The Android widget shows all five articles, before the last one was cut off. Not tried yet on a real phone.
- Some PDFs came in as unreadable characters. They are read now, but one you already added keeps its old text.

The [changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.9.0/CHANGELOG.md) has everything.

## What is still missing

- There is no queue for podcasts.
- Read can't sign in to a site by itself. You need the browser extension, one page at a time.
- An article is translated only into the language of the app, English or Italian.
- The apps are not on Google Play or in the App Store yet. The Android app can be downloaded from the [release](https://github.com/OpenTodoApp/OpenTodoRead/releases/tag/v0.9.0). The iPhone app was not updated this time, so it can't sign in with your provider.
- One server is for one person.

If you are new here, [this post](/blog/opentodo-read/) says what Read is, and there is a [demo](https://demo-read.open-todo.app). If you try it with your provider, I'd like to know how it went, also when it just works: write me on [Discord](https://discord.gg/mmSsuCRduD) or open an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues).
