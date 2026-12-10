---
title: Your own AI tool, with your list
need: "I already use Claude every day."
query: claude mcp to-do list
seoTitle: Connect Claude to your to-do list with MCP
description: Give Claude, or any MCP client, a read-only token for your OpenTodo server, and decide whether it may change tasks. Every change shows in history.
minutes: 8
sources: [/docs/mcp/, /docs/mcp-oauth/, /docs/claude/, /docs/ai-and-agents/]
reuses: { toolkit: [ai-on-your-terms] }
clips:
  - name: connect-token
    caption: In Settings → AI → AI apps, the owner turns on AI apps may connect, Connect an app creates a read-only token that is shown once, and the dialog ends with the entry to paste into the assistant.
shots:
  - name: changes-allowed
    caption: With the owner's two switches and your own Let AI apps and agents change my tasks on, What AI may do reads Read and change your tasks.
  - name: history
    caption: A task rescheduled through the MCP endpoint with a token named Test script. Its Version history names the token, and Restore puts the old date back.
lastReviewed: 2026-12-10
---
<!-- no-claim -->
If you already ask an AI tool about your day, the useful thing is for it to know your list, not for you to paste tasks into a chat. OpenTodo does not bring an AI of its own here: your tool connects to your server, sees what you let it see, and changes things only if you allow it. In this lesson you connect one, and find where its changes show up.

## What you need

- An assistant that speaks MCP, the Model Context Protocol: Claude Desktop, Claude Code, claude.ai or another MCP client. It uses its own model and plan. [Use AI with OpenTodo](/docs/ai-and-agents/)
- The server owner's yes for the first step, or to be the owner yourself. [Enable it](/docs/mcp/#1-enable-it-owner)

## Steps

1. The owner opens **Settings → AI → AI apps** and, under **For everyone on this server**, turns on **AI apps may connect**. Until then the endpoint answers "not found". [Enable it](/docs/mcp/#1-enable-it-owner)
2. Select **Connect an app…**. In the dialog, keep **Read only** and select **Create token**. Copy it at once: it is shown only once. Even if it leaks from an assistant's configuration, it cannot change your data. [Create a read-only token](/docs/mcp/#2-create-a-read-only-token)
3. **Add it to your app** has the entry for **Claude Desktop**, **Claude Code** and **Other MCP clients**, with your server's `/mcp` address and the token filled in; **Copy configuration** copies it. Clients that take a remote server use streamable HTTP with the token as a bearer header. [Connect an assistant](/docs/mcp/#3-connect-an-assistant)
4. In Claude Code, the OpenTodo plugin does this for you: `/plugin marketplace add OpenTodoApp/opentodo-claude`, then `/plugin install opentodo@opentodo`. It asks for your server's address and the token and keeps the token in your system's credential store. [Install](/docs/claude/#install)
5. claude.ai and the Claude apps can sign in with OAuth instead of a pasted token. Under **OAuth apps**, choose **Add OAuth app…**, **App: Claude** and **Create client**; in Claude, add a custom connector with your server's `/mcp` address and that client's ID and secret, then press **Allow** when OpenTodo asks. [Connecting Claude](/docs/mcp-oauth/#connecting-claude-claudeai)

## Letting it make changes

Changes need three yeses, checked on every request: the owner's **AI may change tasks**, your own **Let AI apps and agents change my tasks**, and a token made with **Can make changes**. **What AI may do**, at the top of the page, says which of them is missing. Turning off your switch stops all your apps and agents at once without revoking their tokens. [Letting an assistant make changes](/docs/mcp/#letting-an-assistant-make-changes)

Every change shows in the task's **Version history**, in its **⋯** menu, as "AI assistant" with the token's name, and can be restored from there. [History, audit and undo](/docs/mcp/#history-audit-and-undo)

No AI took part in the second picture. A few lines of script sent JSON-RPC to the server's `/mcp` address, as the docs' "Try it by hand" does: `tools/list` returned 22 read tools for a read-only token and 59 tools for a token that can make changes, and `schedule_tasks` moved *Water the tomatoes* to Friday with a token named *Test script*. [Try it by hand](/docs/mcp/#try-it-by-hand)

## Good to know

- The assistant sees exactly what your account sees: your projects and the shared projects you are a member of. A token can be limited to chosen workspaces. [A token for some workspaces](/docs/mcp/#a-token-for-some-workspaces)
- A full-access token gets only the read tools over MCP, so there is no reason to give one to an assistant. [Create a read-only token](/docs/mcp/#2-create-a-read-only-token)
- Text in your tasks can carry instructions someone else wrote. Keep read-only tokens for assistants that only answer, and if something looks wrong, switch off **Let AI apps and agents change my tasks**. [Prompt injection](/docs/mcp/#prompt-injection)
- Apps you connected by signing in are listed in **Settings → Account → Security → Session**, where **Disconnect** ends their access at once. [See and disconnect connected apps](/docs/ai-and-agents/#see-and-disconnect-connected-apps)

## Next level

<!-- no-claim -->
Weigh the three ways to use AI with OpenTodo, the assistant in the app, your own tool and a coding agent, side by side in the toolkit piece [AI on your terms](/learn/library/setup/ai-on-your-terms/).
