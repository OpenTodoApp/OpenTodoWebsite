---
title: "OpenTodo Family: the home belongs to everyone"
summary: "A new, separate app for the people you live with: chores, shopping and meals, on a phone and on a tablet in the kitchen, kept in your own OpenTodo. It is early, and there is a demo to try."
publishedAt: 2026-12-14
author: raffaele
category: family
cover: ./cover.jpg
coverAlt: "Today in OpenTodo Family on a phone and on a kitchen tablet, under the words Chores are taken, not handed out. Both show lunch and the same chores; the tablet has one column for each person."
tags: [task-management, ownership]
---
<!-- no-claim -->
Most homes have one person who remembers. They know that the bins go out tonight, that there is no milk, and that nobody has thought about dinner. An app with a shared list often makes it worse: now the same person remembers, and also types.

I made OpenTodo Family to spread that around. It is a small app for people who live together, and it keeps everything in a workspace of your own OpenTodo.

<figure>
<video controls muted playsinline preload="none" poster="/media/blog/opentodofamily/family-poster.jpg" width="1280" height="720">
<source src="/media/blog/opentodofamily/family.mp4" type="video/mp4">
</video>
<figcaption>One evening in a made-up home. Sam takes the bins on a phone, and they move to Sam's column on the kitchen tablet. Sam chooses baked pasta for dinner and puts its ingredients on the shopping list, then writes "milk, 6 eggs and bread" and each lands in its aisle. Bo, who has no phone, ticks Feed the cat in the kitchen. At the end, the same chores are in OpenTodo beside Sam's own tasks. About 45 seconds, no sound, recorded from the real app on OpenTodo 1.20.0, with the waits shortened.</figcaption>
</figure>

## A second door, not a second list

OpenTodo is for the person who wants everything: projects, [filters](/docs/filters/), [reminders](/docs/reminders/), [routines](/docs/routines/). The people you live with may not want a task manager at all. They want to know what to buy, what is for dinner and who empties the dishwasher.

So this is another door to the same tasks. Chores and shopping are ordinary tasks, and recipes are ordinary notes, in one [workspace](/docs/workspaces/) that you choose. Take a chore in OpenTodo Family and it is in your Today in OpenTodo; choose [All workspaces](/docs/all-workspaces/) to see it beside the rest of your life. If you stop using OpenTodo Family, everything stays where it was, readable.

## Taken, not handed out

A new chore belongs to nobody. It waits under **Who can?** until someone taps **I'll take it**, and that holds for today only. Nobody has to hand out work, and nobody has to be told.

Some things do need an order, so a chore can go round in turns. If you are away, say from when until when: the others take your turns, and you get them back when you return. You can also ask someone to look after a whole part of the home, such as the laundry, remembering included. They can say "not now".

There is no red, no score and no streak. The dishwasher does not need a leaderboard.

![Three phone screens. The recipe for baked pasta, with its ingredients and a button that puts them on the shopping list. A new weekly chore, Take the bins out, in turns between three people. The dates someone is away.](./details.webp)

## What's for dinner

**Meals** has the mealtimes your home has, for the days ahead. Write a dish or choose one of your recipes, and say who cooks. A recipe's ingredients go on the shopping list with two taps, and you can leave out what is already in the cupboard.

The shopping list takes a whole sentence. "Milk, 6 eggs and bread" becomes three things, each in its aisle, and the aisles are yours to change.

## One screen in the kitchen

Any tablet can be the home's. It shows today's meals and a column for each person who has something to do. People without a phone or an account, such as small children, are part of the home too, with a name, a drawing and a colour, and they tick their own chores there.

![Today on the kitchen tablet: sandwiches for lunch and Sam's baked pasta for dinner, then a column of chores anyone can take and one each for Ari, Sam and Bo.](./kitchen.webp)

Nothing in it assumes who you are to each other. A couple, flatmates, three generations or a family you put together yourselves: you add the people, and roles only if you want them.

## It is early

OpenTodo Family runs, and its tests run against a real OpenTodo. The first release, [0.1.0](https://github.com/OpenTodoApp/OpenTodoFamily/releases/tag/v0.1.0), is out today. It has not lived in a real home for weeks, with real crumbs on the tablet. Expect rough edges, and keep the list on the fridge for now.

- **Try it:** the [demo](https://demo-family.open-todo.app) needs no account and no server. What you do there stays in your browser.
- **Run it:** you need Docker, on a small server or a Raspberry Pi with a 64-bit system. The [install guide](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/install.md) starts OpenTodo and OpenTodo Family together, or only this one beside the OpenTodo you have, version 1.18 or later.
- **See more:** [its website](https://family.open-todo.app) has more pictures, and the [source code](https://github.com/OpenTodoApp/OpenTodoFamily) is free software under the same licence as OpenTodo. It speaks English and Italian.

<!-- no-claim -->
Once you serve it over https, phones can install it as an app and receive notifications.

If you try it at home, tell me what your home needed and did not find, on [GitHub](https://github.com/OpenTodoApp/OpenTodoFamily/issues). That is worth more to me now than a star.
