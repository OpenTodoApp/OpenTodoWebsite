---
title: Connect it to the rest
need: "I want my tasks where my other tools are."
query: to-do list integrations
seoTitle: "To-do list integrations: tokens, feeds, webhooks"
description: Give Home Assistant, n8n or a script a token, put your tasks in your calendar app, and tell another system the moment a task is done.
minutes: 10
sources: [/docs/integrate/, /docs/webhooks/, /docs/home-assistant/, /docs/n8n/, /docs/calendar-feeds/, /docs/calendar-sync/, /docs/cli/, /developers/docs/api/]
reuses: { idea: [washing-machine-done] }
clips:
  - name: webhook
    caption: In Settings → Integrations → Webhooks, private targets are allowed, a webhook for completed tasks is added to a receiver on the same network, and Send test comes back with HTTP 200.
shots:
  - name: delivery-log
    caption: The delivery log after a task was completed in Today, with the receiver's answer under the task.completed delivery.
  - name: new-token
    caption: A new API token named after the tool that will use it, with Full access, the kind Home Assistant and n8n ask for.
lastReviewed: 2026-12-04
---
<!-- no-claim -->
Your tasks are not the only thing you look at in a day. There is a calendar, perhaps a smart home, perhaps a chat where the team talks. You do not want to copy tasks between them by hand, and you do not want every tool to ask for your password. In this lesson you find the one page where OpenTodo connects to the rest, give a tool its own key, and watch a finished task reach another system.

## What you need

- OpenTodo in a browser, signed in as yourself, and one tool you want to connect, or just the wish to see how it works.
- For a webhook to a machine at home, the server owner, or to be the owner yourself. [Allowing receivers on your LAN](/docs/webhooks/#allowing-receivers-on-your-lan)

## Steps

1. Open **Settings → Integrations**. Calendar apps, calendar feeds and sync, issues, webhooks, API tokens and AI assistants each have a row there, with **Off** or a count beside them. [Integrate](/docs/integrate/)
2. For a tool that reads or changes your tasks, such as Home Assistant or n8n, open **API tokens**, choose **New token**, name it after the tool and pick **Full access**; **Read only** is enough for reports. Copy the token at once: it is shown only once. [Connect it](/docs/home-assistant/#connect-it)
3. To see your tasks in Google Calendar, Outlook or Apple Calendar, open **Calendar feeds** and choose **Create feed URL**, then subscribe to the address there. Anyone with the address can read the tasks in it, so treat it like a password. [Your tasks as a calendar](/docs/calendar-feeds/#your-tasks-as-a-calendar)
4. To tell another system when something changes, open **Webhooks** and choose **Add webhook**: the receiver's address, the events, and one project if you like. The signing secret is shown once, for the receiver to check that requests come from your server. [Webhooks](/docs/webhooks/)
5. A receiver at home, like Home Assistant at `http://192.168.x.x:8123`, is on a private network, which OpenTodo refuses by default. The owner switches on **Allow private network targets** on the same page. [Allowing receivers on your LAN](/docs/webhooks/#allowing-receivers-on-your-lan)
6. In the webhook's ⋯ menu, **Send test** sends a ping and shows the status code; **Delivery log** keeps the last 100 deliveries with their status and the start of the receiver's answer. In the clip the receiver is a small test program on the same machine, which answers each delivery with one line. [Delivery, retries and the log](/docs/webhooks/#delivery-retries-and-the-log)

## Which one to pick

- **Home Assistant** shows your lists as to-do lists, counts what is due and fires an event when a task changes; the idea [A task when the washing machine finishes](/learn/ideas/washing-machine-done/) uses it. [Home Assistant](/docs/home-assistant/)
- **n8n** creates and completes tasks from hundreds of other services, and starts a workflow when a task changes. [n8n](/docs/n8n/)
- **Calendar sync** writes dated tasks into your calendar as events, and moving an event there moves the task. The calendars it shows in Day and Week can each have a colour of your choice. [Calendar sync](/docs/calendar-sync/#calendar-colours)
- **The `ot` command** adds and completes tasks from a terminal or a script. It is a separate program for the machine you type on, not part of the server. [Install](/docs/cli/#install)

## Good to know

- A webhook to a plain `http://` address outside your own machine gets a warning, because the task content would cross the network unencrypted. [Secrets](/docs/webhooks/#secrets)
- A failed delivery is retried six times over about 27 hours; after 20 failed deliveries in a row the webhook is switched off until you enable it again. [Delivery, retries and the log](/docs/webhooks/#delivery-retries-and-the-log)
- **Allow private network targets** applies to every account on the server, so leave it off on a public server with many users. [Allowing receivers on your LAN](/docs/webhooks/#allowing-receivers-on-your-lan)
- Changes made by Home Assistant show in a task's history like changes from the API, and revoking the token stops them. [Which token](/docs/home-assistant/#which-token)

## Next level

Write your own connection: every route of the HTTP API, with authentication, the fields of a task and examples, is in the API reference. [HTTP API](/developers/docs/api/)
