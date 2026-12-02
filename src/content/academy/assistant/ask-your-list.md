---
title: Ask your list
need: "What did I promise Alex last week?"
query: ask questions about my tasks
seoTitle: Ask questions about your tasks in plain words
description: Open the assistant, ask your list a question in plain words, and check exactly which tasks it read before you trust the answer.
minutes: 6
sources: [/docs/assistant-ask/, /docs/assistant-answers/, /docs/assistant-in-context/, /docs/assistant-privacy/, /docs/assistant-owner-options/]
clips:
  - name: ask-alex
    caption: On Today, Ask opens the assistant; it searches the tasks for Alex and lists three, and Looked at 3 tasks opens to the tasks it read. The wait for the model is cut.
shots:
  - name: answer
    caption: The answer, with Looked at 3 tasks opened above it. Only the tasks listed there came from your account.
lastReviewed: 2026-12-02
---
<!-- no-claim -->
Some questions about your list have no filter. You said you would do a few things for a friend, you wrote them down somewhere, and now you want them in one place without remembering which project they went into. In this lesson you ask your list in plain words, read the answer, and check where it came from.

## What you need

- A server where the owner has turned the assistant on, and your consent given once in the panel. Lesson 1, [What the assistant can and cannot do](/academy/assistant/assistant-setup/), covers both. [Before your first message](/docs/assistant-privacy/#before-your-first-message)
- A few tasks to ask about. In the example, Sam has tasks for a friend, Alex, in a Friends project, some open and some already done.

## Steps

1. On **Today**, select **Ask**, or press <kbd>Shift</kbd>+<kbd>I</kbd> anywhere. The assistant opens beside the page, and the tray under the message box shows what it carries along, such as **Context: Today**. [Open the assistant](/docs/assistant-ask/#open-the-assistant)
2. Type your question and press <kbd>Enter</kbd>. A question that only reads changes nothing and costs less than a request for changes. [Ask and review](/docs/assistant-ask/#ask-and-review)
3. While it works, a line such as "Searching tasks…" shows what it is reading. The answer appears as it is written. [Ask and review](/docs/assistant-ask/#ask-and-review)
4. Open **Looked at 3 tasks** above the answer: it lists exactly what the assistant got back, each a link to the task. A task that is not listed there did not come from your account. [Answers that show your tasks](/docs/assistant-answers/)
5. Carry on in the same conversation, or select one of the suggested next steps under the latest answer. If you ask for a change, the answer ends with **Proposed changes** for you to review first. [Suggested next steps](/docs/assistant-answers/#suggested-next-steps)

## Plain words work best

The clip was recorded with a small model running on a computer at home, and the wait for its answer is cut. "What did I promise Alex last week?" was too much for it; "Find my tasks about Alex" found the three open tasks in most tries, though not the two Sam had already done. Small models answer simple questions well but struggle with longer, multi-step requests, so a server owner who wants more chooses a larger model. [A local model](/docs/assistant-owner-options/#a-local-model)

<!-- no-claim -->
It also helps to name the person and the thing in the title, as in *Return Alex's cake tin*: whatever the model, that is the line it names back to you.

## Good to know

- Answers can show the app's own views instead of text: tasks as rows you can tick, a day or a week, deadlines, tracked time or free time. They are read from your device, so they stay current. [What answers can show](/docs/assistant-answers/#what-answers-can-show)
- Some questions start where you are: **Brief me** in Today's ⋯ menu and **What's next?** in a project's ⋯ menu answer without changing anything. [The assistant where you work](/docs/assistant-in-context/)
- **Copy answer** copies it as Markdown, and **Regenerate** asks again when an answer misses. [Copy, regenerate, edit](/docs/assistant-answers/#copy-regenerate-edit)
- Conversations are kept only in this browser and the server keeps nothing after it answers. **History** lists earlier ones. [Conversations stay on this device](/docs/assistant-privacy/#conversations-stay-on-this-device)

## Next level

<!-- no-claim -->
If you already talk to an AI tool all day, it can read the same list: lesson 5, [Your own AI tool, with your list](/academy/assistant/claude-and-mcp/), connects it.
