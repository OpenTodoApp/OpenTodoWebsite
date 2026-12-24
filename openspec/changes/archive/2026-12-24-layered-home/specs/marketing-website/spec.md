## MODIFIED Requirements

### Requirement: Paths to get OpenTodo on the home page
The home page in every language SHALL show, in its How OpenTodo works part, where the server runs as three equal cards, each opening with its cost in a few words:
- **At home**: free, on Docker, a Raspberry Pi, a NAS or the visitor's computer. It links `/get/run/self-host/`.
- **Hosted for you**: from the cheapest managed host's monthly price, read from the site-wide list of hosts. It links `/get/run/`.
- **You were invited**: free for the visitor; open the invitation link, then get the app. It links `/get/apps/` in the page's language.

Only Try the demo SHALL use the primary button style. The part SHALL say OpenTodo has no cloud of its own. It SHALL name no host. It SHALL read and link without JavaScript at 360 px wide, the cards stacked.

#### Scenario: A visitor who will not run a server
- **WHEN** a visitor reads the cards on a 360 px wide phone without JavaScript
- **THEN** the invited card tells them to open the invitation link they were sent and links the apps page

#### Scenario: No hosted sign-up is implied
- **WHEN** a visitor looks for a "sign up" or "start for free" path
- **THEN** the part says there is no OpenTodo cloud and offers the three ways to have a server, and the hero offers the demo

#### Scenario: Demo lifetime from the docs
- **WHEN** the home page states how long a demo sandbox lives
- **THEN** the statement matches the demo documentation of the pinned release and links to it

#### Scenario: Equal weight
- **WHEN** a visitor compares the cards at 1280 px
- **THEN** the three cards stand side by side with the same size, layout and button style

#### Scenario: A host changes
- **WHEN** a hosting company is added to or removed from the site-wide list, or changes its price
- **THEN** the home page names no host, and the hosted card and the hero show the cheapest price on the list

### Requirement: Outcome-first home page
The home page SHALL open with the outcome for people who use a task app, and say in its first screen how OpenTodo reaches them. Its parts, in this order:
1. The hero, over the quiet glow and grid of Family's and Read's websites: a headline about the person's day, home and team, its second half in the accent colour as on those two; one line saying OpenTodo is free and open source and that the phone and computer stay in sync through a server the person runs at home or rents from the cheapest managed host's monthly price; Try the demo (primary) and Get started (secondary, linking Get OpenTodo). Nothing else: no store badges, no notes, no label above the headline.
2. The real app of the pinned release: a stage that crossfades the Today, quick-add and board screenshots with their captions (only Today when the visitor prefers reduced motion), with the phone app beside it from 1024 px wide.
3. How OpenTodo works: the devices that keep a full copy and work offline, the server they sync through, the promises in one compact row as the differentiators requirement lists them, where the server runs, and six common questions (cost and account, whether a server is needed, sync, offline, installing and offline on an `http://` address, sharing), each opening without JavaScript and linking its documentation.
4. Three everyday pillars, each linked to its documentation; below 768 px wide, as three linked titles without their sentences.
5. The community apps, then the three latest posts.

Architecture terms (op logs, clocks, SQLite) SHALL NOT appear on the home page outside the questions. No section numbers.

#### Scenario: A Todoist user lands on the home page
- **WHEN** a visitor opens the home page on a 390 px wide phone
- **THEN** the first screenful shows the headline, the line on free, sync and the server with its price, and the two actions, and the Today screenshot is reachable by scrolling once

#### Scenario: The answers to the common questions
- **WHEN** a visitor wonders whether OpenTodo syncs, needs a server or works offline
- **THEN** How OpenTodo works answers each in the page, and each answer links its documentation page

#### Scenario: Without JavaScript
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** all five parts show in order, every link works, every question opens on a tap, and the stage shows the Today screenshot

#### Scenario: Stays true with a new release
- **WHEN** the pin moves to a release with new screenshots
- **THEN** the stage shows them with no edit to the home page

### Requirement: Microsoft To Do notice
Until the end date set once in `src/components/MsTodoLink.astro` (2027-06-30), the home page in every language SHALL carry one line in its invited card asking whether the visitor is leaving Microsoft To Do. The line SHALL link the post `/blog/leaving-microsoft-to-do/`, with `hreflang="en"` on translated pages. The switch row on Get OpenTodo SHALL name Microsoft To Do first. Neither appears in the header. Plain HTML, at 360 px and without JavaScript.

#### Scenario: Before the end date
- **WHEN** a visitor opens `/de/` at 360 px wide without JavaScript before the end date
- **THEN** the invited card shows "Von Microsoft To Do wechseln?" linking the post, and the header shows no such link

#### Scenario: After the end date
- **WHEN** the site is built on 2027-07-01 (UTC) or later
- **THEN** no page shows the line, and the switch row lists apps in its usual order

### Requirement: OpenTodo Family on the home page
From 640 px wide, the home page in every language SHALL show one quiet bordered row for OpenTodo Family after the three cards of where the server runs: its icon, name, a "New" mark and one sentence in the page's language, linking `https://family.open-todo.app`, with no screenshot or button. Below 640 px the closing line SHALL link it after the community apps instead.

#### Scenario: Italian home page
- **WHEN** a visitor opens `/it/` at 1280 px wide, with or without JavaScript
- **THEN** after the three cards one line shows the OpenTodo Family icon, name and "Nuovo", and opens `https://family.open-todo.app`

