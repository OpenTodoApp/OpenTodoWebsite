---
title: "Paid newsletters, whole in OpenTodo Read"
summary: "If you pay for a newsletter, its feed still gives you only the first lines. Two ways to have the whole article in Read: by mail, and with the browser extension."
publishedAt: 2026-12-28T20:39:00Z
author: raffaele
category: read
---

<!-- no-claim -->
You can follow a paid newsletter in Read like any other site. But its feed is the same for everybody: it has the first lines, and then it says that the rest is for subscribers. Read isn't signed in on that site, so it can't know that you are one of them.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/read-paid-newsletters/cut-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/read-paid-newsletters/cut-light.webp" width="1280" height="740" loading="lazy" alt="An article in Read that ends after one paragraph with the words: The rest of this letter is for subscribers. Below it Read says that its page says no more than this" />
  </picture>
  <figcaption>What the feed gives. I made up this newsletter, the app is real.</figcaption>
</figure>

There are two ways to have the whole article.

## By mail

<!-- no-claim -->
Many paid newsletters send you the whole text by email. If yours does, start here, because after the first time there is nothing left to do.

In **Sources**, press **Add a source** and then **Newsletter**. Write your address and an app password, which you make in the settings of your mail provider. Read then lists the newsletters that wrote to you in the last 30 days, and you choose the ones to follow.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/read-paid-newsletters/mail-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/read-paid-newsletters/mail-light.webp" width="1280" height="1440" loading="lazy" alt="The Add a source window on Newsletter: three newsletters found in the mailbox, each with its last subject and a tick, and the button Follow 3 newsletters" />
  </picture>
  <figcaption>The newsletters found in the mailbox. Only the ones you choose come into Read.</figcaption>
</figure>

The new ones come by themselves, and you can read them on your phone too. Read only looks at your mailbox: it doesn't send, move or delete anything, and it doesn't mark your mail as read. The password stays on your server. The [guide on newsletters](https://read.open-todo.app/docs/guide/newsletters/) has the details.

## With the browser extension

<!-- no-claim -->
Some newsletters send only a part by email, or you may not want to connect your mailbox. For this there is something new in Read 0.11.0, which is out today.

<!-- no-claim -->
Follow the site as usual. Then, on a computer where you are signed in there, open one of its articles and press Read's extension. At the bottom there is a new switch: **Whole articles from this site, as I open them**. The browser asks you if the extension may read that site, and you say yes.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/read-paid-newsletters/extension-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/read-paid-newsletters/extension-light.webp" width="1280" height="744" loading="lazy" alt="The window of the browser extension: the article A crane with a name is saved under Later, and the switch Whole articles from this site, as I open them is on" />
  </picture>
  <figcaption>The switch is off until you turn it on, and each site has its own.</figcaption>
</figure>

<!-- no-claim -->
From then on, when you open an article on that site, Read gets the whole text. You don't press anything. A ✓ on the extension's button tells you that it's done, and you find the article whole on your phone and everywhere else you use Read.

<!-- no-claim -->
<figure>
  <picture>
    <source srcset="/media/blog/read-paid-newsletters/whole-dark.webp" media="(prefers-color-scheme: dark)" />
    <img src="/media/blog/read-paid-newsletters/whole-light.webp" width="1280" height="1110" loading="lazy" alt="The same article in Read, now with all its paragraphs" />
  </picture>
  <figcaption>The same article, after I opened it once on its site.</figcaption>
</figure>

If you already have the extension, you have to install it again: take `opentodo-read-browser-extension.zip` from the [latest release](https://github.com/OpenTodoApp/OpenTodoRead/releases/latest) and load it as you did the first time. The [guide](https://read.open-todo.app/docs/guide/deciding/) says how.

## What it doesn't do

- It needs a browser on a computer. On the phone you read what is already in Read, but you can't add the whole text from there.
- You have to open each article once on its site. The extension doesn't open pages for you, and Read doesn't fetch them in the background.
- It takes only what you see. If your subscription doesn't include an article, you don't get it in Read either.
- It fills only the articles that Read already has from the feed. For any other page, press the extension and it's saved for later, as before.

<!-- no-claim -->
It would be easier for you if Read signed in to the site by itself. But then your server would have to keep the key to your whole account there, so it doesn't. Your password and your session stay in the browser.

## What I haven't tried

<!-- no-claim -->
I tried the extension in Chromium, with pages made for the test and with saved pages of a real newsletter. I haven't tried it with a real paid account yet, and not in Firefox. If it doesn't work with a newsletter you pay for, please [open an issue](https://github.com/OpenTodoApp/OpenTodoRead/issues) and tell me which site it is.

## Also in 0.11.0

- If you linked your OpenTodo, the icons of OpenTodo and OpenTodo Family are at the bottom of the sidebar, so you can go from one app to the other. This needs OpenTodo 1.32.0. With an older version you see only OpenTodo.
- The sign-in page and **Settings › About** say how to contact us.

<!-- no-claim -->
Updating from 0.10.0 needs nothing special, and you can go back. If you come from 0.9.0 or earlier, make a backup first: [the post on 0.10](/blog/opentodo-read-0-10/) says how.
