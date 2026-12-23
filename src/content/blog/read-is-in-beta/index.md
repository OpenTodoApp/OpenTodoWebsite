---
title: "OpenTodo Read is in beta"
summary: Read is now in beta. What it is, the idea behind it, and how it works with OpenTodo. Not a feed reader with more features, but a way to follow a lot and read a little, well.
publishedAt: 2026-12-21T16:30:00Z
author: raffaele
category: read
---

OpenTodo Read is in beta. It runs on my server every day, the demo is open, and you can run it on yours. This is a good moment to say what it is, and above all what it is not.

## The problem

I follow too much: blogs, newsletters, papers, people. Two hundred sources is a container you can never empty. I used to open my reader, see a number, feel behind, read whatever was on top and close it. A week later I could not remember what I had read, or find it again.

Every feed reader I tried had the same shape: everything that came in, newest first, with a counter. More sources meant a bigger counter. None of them helped me read less and keep more.

## The idea

Read is built the other way round, on four ideas.

**Fewer, chosen well.** Each morning Read looks at everything that came in and chooses five articles, at most two from one source. Every pick says why it is there: several of your sources cover it, it follows up something you kept, you read that source a lot, a rule of yours, or it is simply new. The rest is still there in Unread, never as a debt.

**A day that ends.** When the five are done, Read asks: done, or keep going? Stopping is the point. A reading list that never ends is not a list, it is a weight.

**You correct, it chooses.** You do not scroll and pick. You nudge: a thumb up or down on a pick, a weight on a signal, a source you want more or less of, a rule. With an AI of your choice you can also write, in a sentence, what matters to you. Read shows its reasons, and you change them.

**What matters stays.** Reading is for remembering. Keep an article and Read keeps its full text for good, with your highlights and notes. It puts it in the right category next to what you kept before, finds it again by search, and tells you when something new follows it up.

## What it is not

Read is not an aggregator with an AI summary on top. The AI is optional and yours (Anthropic, OpenAI, Gemini, or a model on your own network): Read works without one, with your rules and its own signals. What a source writes is treated as material, never as an instruction. There is no telemetry and nothing is sent anywhere you did not choose.

## Part of the OpenTodo ecosystem

Read is the third app of the [OpenTodo ecosystem](/ecosystem/), next to [OpenTodo](/) and [OpenTodo Family](https://family.open-todo.app). Same look, same way to run (one container on your own server), same promises, open source under the AGPL.

And now the two talk to each other. Some articles are not for now: they are a thing to try, a decision to make, a weekend read. Link your own OpenTodo in Settings › OpenTodo and you choose:

- **what goes**: what you put off for later, your five of today, what you keep, or one article with a button;
- **in what shape**: a task per article, due when it comes back, or one digest a day or a week with a checklist of links;
  <!-- no-claim -->
- **where it lands**: the project and labels, and whether links open the article in Read or the original.

<!-- no-claim -->
Done in OpenTodo is read in Read, and read in Read is done in OpenTodo. It is all on the API, MCP and `otr opentodo` too.

## For agents too

<!-- no-claim -->
Everything the app does is also in its API, its MCP server and the `otr` command line. Ask Claude for your five of today, keep what it found, search your memory from the terminal. See [Read and your agents](https://read.open-todo.app/agents/).

## Try it, and tell me

Beta means it works every day, and it still changes every week. Try the [demo](https://demo-read.open-todo.app), [run it yourself](https://read.open-todo.app/run/), and tell me what you think on [Discord](https://discord.gg/mmSsuCRduD) or in the [GitHub issues](https://github.com/OpenTodoApp/OpenTodoRead/issues). Every message gets read.
