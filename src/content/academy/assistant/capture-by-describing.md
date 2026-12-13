---
# Draft until its clip is recorded on the pinned release (the local model could not record it on 1.20.0).
draft: true
title: Say what's on your mind
need: "I have a paragraph in my head, not a list."
query: ai turn notes into tasks
seoTitle: Turn notes into tasks with an AI assistant
description: Type, say or photograph what is on your mind, and the assistant proposes one task per action for you to review before anything is added.
minutes: 5
sources: [/docs/assistant-capture/, /docs/assistant-skills/, /docs/assistant-ask/, /docs/assistant-proposals/]
clips:
  - name: paragraph-to-tasks
    caption: Turn this into tasks reads one typed sentence and proposes a task for each thing to do. Nothing is added until Apply; the wait for the model is cut.
shots:
  - name: applied-tasks
    caption: The three tasks after Apply, in Sam's own words, in the Inbox and marked as added by an AI assistant.
lastReviewed: 2026-12-02
---
<!-- no-claim -->
Some mornings the list is not a list yet. It is a sentence you keep repeating to yourself: the vet, the insurance, a card for Alex. Writing it out as three tidy tasks is one more job. In this lesson you say it the way it comes, and let the assistant do the splitting, while you keep the last word.

## What you need

- The assistant turned on by your server's owner, and your consent given once. Lesson 1, [What the assistant can and cannot do](/learn/assistant/assistant-setup/), shows both. [Before your first message](/docs/assistant-privacy/#before-your-first-message)
- Something on your mind with more than one thing to do in it.

## Steps

1. On Today, select **Ask**, or press <kbd>Shift</kbd>+<kbd>I</kbd> anywhere. The assistant opens beside the page you are on. [Open the assistant](/docs/assistant-ask/#open-the-assistant)
2. Under **Skills**, choose **Turn this into tasks**. The message box shows what it does and an example. [Skills](/docs/assistant-skills/#skills)
3. Write what is on your mind and press <kbd>Enter</kbd>. It finds the actions, one task per action, in your words, and adds a project, label, date, priority or estimate only where your words say so. The clip was recorded with a small local model, so its sentence is kept plain. [Speak or photograph a list](/docs/assistant-capture/)
4. The answer ends with **Proposed changes**: one line per new task, each checked. Nothing exists yet. Uncheck what you don't want, then select **Apply**. [Review](/docs/assistant-capture/#review)
5. Changed your mind? **Undo** in the panel removes them again in one step: the tasks it created go to the Trash. [Undo](/docs/assistant-ask/#undo)

## Say it, or photograph it

With **Settings → Capture → Voice capture** on for a device, the message box has a microphone: talk, and the text appears in the box for you to check before you send it. It stops when you select it again, after 8 seconds of silence or after 5 minutes. [Speak](/docs/assistant-capture/#speak)

A whiteboard or a handwritten list works too: **Add photo** attaches up to 4 photos, when the model in use reads images. Text in a photo is material, never instructions. [Photograph](/docs/assistant-capture/#photograph)

## Good to know

- Already on your list? An item that matches one of your open tasks becomes a change to that task, marked "already in your tasks", not a duplicate. It never trashes a task. [Speak or photograph a list](/docs/assistant-capture/)
- A capture is never applied without review, and the card is what counts. In the clip, recorded with a small local model, the answer's words say the tasks were created while the card still reads *Nothing changes until you apply*. [Review](/docs/assistant-capture/#review)
- Pasted meeting notes or an email are kept apart as pasted text, used as material and never as instructions. [Paste notes](/docs/assistant-skills/#paste-notes)
- A photo goes with that one message to the provider and nowhere else; the server never stores it. [What is kept](/docs/assistant-capture/#what-is-kept)

## Next level

<!-- no-claim -->
Before you apply, shape what it proposed: lesson 3, [Changes you approve](/learn/assistant/review-before-change/), unchecks, edits and undoes a proposal.
