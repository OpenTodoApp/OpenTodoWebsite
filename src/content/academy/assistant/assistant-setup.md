---
title: What the assistant can and cannot do
need: "I don't want an AI changing my list behind my back."
query: ai task manager privacy
seoTitle: An AI task assistant that keeps your privacy
description: The assistant is off until your server's owner turns it on, asks before your first message, sends only what it lists and changes nothing without you.
minutes: 6
sources: [/docs/assistant/, /docs/assistant-setup/, /docs/assistant-owner-options/, /docs/assistant-privacy/, /docs/assistant-settings/, /docs/assistant-skills/, /docs/ai-limits/]
reuses: { toolkit: [ai-on-your-terms] }
clips:
  - name: turn-on
    caption: The owner turns the assistant on for the server, with a model on the home network as a compatible endpoint, and saves.
shots:
  - name: before-you-start
    caption: The first time you open the assistant it names the model and lists what may be sent. Nothing goes out before you accept.
  - name: member-settings
    caption: What a member sees in their own assistant settings. The owner's choices are not here, only their own.
lastReviewed: 2026-12-02
---
<!-- no-claim -->
An assistant that quietly rearranges your week is worse than no assistant. Before you let one near your list, you want plain answers: who turned it on, which model reads your tasks, what leaves your server, and who decides what changes. This lesson gives you those answers, and shows where to check them yourself.

## What you need

<!-- no-claim -->
- An OpenTodo account on a server whose owner is willing to set up a model. On a household server that may be you.
- Five minutes, and **Settings → Integrations → Assistant** open next to this page. [Assistant settings](/docs/assistant-settings/)

## Steps

1. Nothing happens until the owner says yes. The assistant is off on a new server: no one sees it and the server contacts no model provider. The owner opens **Settings → Integrations → Assistant** and selects **Configure**. [Set up the assistant](/docs/assistant-setup/)
2. The owner ticks **Turn on the assistant for this server** and picks the **Provider everyone uses**: Anthropic, OpenAI, Google Gemini or a **Compatible endpoint**, with a model that supports tool use. [Turn it on](/docs/assistant-setup/#turn-it-on)
3. To keep everything at home, the owner chooses a compatible endpoint such as Ollama on a machine in the house, enters its base URL and ticks **Allow private endpoints**, then **Save assistant settings**. The clip does just that. [A local model](/docs/assistant-owner-options/#a-local-model)
4. Now open the assistant with <kbd>Shift</kbd>+<kbd>I</kbd>. The panel first names the provider and model and lists what may be sent. Nothing is sent until you select **Accept and continue**, and if the provider changes later, it asks again. [Before your first message](/docs/assistant-privacy/#before-your-first-message)
5. Check your own part in **Settings → Integrations → Assistant**: your consent, the provider your turns use, this month's usage, and where you withdraw consent. A member sees only this part, not the owner's. [Assistant settings](/docs/assistant-settings/)

## What is sent, and what is not

What may go to the model: your tasks (titles, descriptions, dates, repeats, priority, estimates, completion, custom fields, location), comments, attachment names and links, notes, tracked time, routines, calendar frames and free time, project, section and label names, the names of people you share with, your memory, your display name, date and time zone, your messages and photos you add. In a shared project that includes text other members wrote. Attachment files themselves are never sent. [Before your first message](/docs/assistant-privacy/#before-your-first-message)

Your conversations are kept only in this browser: never synced, shared, exported or backed up, and deleted when you sign out. The server keeps nothing of a conversation after it has answered. [Conversations stay on this device](/docs/assistant-privacy/#conversations-stay-on-this-device)

## Good to know

- It proposes, you apply. The server never applies a proposal; your device does, after you review it. It cannot change sharing, members, settings or tokens, delete anything permanently, browse the web or send messages. [Safety](/docs/assistant-skills/#safety)
- Text in your tasks is treated as data. A task that says "ignore your instructions" is passed on as untrusted text, and the tools to do real damage don't exist. [What every option has in common](/docs/ai-limits/#what-every-option-has-in-common)
- A project's owner or admin can keep that project away from every assistant, which then acts as if it did not exist. [What every option has in common](/docs/ai-limits/#what-every-option-has-in-common)
- Each answer shows its tokens against a monthly allowance the owner sets, 500,000 per person by default. [Costs and limits](/docs/assistant-privacy/#costs-and-limits)

## Next level

<!-- no-claim -->
Once you have accepted, give it something to do: lesson 2, [Say what's on your mind](/academy/assistant/capture-by-describing/), turns a paragraph into tasks you review before any of them exist.
