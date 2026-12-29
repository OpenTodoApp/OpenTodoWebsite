---
title: "Save a page from Chrome or Firefox"
summary: "OpenTodo has a browser extension, in the Chrome Web Store and on Firefox Add-ons. It makes a task of the page you are on, so you can close the tab."
publishedAt: 2026-12-29
author: raffaele
category: news
tags: [task-management]
---
<!-- no-claim -->
Many open tabs are tasks. The form to send, the thing to buy, the page with the date on it: you keep the tab because closing it means forgetting it.

OpenTodo has a browser extension for this, **OpenTodo Capture**. It has been in the stores for a while, but on this blog I only mentioned it in passing. You can install it from the [Chrome Web Store](https://chromewebstore.google.com/detail/opentodo-capture/aohlkamgjanbbmkobfhhemdbliadlned), also in Edge, Brave and Vivaldi, or from [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/opentodo-capture/). The first time, it asks for the address of your server. See [Browser extension](/docs/capture/#browser-extension).

## On the page

Press the button in the toolbar, or **Alt+Shift+O**. A small window opens with the title of the page, the text you selected and the address. See [Browser extension](/docs/capture/#browser-extension).

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/browser-extension/popup-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/browser-extension/popup-light.webp" width="2560" height="1080" loading="lazy" alt="A campsite's booking page with one sentence selected. Over its corner is the extension's window: the page's title in the line, the selected sentence under it, Project on Inbox, an empty label picker, the page's address after From, and Save" />
  </picture>
  <figcaption>I made up the campsite, the extension is real.</figcaption>
</figure>

The title of a page is rarely what you have to do, so it is already selected and you can write over it. The line works like the one in the app: put the date, the time and the project in it. See [Quick add](/docs/quick-add/).

When you save, your server's capture screen opens with everything filled in, and you confirm there. Nothing is saved before that. See [Capturing pages](/docs/capture/).

## Without the second step

If you save pages often, turn on **Quick save** in the extension's settings. It needs an [API token](/docs/api/) from your server, and then Enter saves the task at once. While you type, you see what it understood.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/browser-extension/quick-save-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/browser-extension/quick-save-light.webp" width="2560" height="1080" loading="lazy" alt="The same window in Quick save mode. The line says Book a pitch by the water 15 jan 9am #Summer, and under it are two chips: Fri 15 Jan 9:00 AM and Summer. Project is now Summer" />
  </picture>
  <figcaption>The date and the project come from the line.</figcaption>
</figure>

The task has the sentence you selected in its notes, and **Origin** opens the page again. See [Where a task came from](/docs/capture/#where-a-task-came-from).

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/browser-extension/task-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/browser-extension/task-light.webp" width="2044" height="1000" loading="lazy" alt="The task Book a pitch by the water in OpenTodo, with the selected sentence and the page's address in its notes. On the right: Do 15 Jan 2027 09:00, Project Summer, and Origin with the campsite's address" />
  </picture>
  <figcaption>The task, a moment later. The tab can go.</figcaption>
</figure>

## Not only pages

- **A link or an image:** right-click it and choose **Add to OpenTodo**. See [Browser extension](/docs/capture/#browser-extension).
- **An email** open in Gmail or Outlook on the web: the subject becomes the task, and the sender goes in the notes. The extension never reads the text of the email. See [Browser extension](/docs/capture/#browser-extension).
- **A screenshot** of what you see on the page: right-click and choose **Add screenshot to OpenTodo**. See [Browser extension](/docs/capture/#browser-extension).

## What is only in Firefox

In Firefox you can keep OpenTodo in the sidebar, beside the page you are reading. Chrome's side panel can't show it. See [Firefox sidebar](/docs/capture/#browser-extension).

**Clip to note** puts the text you select in a note, as a quote with a link to the page. It works in both browsers, but the Chrome Web Store still has an older version of the extension, 0.6.2, without it. For now you get it from the store only in Firefox. See [Clip to note](/docs/capture/#browser-extension).

## What it sees

The extension reads a page only when you use it there, and it talks only to your server. If you use Quick save, the token stays in that browser, so make one for each browser and you can revoke it alone. See [Browser extension](/docs/capture/#browser-extension) and the [privacy policy](/privacy/).

## What it doesn't do

- It's for browsers on a computer. On a phone, share the page to the app. See [From the Android app](/docs/capture/#from-the-android-app).
- Quick save needs a server with `https`, and it doesn't work with [end-to-end encryption](/docs/e2ee/). The capture screen does.
- There is no version for Safari. The [bookmarklet](/docs/capture/#bookmarklet) works there.

<!-- no-claim -->
The steps in short are in Learn: [Save the page, close the tab](/learn/ideas/save-a-page-as-a-task/). If something doesn't work on a page you use, please [open an issue](https://github.com/OpenTodoApp/OpenTodo/issues) and tell me which page it is.
