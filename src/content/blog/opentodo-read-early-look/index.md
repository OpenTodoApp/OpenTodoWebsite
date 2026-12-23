---
title: "OpenTodo Read: an early look"
summary: A new app in the OpenTodo ecosystem. It reads hundreds of sources for you, picks five articles a day and keeps what matters in a memory that orders itself. Early, and already in daily use.
publishedAt: 2026-12-21
author: raffaele
category: read
---

I follow too much. Two hundred sources is a container you can never empty: open it, feel behind, pick something at random, close it. Every feed reader I tried made that feeling sharper, with a counter of what I had not read yet.

OpenTodo Read is the answer I wanted for myself. It is the third app of the OpenTodo ecosystem, next to [OpenTodo](/) and [OpenTodo Family](https://family.open-todo.app), and it follows the same rules: your server, one container, no telemetry, open source.

## Five a day, then done

Each morning Read looks at everything that came in and chooses five articles, at most two from one source. Every pick says why it is there: several of your sources cover it, it follows up something you kept, you read that source a lot, a rule of yours, or it is simply new. You can move those signals up and down, and a thumb on a pick teaches it what you want more or less of. With an AI you choose, you can also tell it in a sentence.

After the five, it asks: done, or keep going? The rest waits in Everything, never as a debt.

## A memory, not a pile of bookmarks

Keep an article and Read keeps its full text for good, with your highlights and notes. It puts it in the right category next to what you kept before, finds it again by search, and tells you when something new follows it up.

## For agents too

<!-- no-claim -->
Everything the app does is also in its API, its MCP server and the `otr` command line. Ask Claude for your five of today, keep what it found, search your memory from the terminal. See [Read and your agents](https://read.open-todo.app/agents/).

## Early work

Read runs every day and changes every week. Try the [demo](https://demo-read.open-todo.app), [run it yourself](https://read.open-todo.app/run/), and tell me what you think on [Discord](https://discord.gg/mmSsuCRduD) or [GitHub](https://github.com/OpenTodoApp/OpenTodoRead/issues).
