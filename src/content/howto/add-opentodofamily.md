---
title: Add OpenTodo Family for the people you live with
query: install opentodofamily
summary: OpenTodo Family is a separate app for a household, kept in a workspace of your OpenTodo. Start both with one Compose file, or add it beside the OpenTodo you run.
lastReviewed: 2026-12-18
sources: [/docs/self-hosting/docker/, /docs/workspaces/]
group: Run the server
audience: operator
minutes: 10
order: 53
related: [invite-people-to-your-server, update-the-server]
---
## What you need

- A computer that stays on, with Docker. Everything OpenTodo Family shows is kept in a [workspace](/docs/workspaces/) of an OpenTodo server, version 1.18 or later. [Install OpenTodo Family](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/install.md)
- Five minutes to look at it first? The [demo](https://demo-family.open-todo.app) keeps everything in your browser. [OpenTodo Family](https://family.open-todo.app)

## No OpenTodo yet

1. In an empty folder, download the Compose file of the latest release and start it: `docker compose up -d`. It starts OpenTodo Family on port 8081 and OpenTodo on port 8080, with nothing to set. [Start it](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/install.md#1-start-it)
2. From a phone or a computer at home, open the address of that computer with `:8081` and choose **Create the home**. Your name, email and password make one account for both apps, and you own both. [Create the home](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/install.md#2-create-the-home)
3. Add the others from **People**. Small children can be added there without an account. [People](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/using.md#people)

On CasaOS, ZimaOS, Runtipi, Synology or Dokploy, a ready file starts both too. [Family and OpenTodo together](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/platforms.md#family-and-opentodo-together)

## OpenTodo already running

1. Start only OpenTodo Family beside it, with the image `ghcr.io/opentodoapp/opentodofamily`. [Already have OpenTodo?](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/install.md#already-have-opentodo)
2. Open its address and say where your OpenTodo is, as that server reaches it: the machine's address, such as `http://192.168.1.10:8080`, not `localhost`. Away from the home network it first asks for a code from its log. [With an OpenTodo you already have](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/install.md#with-an-opentodo-you-already-have)
3. Sign in with the account that owns the workspace of your home, choose it, and say who lives with you. [Workspaces](/docs/workspaces/)

## Good to know

- Chores, shopping, meals and dates are ordinary projects and tasks in that workspace, so they also show in OpenTodo and its apps. [What is in OpenTodo](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/in-opentodo.md)
- Over `https`, phones can install OpenTodo Family and open it without a network. [Use https](https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/server.md#https)
- OpenTodo Family is new and has not lived in many homes yet. Tell us what you find. [Issues](https://github.com/OpenTodoApp/OpenTodoFamily/issues)
