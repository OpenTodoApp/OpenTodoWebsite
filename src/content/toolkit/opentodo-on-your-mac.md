---
title: OpenTodo on your own Mac
summary: No server and nothing to pay. Four lines in Terminal, and OpenTodo runs on the Mac you already have, with your tasks in a folder of your own.
lastReviewed: 2026-12-26
sources: [/docs/self-hosting/README/, /docs/self-hosting/configuration/, /docs/install-app/, /docs/install-https/, /docs/backups/]
templates: []
order: 3
---
<!-- no-claim -->
"Self-hosted" sounds like a rack of machines. It can be the laptop in front of you: OpenTodo is one program, and your Mac can run it. This page is for one person on one Mac, and says at the end what changes when you add a phone or your family.

## What you need

- A Mac with macOS 13 or later. <!-- no-claim -->
- To know its chip: open the Apple menu, then **About This Mac**. It says Apple M1, M2 and so on, or Intel. <!-- no-claim -->

## Start it

1. Open the **Terminal** app. It is in Applications, under Utilities. <!-- no-claim -->
2. Paste these lines and press Return. They make a folder called `opentodo` in your home folder, download the program into it and start it. [Install](/docs/self-hosting/README/#1-install)

   ```sh
   mkdir -p ~/opentodo && cd ~/opentodo
   curl -fL -o opentodo https://github.com/OpenTodoApp/OpenTodo/releases/latest/download/opentodo-darwin-arm64
   chmod +x opentodo
   OPENTODO_ADDR=127.0.0.1:8080 ./opentodo
   ```

   On an Intel Mac, write `amd64` instead of `arm64` in the second line. <!-- no-claim -->
3. Leave that window open, and open `http://localhost:8080` in your browser. Create your account: the first one is the owner. [First run](/docs/self-hosting/README/#2-first-run)

`OPENTODO_ADDR=127.0.0.1:8080` keeps OpenTodo to this Mac, so nobody else on a shared Wi-Fi can open it. [Configuration](/docs/self-hosting/configuration/)

## Give it an icon

In Safari on macOS Sonoma or later, choose **File → Add to Dock**. In Chrome or Edge, click the install icon at the right end of the address bar. OpenTodo then opens in its own window. [Installing the app](/docs/install-app/#windows-macos-linux-and-chromeos)

## Stop it and start it again

<!-- no-claim -->
OpenTodo runs as long as its Terminal window is open. To stop it, press Control and C in that window. To start it again, after a restart of the Mac for example, open Terminal and paste:

```sh
cd ~/opentodo && OPENTODO_ADDR=127.0.0.1:8080 ./opentodo
```

## Keep your tasks safe

Everything you write is in `~/opentodo/data`, on this Mac. If the disk fails and there is no copy, your tasks are gone. [Configuration](/docs/self-hosting/configuration/)

1. Open **Settings → Server → Backups** and select **Change settings**. [Backups](/docs/backups/#quick-start)
2. Pick **Folder on the server**. Here the server is your Mac, so give it a folder on an external disk, such as `/Volumes/MyDisk/opentodo-backups`. Left empty, the copies stay on the same disk as your tasks. [Folder on the server](/docs/backups/#folder-on-the-server)
3. Choose daily, save, then select **Back up now** to see the first one succeed. A backup that was due while OpenTodo was stopped runs shortly after it starts again. [Schedule and retention](/docs/backups/#schedule-and-retention)

## Update it

Stop OpenTodo, then paste these lines (with `amd64` on an Intel Mac). Your tasks stay where they are, and the database updates itself at the start. [Upgrading](/docs/self-hosting/README/#5-upgrading)

```sh
cd ~/opentodo
curl -fL -o opentodo-new https://github.com/OpenTodoApp/OpenTodo/releases/latest/download/opentodo-darwin-arm64
chmod +x opentodo-new && mv opentodo-new opentodo
OPENTODO_ADDR=127.0.0.1:8080 ./opentodo
```

## When you want it on your phone too

A phone needs two things this setup does not have: a Mac that is awake whenever the phone wants to sync, and an address that starts with `https://`. Tailscale, a private network between your own devices, can give your Mac that address. [Install and offline on an http address](/docs/install-https/)

<!-- no-claim -->
For a family, a computer that stays on at home is the better place: an old laptop, or [a Raspberry Pi](/learn/library/setup/raspberry-pi/). [Your first server](/learn/library/setup/your-first-server/) starts from zero.

Moving there later loses nothing: back up on the Mac, then restore that file on the new server. [Restore](/docs/backups/#restore)

## If something goes wrong

- **"address already in use":** another program has port 8080. Write `127.0.0.1:8090` instead in the start line, and open `http://localhost:8090`. [Configuration](/docs/self-hosting/configuration/)
- **"bad CPU type in executable":** the download is for the other chip. Download again, with `arm64` for Apple or `amd64` for Intel. <!-- no-claim -->
- **The page does not open:** look at the Terminal window. If it is closed, OpenTodo is stopped: start it again. <!-- no-claim -->
- **Anything else:** ask on [Discord](https://discord.gg/mmSsuCRduD). <!-- no-claim -->
