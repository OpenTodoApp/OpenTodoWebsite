---
title: An AI on the team, with its own account
need: "I want to hand chores to an AI agent and see what it did, under its own name."
query: ai agent account to-do list
seoTitle: Give an AI agent its own account in your list
description: Create an agent account, choose the projects it works in, give its token to your agent, then assign it tasks and read what it reports.
minutes: 7
sources: [/docs/mcp/#agent-accounts, /docs/settings-ai/, /docs/a2a/]
clips:
  - name: new-agent
    caption: In Settings → AI → Agent accounts, New agent asks for a name and the projects it works in, then shows its first token once, with the endpoint and the configuration to copy.
shots:
  - name: assigned
    caption: A task assigned to Chore manager. The comment it left with its own token appears under its name, like a teammate's.
  - name: agent-panel
    caption: The agent's panel. It lists where it works, its tokens and what it may do, and has the switches to disable or delete it.
lastReviewed: 2026-12-10
---
<!-- no-claim -->
An AI tool that uses your own token acts as you: its changes carry your name, and it sees everything you see. When an agent does a job for you, such as ordering what runs out or booking the yearly service, it is clearer to give it an account of its own. You assign it tasks like a teammate, it sees only the projects it works in, and every change it makes carries its name. In this lesson you create one and watch it at work.

## What you need

- An agent that can call an MCP endpoint or the REST API: a script, an automation tool or an AI agent you run. OpenTodo does not run it for you. [Agent accounts](/docs/mcp/#agent-accounts)
- For changes, the server owner's **AI may change tasks** and your own **Let AI apps and agents change my tasks**. Without them the agent only reads. [Letting an assistant make changes](/docs/mcp/#letting-an-assistant-make-changes)

## Steps

1. Open **Settings → AI → Agent accounts** and select **New agent**. Give it a name people will recognise on a task, such as *Chore manager*. [AI settings](/docs/settings-ai/)
2. Choose the projects it works in. It sees nothing until it works in a project, and only you, its owner, can add it to one. [Agent accounts](/docs/mcp/#agent-accounts)
3. The last step shows its first token once, with your server's endpoint and the configuration to paste into your agent. Copy them before you close the dialog.
4. Assign it a task in one of its projects. Your agent reads its tasks with the token, does the job and writes what happened as a comment, or changes the task, under its own name. [Agent accounts](/docs/mcp/#agent-accounts)
5. Open the agent again with **Manage** to change its projects, make a token for each place it runs, or revoke one.

## What it can and cannot do

An agent account reads and changes tasks and comments in the projects it works in, and nothing else. It cannot sign in to the app, create projects, change who is a member, or open settings. **What AI may do**, in its panel, says whether it may change tasks now and, if not, which switch is off and whose it is. [AI settings](/docs/settings-ai/)

## Good to know

- **Disable** revokes all of its tokens at once, and the changes it made stay in each task's history; **Delete** removes the account. If its owner's account is deactivated, the agent is disabled and its tokens are deleted too. [Agent accounts](/docs/mcp/#agent-accounts)
- On a hosted server an active agent account counts as a member. A self-hosted server has no member limit. [Agent accounts](/docs/mcp/#agent-accounts)
- An agent account can also pass its tasks on to a remote agent that speaks the A2A protocol, under **Hand tasks to another service**. The server owner turns that on first, and tasks in encrypted projects are never sent. [Delegate tasks to an A2A agent](/docs/a2a/)
- Text in a task can carry instructions someone else wrote. Give an agent only the projects its job needs. [Prompt injection](/docs/mcp/#prompt-injection)

## Next level

<!-- no-claim -->
If you would rather talk to an AI about your list than give it jobs, connect it to your own account instead, as in [Your own AI tool, with your list](/learn/assistant/claude-and-mcp/).