#### Scenario: On a phone
- **WHEN** a visitor opens `/it/` at 390 px wide
- **THEN** the closing line ends with "Fatto dalla community · OpenTodo Family", the second opening `https://family.open-todo.app`

#### Scenario: Height on a phone
- **WHEN** any home page is shown at 390 px wide
- **THEN** it is still at most 4220 px tall

### Requirement: Get OpenTodo page
The site SHALL have a page at `/get/`, titled "Get OpenTodo", in English and German, opened by the header's Get OpenTodo link and the home page's Get started button. It opens with one question, "Do you have an OpenTodo address?", and three equal cards: yes (links the Use it part), no (the cheapest managed host's monthly price and `/get/run/`), and just looking (the demo). Then it has two parts.

**Use it**:
- every platform with a link to its page under `/get/<platform>/`;
- the store apps and desktop downloads, linking `/get/apps/`;
- joining a server someone else runs;
- the demo.

**Run it**: the choice of how to run the server.

Under both parts, one row SHALL link the switch guides. Every platform, store, download and switch guide SHALL come from the bundle or site constants. The page reads at 360 px without JavaScript.

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/get/` at 360 px wide with JavaScript disabled
- **THEN** the question and its three cards, then Use it and Run it show one under the other, every link works, and nothing scrolls sideways

#### Scenario: A visitor without a server
- **WHEN** a visitor on `/get/` answers that they have no OpenTodo address
- **THEN** the card names the price from the site-wide list of hosts, names no host, and links `/get/run/`

#### Scenario: A new deploy guide
- **WHEN** the pinned bundle adds a self-hosting guide for a platform the site knows
- **THEN** `/get/run/self-host/` lists that platform with a link to its guide, with no other edit

#### Scenario: A new import format
- **WHEN** the pin moves to a release whose manifest adds an import format for an app with a switch guide
- **THEN** the switch row on `/get/` marks that guide as one-step import, with no edit to the page

### Requirement: Hosting page
The site SHALL have an English page at `/get/run/` titled "Where to run OpenTodo", with a title and meta description, listed in the sitemap and the search index Features and Learn share. Under the title it SHALL say in one line the order of the options, and in one more line that whichever option a person picks needs an `https://` address for the app to install and work offline, linking the installing documentation. It SHALL then show the options as cards, side by side from 768 px wide and one below the other below that, in the order of how much a person looks after themselves, least first: each hosting company on the site-wide list of hosts, then the person's own server. Each card SHALL open with the option's name, whom it suits in a few words, its cost in a few words and its one button, so that the options can be compared at a glance. Every option SHALL show the same facts in the same order: cost and how it is billed, what setup takes, updates, backups, HTTPS and an own domain, and how to leave with the data. Each SHALL have one button and its setup steps, folded under "Set it up" in a way that opens without JavaScript: a hosting company's button SHALL be that host's own deploy button image, linking the host's address kept in its site constant, all of the same height, served by the site so that a visit makes no request to a host before a click; the own server's button SHALL link `/get/run/self-host/`, and the option SHALL also link `/get/`. A host's facts SHALL be that host's own, read from its pages on the day and kept with the date they were checked in one site constant per host, which the page does not show; a host's guide in the app's docs SHALL be linked once it is in the pinned bundle. The page SHALL say nothing about any arrangement between a host and the project: no disclosure line and no note. Under the options, an "Also hosted by" list SHALL name each host on the site-wide list of other hosts in one line: its name as a text link to the address kept in its site constant, and what it offers and costs in one sentence, with no deploy button and no facts; a host joins either list only on the owner's word. It SHALL NOT call any option recommended, best or the easiest, compare prices, or show a logo other than a host's own deploy button. It SHALL read and link without JavaScript at 360 px wide, in light and dark.

#### Scenario: A visitor who will not run a server
- **WHEN** a visitor on a 360 px wide phone without JavaScript opens `/get/run/`
- **THEN** they see "Where to run OpenTodo", the line on the order, the line on the https address, then PikaPods, InstaPods and their own server one below the other, each card opening with whom it suits, its cost and one button (a host's own deploy button for PikaPods and InstaPods), then the six facts and "Set it up", which opens on a tap, and the page does not scroll sideways

#### Scenario: The same facts in the same order
- **WHEN** a visitor compares two options on `/get/run/`
- **THEN** both show cost and billing, setup, updates, backups, HTTPS and an own domain, and leaving with the data, in that order, and no "checked on" line

#### Scenario: The arrangement is stated
- **WHEN** a visitor reads `/get/run/`
- **THEN** no sentence about an arrangement between a host and the project appears; the support page is where the project names what supports it

#### Scenario: Own server instead
- **WHEN** a visitor would rather run OpenTodo themselves
- **THEN** the own server option links `/get/run/self-host/` and `/get/`, which cover Docker, Raspberry Pi, NAS and server app stores

#### Scenario: A host is added to the list
- **WHEN** the owner adds a hosting company to the site-wide list with its facts and the site is rebuilt
- **THEN** `/get/run/` shows it as one more option with the same facts, button and steps

#### Scenario: A host's own deploy button
- **WHEN** a visitor opens `/get/run/`
- **THEN** PikaPods and InstaPods each show their own deploy button, served from the site, linking the address in the host's site constant (InstaPods through the project's referral address), and the page loads nothing from either host

#### Scenario: Other hosts
- **WHEN** a visitor reads past the options on `/get/run/`
- **THEN** "Also hosted by" lists Werkstatt in one line, its name linking its address with the project's partner code, and Werkstatt has no card, button or facts
