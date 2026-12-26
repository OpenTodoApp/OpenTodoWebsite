---
title: "Read 0.8: books, PDFs and your highlights"
summary: "Read opens books and PDFs now, saves any page or video with a browser extension, and brings in your highlights from a Kindle or Readwise."
publishedAt: 2026-12-26T12:51:00Z
author: raffaele
category: read
---

<!-- no-claim -->
**Before you update, make a backup.** 0.7.0 can't open data that 0.8.0 has opened, so without a backup you can't go back:

```sh
docker exec read /opentodoread backup
```

<!-- no-claim -->
`read` is the name of the container. The backup is in `/data/backups`.

Until now Read was for what you follow. With 0.8 it is also for the other things you read: a book, a PDF somebody sent you, a page you found by chance.

## Books and PDFs

Press + in Later and choose a file: an EPUB, a PDF, Markdown, text or HTML, up to 50 MB. It becomes an article like the others, so you can search it, highlight it and keep it. The table of contents of a book opens its chapters, and the number of a note goes to the note and back.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-8/book-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-8/book-light.webp" width="1600" height="975" loading="lazy" alt="A book open in Read: its title, the contents with five chapters as links, and the beginning of the first chapter with the number of a note" />
  </picture>
  <figcaption>A book. This one is made up, like everything else in these pictures.</figcaption>
</figure>

A PDF becomes text that fits your screen. For the figures and the formulas, press **Pages** and you see the pages as they are.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-8/pages-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-8/pages-light.webp" width="1600" height="1125" loading="lazy" alt="A PDF open on its pages: the first page, with a formula and a chart, and above it the choice between Text and Pages, the page number and the zoom" />
  </picture>
  <figcaption>The same PDF can be read as text or as pages.</figcaption>
</figure>

Books locked by the shop (DRM) can't be opened. A scanned PDF opens on its pages, but there is no text to search.

The links inside books, the pages of a PDF and the PDFs with unusual fonts are the work of [giba0](https://github.com/giba0). Thank you!

## Any page, and videos too

<!-- no-claim -->
You can now [save any web page for later](https://read.open-todo.app/docs/guide/deciding/), even if you don't follow the site: with + in Later, or by sharing it from your phone.

There is also a browser extension. It saves the page as you see it in your browser, so it also works for a page you had to sign in for. If you selected some words, it can highlight them. It only talks to your own server. It isn't in the browser stores yet: download `opentodo-read-browser-extension.zip` from the [release](https://github.com/OpenTodoApp/OpenTodoRead/releases/tag/v0.8.0) and load it by hand.

With a YouTube video, the extension saves the transcript as well. You read the video like an article, and when you press a paragraph the video starts from there. While it plays, the text follows, and this part is by giba0 too. Your browser loads nothing from YouTube until you press play.

<!-- no-claim -->
One warning: the extension has not been tried on YouTube's own page or in Firefox yet. If it doesn't work for you, please tell me.

## Your highlights

If you have a Kindle, take the file `My Clippings.txt` from it and give it to Read. From Readwise, take the `.csv` it exports. Every book becomes one thing in [the memory](https://read.open-todo.app/docs/guide/memory/), with its highlights and your notes. When you give it the same file again, only the new ones are added. It was tested with sample files, so if yours is not read well, let me know.

You can also go back over what you highlighted, a few at a time. For each one you say if you want to see it again soon, in a while, or never. You can hide some words, or write a question, and try to remember before you look. There are no streaks, and nothing piles up if you skip a week.

<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-8/again-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-8/again-light.webp" width="1480" height="960" loading="lazy" alt="One highlighted sentence alone on the page, the article it comes from, and three buttons: Soon, In a while, Not again" />
  </picture>
  <figcaption>Going back over a highlight.</figcaption>
</figure>

<!-- no-claim -->
And they can leave Read. You can copy the highlights of an article as Markdown, make a picture of one, or share a page with your highlights and notes, without the text of the article. If you use Obsidian, `otr export -into FOLDER` keeps a folder of Markdown files up to date, and it doesn't touch the ones you changed.

## Filters

<!-- no-claim -->
[The search](https://read.open-todo.app/docs/guide/search/) has filters: what kind of article, how many minutes, unread or not, the last days. You can press them or write them, and save the result as a view. For example, this is what you haven't read yet and takes less than five minutes:

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/opentodo-read-0-8/filters-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/opentodo-read-0-8/filters-light.webp" width="1600" height="1343" loading="lazy" alt="The search with the filters open: Under 5 min and Unread are chosen, and below them the list of short unread articles" />
  </picture>
  <figcaption>The filters write the search for you.</figcaption>
</figure>

## If you use AI

This part needs an AI provider of yours. Without one, you won't see it.

- You can choose the language of a summary, and write it again with **Regenerate**. This is by [Oleksandr](https://github.com/kryvets). Thank you!
- You can select some words and ask for an explanation or a translation, or translate the whole article in its place.
- If your model runs at home and is slow, Read can wait up to an hour for it.

<!-- no-claim -->
Explaining and translating were only tested with a pretend AI, not with a real one. I'd like to know how it goes with yours.

## Smaller things

- On a phone, the page doesn't zoom by accident any more.
- Collections work from a phone. Also by giba0.
- If you miss the folders and the unread counts in the sidebar, you can turn them on in Settings, under Appearance.
- The podcasts where you couldn't move forward or back should work now. Not tried yet on Safari and on an iPhone.
- Some feeds failed with `gzip: invalid header`. They are read now.
- If your server asks for a client certificate, the Android app lets you choose it. Not tried yet on a real phone.
- You can have Read [hosted by InstaPods](/blog/opentodo-read-instapods/), if you don't want to run a server.

The [changelog](https://github.com/OpenTodoApp/OpenTodoRead/blob/v0.8.0/CHANGELOG.md) has everything.

## What is still missing

- There is no queue for podcasts.
- Read can't sign in to a site by itself. You need the extension, one page at a time.
- An article is translated only into the language of the app, English or Italian.
- The apps are not on Google Play or in the App Store yet. The Android app can be downloaded from the [release](https://github.com/OpenTodoApp/OpenTodoRead/releases/tag/v0.8.0). The iPhone app is not part of this version, but what is on your server also works in the browser of an iPhone.
- One server is for one person.

If you are new here, [this post](/blog/opentodo-read/) says what Read is, and there is a [demo](https://demo-read.open-todo.app). If something doesn't work, or your book looks strange, write me on [Discord](https://discord.gg/mmSsuCRduD) or open an [issue](https://github.com/OpenTodoApp/OpenTodoRead/issues).
