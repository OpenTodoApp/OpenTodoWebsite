---
title: "Dinner is planned in Mealie. The kitchen can see it."
summary: "OpenTodoFamily can now connect to Mealie: import your recipes, show its meal plan on the kitchen tablet, and send ingredients to its shopping list. Each part is optional and off until you choose it. It comes with the next release."
publishedAt: 2026-12-21
author: raffaele
category: development
inDevelopment: true
tags: [task-management, ownership]
---
A week ago I wrote about [OpenTodoFamily](/blog/opentodofamily/), the app for the people you live with. It has recipes and a week of meals. The day after, tioan opened three requests on GitHub that began with a fair point: at home they already use [Mealie](https://mealie.io), and they were not going to leave it.

If you don't know it, Mealie is a free, self-hosted recipe manager. It imports recipes from websites, plans meals and keeps shopping lists. At those things it is stronger than OpenTodoFamily, and a home that has filled it with recipes has no reason to start again.

So the two now work together. The code is finished and will be in the next release of OpenTodoFamily, the one after 0.6.0.

## Three parts, each on its own

You connect Mealie in **Settings**, with its address and a token. Nothing else happens until you choose it.

![The Mealie part of Settings: the address and version of the connected server, an Import recipes button, a ticked box for Meal plan from Mealie, a choice between Shopping and Groceries for where ingredients go, and Disconnect.](./settings.webp)

**Import recipes** copies your Mealie recipes into Meals, with their ingredients and their steps. Each one ends with a link to the original. Import again later and only the new ones are added; a recipe you already have is never overwritten. One **Undo** takes back a whole import.

**Meal plan from Mealie** puts the breakfasts, lunches and dinners you planned there into Meals and Today, and on the kitchen tablet, up to four weeks ahead. OpenTodoFamily reads the plan every 15 minutes, and when someone opens the app, so the tablet is right even if nobody touches it.

**Ingredients go to** decides where "Put on the shopping list" puts things: the home's own Shopping, or one of Mealie's lists. You can still leave out what is in the cupboard, and what is already waiting on Mealie's list is not added twice.

![A week in Meals on a computer, with takeaway for Tuesday lunch, baked pasta for Tuesday dinner and lentil soup for Thursday dinner, all planned in Mealie.](./week.webp)

## One place to change dinner

The hard question was not how to read a meal plan. It was what happens when two apps both think they know what is for dinner.

I kept the answer simple: a meal planned in Mealie is changed in Mealie. OpenTodoFamily shows it, opens its recipe and helps you shop for it, but does not offer to move or clear it. If both have a dish for the same meal, Mealie's takes its place. Two-way sync would need rules for every conflict, and I would rather have none to explain at six in the evening.

![Two phone screens. Tomorrow's baked pasta, with the words "Planned in Mealie, and changed there" and the buttons Put on the shopping list and Recipe. Then the week, with the message "2 on Groceries in Mealie" and Undo.](./dinner.webp)

## What it does not do

- Recipes are copied, not kept in step. Change one in Mealie after the import, and the copy stays as it was.
- A recipe you delete only in OpenTodoFamily comes back with the next import. Delete it in Mealie too.
- Snacks, side dishes and a second dish for the same meal are left out. Settings tells you how many.
- Mealie's shopping list stays in Mealie. OpenTodoFamily adds to it, and does not show it or tick things off.

## Your server talks to your server

If you don't use Mealie, nothing changes, and no Mealie server is ever contacted. If you do, the connection goes from your OpenTodoFamily server straight to the address you typed. The token is stored encrypted and is never sent back to a phone.

Recipes and meals that arrive from Mealie are saved in your own OpenTodo, like everything else in the home. Disconnect one day, and they stay.

The shopping list is the one exception, and the only thing OpenTodoFamily writes to Mealie. That is why it is a separate choice.

## Thank you, tioan

The three requests came with careful drafts of how each part should behave, and the work started from them. Asking for one thing, saying why, and naming what should stay out is the most useful kind of request I get.

It has been tested against a real Mealie, version 3.33. Your kitchen will find what I did not. The [Mealie guide](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/mealie.md) explains how to connect it once the release is out, and if something is missing for your home, tell me on [GitHub](https://github.com/OpenTodoApp/OpenTodoFamily/issues).
