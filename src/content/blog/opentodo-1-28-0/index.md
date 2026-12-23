---
title: "OpenTodo 1.28: your whole Obsidian vault"
summary: "The Obsidian plugin and ot vault now sync the tasks of a whole vault: folders become projects, and task lines stay where they are. A new server asks for its setup code by default."
publishedAt: 2026-12-23
author: raffaele
category: releases
release: 1.28.0
tags: [task-management, ownership]
---
<!-- no-claim -->
OpenTodo 1.28.0 is out, released on 23 December 2026. If you keep your tasks as checkboxes in Obsidian notes, they can now all be in OpenTodo too, without moving a single line.

## Your whole Obsidian vault, in sync

<!-- no-claim -->
![The project Acme inside Work, with the four tasks of the notes Kick-off and Research. The sidebar lists the projects Home, Work, Acme and Writing, one for each folder of the vault.](./vault-projects.webp)

Until now, the Obsidian plugin synced one folder of task files, the Markdown vault that came in [OpenTodo 0.10.0](/blog/opentodo-0-10-0/). Pick **The whole vault** in its **Folder sync** instead, and every `- [ ]` line in your notes becomes a task. Your folders become projects, so `Work/Acme/Kick-off.md` holds tasks of the project Acme inside Work. Each line stays where it is, in its note, and syncs both ways: tick it in Obsidian or complete it on your phone. See [Obsidian](/docs/obsidian/#sync-the-whole-vault).

Only task lines ever change. A new line gets a short id at its end, and the text around it, your front matter and your notes stay as they are. The first sync shows a preview, each note is backed up before its first change, and a sync that would move more than 20 tasks to the Trash waits for your yes. On a computer without Obsidian, `ot vault init --whole` does the same. See [A whole Obsidian vault](/docs/vault/#a-whole-obsidian-vault).

## Also new

- **A new server asks for its setup code.** Creating the owner account from another machine now needs the one-time code the server prints in its log, so nobody can claim a fresh server before you. See [Getting started](/docs/getting-started/).
- **Formulas and diagrams pass one more filter** before they are shown; nothing changes in how they look. See [Formulas and diagrams](/docs/formulas-and-diagrams/).
- **OpenTodo Family has its name in two words** in Settings and the guides.

## Fixed

- **Short Re-plan proposals keep their title visible** in narrow columns, on one line beside the time.

## Upgrading

Back up first, then replace the image or the binary and restart. There is no database migration. Servers that already have an owner are not affected by the setup code; on a new one, `OPENTODO_SETUP_CODE=off` brings back the old behaviour. Update the Obsidian plugin to 1.28.0 for [whole-vault sync](/docs/obsidian/#sync-the-whole-vault). The full list is in the [release notes](/changelog/#v1-28-0) and on [GitHub](https://github.com/OpenTodoApp/OpenTodo/releases/tag/v1.28.0).
