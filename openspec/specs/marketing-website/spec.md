# marketing-website Specification

## Purpose
The marketing pages of the website: the home page, features, switch pages, the trust pages and the tools, which give a first-time visitor what they need to decide about OpenTodo and the ways to get it.

## Requirements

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

### Requirement: About and trust page
The site SHALL have a page at `/about/` that says who maintains OpenTodo, when it was first and last released, what the licence means in plain words, where the security policy and the specifications are, how long the demo keeps a sandbox, what this website collects, and how to leave with one's data. Maintainer details SHALL come from the authors file and release dates from the bundle's changelog. The page SHALL be in the footer and SHALL read fully at 360 px wide without JavaScript.

#### Scenario: Release history follows the bundle
- **WHEN** a bundle with a newer release is pinned
- **THEN** the about page names the newer release and its date without any edit in this repository

#### Scenario: App statements are sourced
- **WHEN** the about page states what the app does, for example that data can be exported
- **THEN** the statement links to the documentation page of the pinned release

#### Scenario: Security policy one click away
- **WHEN** a visitor on the about page wants to report a vulnerability
- **THEN** a link leads to the app's security policy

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

### Requirement: Differentiators and proof on the home page
The home page SHALL present the differentiators (one server for a whole household, full offline use, optional end-to-end encryption, AI only on the person's terms with their own model, leaving at any time), each linked to its documentation or guide, real screenshots of the pinned release, and a path that links to the self-hosting page.

#### Scenario: Technical detail is one click away
- **WHEN** a visitor wants to know how sync works
- **THEN** a link from the home page leads to the self-hosting page with the interactive sync demo

### Requirement: Switch calls to action follow the importers
A "Switch from <app>" call to action SHALL appear only for apps whose named import format is released in the version the site describes, and SHALL lead to that app's switch guide. For other apps the site SHALL link to the general import guide instead and SHALL NOT promise a one-step switch.

#### Scenario: Importer not yet released
- **WHEN** the site is built while the Linear import format is not in the released version
- **THEN** the Linear switch guide links to the general import guide and shows no "Switch from Linear" button

### Requirement: Audience pages
The site SHALL have a self-hosting page with the sync demo, footprint, container, Coolify and one-click install instructions, and a technical entry point, "Developers" at `/developers/`, with groups of link rows: how it works (architecture, sync protocol, offline and sync, shared contracts), building on it (the API, the command line, MCP, webhooks, CalDAV), what it promises (stability, performance budgets, the roadmap, the changelog), security (the Security page, end-to-end encryption) and releases and source (verifying the image, downloads and Android app, the repository, the open specifications). Every row SHALL link the pinned docs or the repository, read at 360 px wide without JavaScript, and add nothing to the home page. Both SHALL be linked from the footer of every page.

#### Scenario: Navigation
- **WHEN** a visitor is on any page
- **THEN** the footer links Self-host and Under the hood

### Requirement: Consistent visual language
Every page SHALL use the app's colours, typeface, line icons and real screenshots, and follow the visitor's light or dark preference; emoji and Unicode symbols SHALL NOT be icons. In plain CSS, at every width and without JavaScript, pages SHALL follow the app's flat look: surface and canvas tokens, hairlines instead of shadows except on floating panels, no decorative gradients, no imitation browser chrome, and grey for navigation state, every colour from the bundle's tokens.

#### Scenario: No emoji icons
- **WHEN** the website check scans the built pages
- **THEN** it reports any emoji or symbol used as an icon in navigation, feature lists or buttons

#### Scenario: Dark preference
- **WHEN** a visitor whose system prefers dark opens a switch guide
- **THEN** the page and its screenshots are shown in their dark variants

#### Scenario: Flat look follows the bundle
- **WHEN** the bundle pin moves to a release with a different canvas, surface or border token and the site is rebuilt
- **THEN** every band, frame and hairline uses the new values with no edit in this repository, and no card, button or screenshot has a shadow

#### Scenario: Current page in the navigation
- **WHEN** a visitor opens the blog at 1280 px wide
- **THEN** the Blog link in the header is marked with the grey selected surface and strong text, not with the accent colour

### Requirement: Fast, private and accessible pages
Every page SHALL work without JavaScript for reading and navigation, SHALL load no third-party scripts other than the site's self-hosted analytics, and SHALL meet WCAG 2.2 AA in light and dark at widths from 360 px, without horizontal scrolling.

#### Scenario: Reading without scripts
- **WHEN** a visitor opens the Todoist switch guide with JavaScript disabled
- **THEN** the full text and links are readable and work

#### Scenario: Accessibility check
- **WHEN** the website check runs an automated accessibility audit on every page in light and dark
- **THEN** it fails on any serious or critical violation

### Requirement: Quick-add playground
The site SHALL offer a quick-add playground that shows, for a typed line, the chips the app would show and the title it would save, following the quick add reference of the pinned release. It SHALL say it is a miniature in English and link the reference and the demo. Without JavaScript it SHALL show a table of examples.

#### Scenario: A full line
- **WHEN** a visitor types `Call Sam tomorrow at 3pm #work @call p2 +45m`
- **THEN** chips for the date and time, the project, the label, the priority and the estimate appear and the title reads "Call Sam"

#### Scenario: Quoted text
- **WHEN** a visitor types `Watch "Next Friday" tomorrow`
- **THEN** only the date chip appears and the title reads "Watch Next Friday"

### Requirement: Filter playground
The site SHALL offer a filter playground that applies a typed query to a sample list of tasks following the filter language of the pinned release, showing completed tasks only when the query names them and keeping the previous results on a query it cannot read. Without JavaScript it SHALL show the sample list.

#### Scenario: Overdue in the Inbox
- **WHEN** a visitor types `overdue & no project`
- **THEN** only the sample tasks that are overdue and have no project remain, with a count

#### Scenario: Unfinished query
- **WHEN** a visitor types `@call &`
- **THEN** an error line says the query cannot be read yet and the previous results stay

### Requirement: Server planner
The site SHALL offer a planner that, from a few answers about the server, produces a checklist with a documentation link per step, a `docker-compose.yml` using only variables documented for the pinned release and its image line, and a reverse-proxy snippet when needed. It SHALL quote the documented footprint as its "is it enough" answer, SHALL store or send nothing, and SHALL show the most common setup without JavaScript.

#### Scenario: Grammar coverage
- **WHEN** a visitor types `(@call | @errand) & due <= 7 days` or `##Work & !completed`
- **THEN** brackets, `|`, `!`, `##` and the date comparison are applied as the reference describes

#### Scenario: Cloudflare in front
- **WHEN** a visitor chooses Cloudflare's proxy
- **THEN** the compose file sets the trusted proxies to `cloudflare` and the checklist explains why

#### Scenario: Raspberry Pi
- **WHEN** a visitor chooses a Raspberry Pi
- **THEN** the compose file mounts a bind-mounted data folder and the first step is the ownership command from the documentation

#### Scenario: Secrets never real
- **WHEN** single sign-on or email to task is chosen
- **THEN** the generated values for secrets are placeholders and the page recommends file-based secrets

### Requirement: Accessibility statement
The site SHALL have a page at `/accessibility/` stating the target (WCAG 2.2 AA in light and dark from 360 px, with and without JavaScript), how it is checked on every change, what the statement does not cover (the documentation served from the bundle and the app itself), known limitations, a review date and how to report a problem. It SHALL be linked from the footer of every page.

#### Scenario: Reporting a problem
- **WHEN** a visitor cannot use a page
- **THEN** the statement gives a reporting channel and says what to include

#### Scenario: Docs excluded honestly
- **WHEN** a visitor asks whether the docs are covered
- **THEN** the statement says they come from the app project and are outside this site's audit

### Requirement: Demo status page
The site SHALL have a page at `/status/` describing the demo as the demo documentation of the pinned release does (sandbox lifetime, the nightly reset, what is switched off, isolation), linking the demo's health endpoint as the live check, and telling an expired sandbox apart from an outage. The page SHALL make no request on the visitor's behalf.

#### Scenario: Expired sandbox
- **WHEN** a visitor sees "Your demo sandbox has expired"
- **THEN** the status page says it is the time limit or the nightly reset, not an outage, and what to do

#### Scenario: Version differs
- **WHEN** the demo runs a version other than the one the site describes
- **THEN** the page says the health endpoint names the demo's version and which version the site describes

### Requirement: Five-destination navigation
From 768 px wide, the header SHALL show the logo, then Features, Learn, Get OpenTodo, Hosting, Community, Blog and Docs on one line, then one primary action, Try the demo, and nothing else, except the announcement link below.

Below 768 px the header SHALL show the logo, Try the demo and a menu button. Its panel opens without JavaScript, by keyboard and pointer, and lists the announcement link first, then the same destinations, and nothing else.

A page whose address belongs to a destination SHALL mark that destination as current, and only that one:
- Features: `/features/` and `/themes/`;
- Learn: `/learn/`;
- Get OpenTodo: `/get/`, except what Hosting and Community own;
- Hosting: `/get/run/` (where to run OpenTodo, self-hosting and the server planner);
- Community: `/get/community/` (the community apps and each one's page);
- Blog: `/blog/` and `/changelog/`;
- Docs: `/docs/` and `/developers/`.

When two destinations own an address, the one with the longer prefix is current. Any other page SHALL mark none. The language switch, the Star link and community links SHALL be in the footer, not the header. The header SHALL NOT link PikaPods or another host.

The header SHALL carry one announcement link, "New: OpenTodo Family" ("Neu: OpenTodo Family" on German pages), leading to `https://family.open-todo.app`, styled as a soft accent pill so that it stands out a little from the destinations. From 1200 px wide it SHALL sit between the destinations and Try the demo; below 768 px it SHALL be the first entry of the phone menu; between 768 and 1199 px, where the destinations and Try the demo fill the line, it SHALL NOT be shown. It is not a destination: it SHALL NOT be marked current, and the five-to-seven-destination limit does not count it. Removing or replacing it is a change to this requirement.

#### Scenario: Learn without JavaScript on a laptop
- **WHEN** a visitor at 1280 px wide with JavaScript disabled activates Learn with the keyboard
- **THEN** the Learn page opens and links the paths, the ideas and the library

#### Scenario: Blog follows the content
- **WHEN** no post is published
- **THEN** the header and the phone menu list no Blog link, as the blog specification requires

#### Scenario: Phone menu
- **WHEN** a visitor on a 360 px wide screen without JavaScript opens the menu
- **THEN** it shows New: OpenTodo Family, then Features, Learn, Get OpenTodo, Hosting, Community, Blog and Docs and nothing else, each works, and Try the demo stays visible in the bar

#### Scenario: Current destination deep in a hub
- **WHEN** a visitor opens `/learn/library/how-tos/add-a-passkey/`
- **THEN** Learn is marked as the current page on desktop and in the phone menu, and no other header item is

#### Scenario: A page outside the hubs
- **WHEN** a visitor opens `/about/`
- **THEN** no header item is marked current

#### Scenario: Hosting is current on its page
- **WHEN** a visitor opens `/get/run/`, the page that `/hosting/` became, or `/get/run/self-host/`
- **THEN** the header's Hosting link, on desktop and in the phone menu, is marked as the current page, and Get OpenTodo is not

#### Scenario: Get OpenTodo outside hosting
- **WHEN** a visitor opens `/get/apps/`
- **THEN** Get OpenTodo is marked as the current page, and Hosting is not

#### Scenario: Tablet width
- **WHEN** the header is shown at 768 px wide in English and in German
- **THEN** every header item stays on one line and the page does not scroll sideways

#### Scenario: Community is current on the community apps
- **WHEN** a visitor opens `/get/community/` or `/get/community/dayline/`
- **THEN** the header's Community link, on desktop and in the phone menu, is marked as the current page, and Get OpenTodo is not

#### Scenario: The announcement on a laptop
- **WHEN** a visitor opens `/` or `/de/` at 1280 px wide with JavaScript disabled
- **THEN** the header shows the destinations, then the pill "New: OpenTodo Family" (or "Neu: OpenTodo Family"), then Try the demo, on one line, and the pill opens `https://family.open-todo.app`

#### Scenario: No announcement where it does not fit
- **WHEN** the header is shown at 1024 px wide in German
- **THEN** it shows no announcement link, and every destination and Try the demo stay on one line

### Requirement: Features page
The site SHALL have a features overview at `/features/` and one page per group at `/features/<group>/`, on the catalog layout Learn shares. The overview SHALL show each group's first five features with the group's count and a link to its page, then the integrations, the apps it imports from and that nothing costs extra; a group's page SHALL list all its features. Every feature SHALL have a one-line description and link its documentation page in the pinned bundle. The header's Features link SHALL open this page. The page SHALL read without JavaScript and at 360 px wide, with each description under its feature's name.

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/features/` at 360 px wide with JavaScript disabled
- **THEN** every group, its first features and the link to the group's page are shown and work, the rail reaches every group, and the page does not scroll sideways

### Requirement: Feature list follows the pinned release
The feature list SHALL come from one data module whose entries name their documentation page and the first release that has it. Entries newer than the pinned release SHALL be left out, a shipped entry whose documentation page is missing from the bundle SHALL fail the build, and the import apps SHALL come from the bundle manifest's import formats.

#### Scenario: A feature from a later release
- **WHEN** the site is built against a bundle older than a feature's first release
- **THEN** the features page does not list it, and the count in the page head leaves it out

#### Scenario: A docs page is renamed
- **WHEN** a listed feature's documentation page no longer exists in the pinned bundle
- **THEN** the build fails naming the feature and the missing page

### Requirement: Security and trust page
The site SHALL have a page at `/security/`, linked as "Security" from the footer's Project group on every page and from About's security section, with four groups of link rows: how to report a vulnerability privately (GitHub's private reporting, per the app's security policy); what protects the data (the security policy, account security, end-to-end encryption and its threat model, no telemetry with the map provider named); how to check what you run (image and download verification, Android app verification, the source); and what is being written for 1.0 (the threat model, how changes are verified, an independent review), marked as not yet published until the app repository publishes them under `docs/security/`, at which point the rows SHALL link them. Every statement SHALL link the document that backs it. The page SHALL read at 360 px wide without JavaScript, in light and dark.

#### Scenario: Before the threat model is published
- **WHEN** the pinned bundle has no `docs/security/` pages
- **THEN** the "Being written for 1.0" rows carry no link and a note names the work in review

#### Scenario: Verifying an image
- **WHEN** a visitor follows "Verify the image and downloads"
- **THEN** the Docker guide opens at its verification section

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/security/` at 360 px wide with JavaScript disabled
- **THEN** every group and link is readable and works, and the page does not scroll sideways

### Requirement: How to run the server
The Run it part of the Get OpenTodo page (`/get/`) SHALL show a choice titled "How do you want to run it?" with two options of the same layout and button style, in this order:
1. "On your own hardware": free and in full control, linking Docker, the binary, Raspberry Pi, NAS and server app stores, and `/get/run/self-host/`.
2. "Managed hosting": linking `/get/run/`, where each host is described.

It SHALL NOT call an option recommended or the easiest way. The header and navigation SHALL NOT link a host. The choice SHALL read at 360 px wide without JavaScript, the options stacked.

#### Scenario: A visitor who will not run a server
- **WHEN** a visitor reads the choice on `/get/` at 360 px wide without JavaScript
- **THEN** they see "On your own hardware" first and "Managed hosting" second, each with one button of the same style, and the managed option opens `/get/run/`

#### Scenario: A host is added
- **WHEN** the owner adds a hosting company to the site-wide list
- **THEN** the choice on `/get/` stays the same and `/get/run/` shows the new host

#### Scenario: The wording changes
- **WHEN** the maintainer changes the text of the managed hosting option
- **THEN** one site constant changes and `/get/` shows the new wording

### Requirement: Hosting page
The site SHALL have an English page at `/get/run/` titled "Where to run OpenTodo", with a title and meta description, listed in the sitemap and the search index Features and Learn share. Under the title it SHALL say in one line the order of the options, and in one more line that whichever option a person picks needs an `https://` address for the app to install and work offline, linking the installing documentation. It SHALL then show the options as cards, side by side from 768 px wide and one below the other below that, in the order of how much a person looks after themselves, least first: each hosting company on the site-wide list of hosts, then the person's own server. Each card SHALL open with the option's name, whom it suits in a few words, its cost in a few words and its one button, so that the options can be compared at a glance. Every option SHALL show the same facts in the same order: cost and how it is billed, what setup takes, updates, backups, HTTPS and an own domain, and how to leave with the data. Each SHALL have one button and its setup steps, folded under "Set it up" in a way that opens without JavaScript: a hosting company's button SHALL be that host's own deploy button image, linking the host's address kept in its site constant, all of the same height, served by the site so that a visit makes no request to a host before a click; the own server's button SHALL link `/get/run/self-host/`, and the option SHALL also link `/get/`. A host's facts SHALL be that host's own, read from its pages on the day and kept with the date they were checked in one site constant per host, which the page does not show; a host's guide in the app's docs SHALL be linked once it is in the pinned bundle. Beside the link of every host that pays the project a share of its revenue, in its card or its line, the page SHALL say so in one sentence: "<host> shares part of its revenue with OpenTodo." Whether a host pays SHALL be kept in its site constant, and a host that pays nothing SHALL have no such sentence. Under the options, an "Also hosted by" list SHALL name each host on the site-wide list of other hosts in one line: its name as a text link to the address kept in its site constant, and what it offers and costs in one sentence, with no deploy button and no facts; a host joins either list only on the owner's word. It SHALL NOT call any option recommended, best or the easiest, compare prices, or show a logo other than a host's own deploy button. It SHALL read and link without JavaScript at 360 px wide, in light and dark.

#### Scenario: A visitor who will not run a server
- **WHEN** a visitor on a 360 px wide phone without JavaScript opens `/get/run/`
- **THEN** they see "Where to run OpenTodo", the line on the order, the line on the https address, then PikaPods, InstaPods and their own server one below the other, each card opening with whom it suits, its cost and one button (a host's own deploy button for PikaPods and InstaPods), then the six facts and "Set it up", which opens on a tap, and the page does not scroll sideways

#### Scenario: The same facts in the same order
- **WHEN** a visitor compares two options on `/get/run/`
- **THEN** both show cost and billing, setup, updates, backups, HTTPS and an own domain, and leaving with the data, in that order, and no "checked on" line

#### Scenario: The arrangement is stated
- **WHEN** a visitor reads `/get/run/`
- **THEN** PikaPods and InstaPods each say under their button "<host> shares part of its revenue with OpenTodo.", Werkstatt says it at the end of its line, and the own server says nothing of the kind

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
- **THEN** "Also hosted by" lists Werkstatt in one line, its name linking its address with the project's partner code and the line ending with that sentence, and Werkstatt has no card, button or facts

### Requirement: Build your own client page
The site SHALL have an English page at `/developers/build/`, "Build your own client", listed in the sitemap, linked from the Developers page and from the footer's Developers group. It SHALL show, as groups of link rows: three ways in (the REST API, the sync protocol, webhooks with MCP), each linking its docs page of the pinned release; where to start, saying that a client signs in with an API token the person creates and that there is no sign-in flow for other apps, and linking the client guide and the OpenAPI description; the clients to learn from (the `ot` command line, the Obsidian plugin, the n8n nodes, the browser extension and the Home Assistant integration), each with what it uses, its docs page and its source; and community clients. Anything the page links that is not in the pinned release SHALL be linked on GitHub and labelled "On GitHub, not in a release yet", and the guide SHALL link its docs page once the pinned bundle has it. Community clients SHALL come from a list committed in the website repository, which anyone can add to by pull request, and each SHALL be marked "Not vetted by OpenTodo"; while the list is empty the page SHALL say "None yet". The page SHALL say how to be listed: the repository topic `opentodo-client` and a pull request adding the client to the list. The build SHALL NOT call GitHub. The page SHALL read and link without JavaScript at 360 px wide, in light and dark.

#### Scenario: A developer looking for a way in
- **WHEN** a visitor on a 360 px wide phone without JavaScript opens `/developers/build/`
- **THEN** they see the three ways in, how a client signs in, the guide, the OpenAPI description and the clients to learn from, each linked, and the page does not scroll sideways

#### Scenario: Not released yet
- **WHEN** the pinned release has no client guide
- **THEN** the guide links the file on GitHub with the label "On GitHub, not in a release yet", and once a pinned release has the guide, it links its docs page without the label

#### Scenario: No community clients yet
- **WHEN** the committed list is empty
- **THEN** the community clients group says "None yet" and how to be listed

#### Scenario: A client is added
- **WHEN** a pull request adds a client to the list and the site is rebuilt
- **THEN** the community clients group shows it as a link row marked "Not vetted by OpenTodo"

#### Scenario: Found from the technical pages
- **WHEN** a visitor opens the Developers page or any page's footer
- **THEN** each links `/developers/build/`

### Requirement: Press kit page
The site SHALL have a Press kit page at `/press-kit/`, linked from the footer, whose first section offers OpenTodo's brand assets for download.
- **Each asset:** a preview on a background it is meant for, its intended use, and one download link per file format and size.
- **Also shown:** the usage rules and the licence.
- **Source:** the files SHALL be the pinned bundle's `brand/` files, served by the site under `/brand/`, so the page always offers the logo of the release the site describes. With a bundle that carries the brand kit (`brand/kit/`), the page SHALL offer every kit file. With an older bundle, it SHALL offer the brand files that bundle has, and no link SHALL point to a file the bundle lacks.
- **Layout:** at 360 px the previews stack in one column, and every preview and link works without JavaScript.

#### Scenario: A journalist needs the logo for a dark slide
- **WHEN** someone opens the press kit on a site pinned to a release with the brand kit
- **THEN** they find the lockup on dark with an SVG link and two PNG sizes, each link downloads that file from the release's bundle, and the page names the use and the licence

#### Scenario: Pinned to a release without the kit
- **WHEN** the site is pinned to v0.22.0, whose bundle has no `brand/kit/`
- **THEN** the page offers that release's colour mark, mono mark, wordmark and 512 px icon, and the link check finds no broken link

#### Scenario: Phone without JavaScript
- **WHEN** the page is opened at 360 px with JavaScript turned off
- **THEN** every preview is visible in one column and every download link works

### Requirement: API reference
When the pinned release bundle carries `api/openapi.json`, the site SHALL publish an API reference rendered from it at build time:
- an index at `/developers/api/` that lists the groups of routes with their number of routes and links the shared schemas;
- one page per group at `/developers/api/<group>/`;
- a page of the shared schemas at `/developers/api/schemas/`.

For each route, the group page SHALL show:
- the method and path;
- the summary;
- whether it takes a token or a session, or no authentication;
- its description;
- its path parameters, and its request and response fields as tables of name, type, whether required, and description.

A type that names a shared schema SHALL link to it. The pages SHALL be static HTML with no script and no request to another site, SHALL read at 360 px wide without JavaScript and without sideways scrolling, and SHALL take every fact from the pinned description.

While the pinned bundle has no description, no reference page SHALL be built and no page SHALL link to one. The Developers page SHALL link the reference when it exists.

#### Scenario: A route on a phone
- **WHEN** a visitor opens the page of the group that holds the task routes, at 360 px wide without JavaScript
- **THEN** they see `POST /api/v1/tasks` with its summary, its authentication and a table of its request fields, and the page does not scroll sideways

#### Scenario: A release without a description
- **WHEN** the site is built against a bundle whose release has no `api/openapi.json`
- **THEN** no page exists under `/developers/api/` and the Developers page has no link to it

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

### Requirement: Developers page
The site SHALL have an English page at `/developers/`, titled "Build on OpenTodo". It holds the groups of link rows that Under the hood had (how it works, building on it, what it promises, security), plus:
- the API reference, when the pinned bundle carries it;
- Build your own client;
- the integrations and plugins that the Ecosystem page listed, each with its status and docs link;
- the changelog;
- the demo status.

Every row SHALL link a page of the site or a docs page of the pinned release. Docs is marked current in the header, the footer's Developers group links the page, and it reads at 360 px without JavaScript.

#### Scenario: A developer on a phone
- **WHEN** a visitor opens `/developers/` at 360 px wide without JavaScript
- **THEN** every group is shown as link rows that work, and the page does not scroll sideways

#### Scenario: A plugin is released
- **WHEN** the pinned release's docs add a plugin page that the integrations list names
- **THEN** its row links that docs page and shows it as available, with no other edit

### Requirement: API reference navigation
Every page under `/developers/api/` SHALL show:
- a breadcrumb "Developers / API reference / <group>";
- a list of every group, as a rail from 900 px wide and as a closed disclosure above the content below that, with the current group marked.

Each group page SHALL open with a list of its routes (method and path) linking each route's section. The group's description SHALL come first in at most two sentences, with implementation notes in a closed disclosure. Without JavaScript the disclosures open by keyboard and pointer.

#### Scenario: Finding a route on a phone
- **WHEN** a visitor at 360 px wide without JavaScript opens `/developers/api/calendar-sync/`
- **THEN** the route list shows `GET /api/v1/calendar-sync/connections` among the others and following it jumps to that route, without sideways scrolling

#### Scenario: Another group
- **WHEN** a visitor opens the groups disclosure on that page and chooses Routines
- **THEN** `/developers/api/routines/` opens with Routines marked current

### Requirement: Microsoft To Do notice
Until the end date set once in `src/components/MsTodoLink.astro` (2027-06-30), the home page in every language SHALL carry one line in its invited card asking whether the visitor is leaving Microsoft To Do. The line SHALL link the post `/blog/leaving-microsoft-to-do/`, with `hreflang="en"` on translated pages. The switch row on Get OpenTodo SHALL name Microsoft To Do first. Neither appears in the header. Plain HTML, at 360 px and without JavaScript.

#### Scenario: Before the end date
- **WHEN** a visitor opens `/de/` at 360 px wide without JavaScript before the end date
- **THEN** the invited card shows "Von Microsoft To Do wechseln?" linking the post, and the header shows no such link

#### Scenario: After the end date
- **WHEN** the site is built on 2027-07-01 (UTC) or later
- **THEN** no page shows the line, and the switch row lists apps in its usual order

### Requirement: Home page length
The home page in every language SHALL have exactly the five parts the outcome-first requirement lists, and at 390 px wide its height SHALL be at most five screen heights of 844 px. The home page SHALL NOT list features, integrations or import apps by name. It links the features page for them.

#### Scenario: A part is added
- **WHEN** a change adds a sixth part to the home page
- **THEN** the browser test fails naming the page and the part count

#### Scenario: Too long on a phone
- **WHEN** the home page at 390 px wide is taller than 4,220 px
- **THEN** the browser test fails naming the language and the height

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

### Requirement: Integrations map
The Integrations feature group page, `/features/integrations/` and its German twin, SHALL show an integrations map instead of the group's rows: what comes into the server; the server itself, with no telemetry (linked to the architecture docs), each integration off until turned on, and what works both ways; and what goes out. Every entry on the map SHALL link its card on the same page. The page SHALL work without JavaScript and read at 360 px wide with the map stacked, in light and dark.

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/features/integrations/` at 360 px wide with JavaScript disabled and selects Home Assistant on the map
- **THEN** the page scrolls to the Home Assistant card, and the page does not scroll sideways

### Requirement: Integration cards
Below the map, one card per integration, grouped by direction, SHALL say whether it is built in, an official plugin or a community app, what it does in one line, what it works with (other apps named in text only, no logos), what leaves the visitor's server and who turns it on, and SHALL link its guide.

#### Scenario: Reading a card
- **WHEN** a visitor reads the Home Assistant card
- **THEN** it says it is an official plugin, that nothing leaves the server and that the visitor installs it and pastes a token, and links its guide

### Requirement: Integrations follow the pinned release
The integrations SHALL be defined once in `src/lib/integrations.ts` with a German twin, each naming its documentation page of the pinned bundle and the first release that has it. An entry newer than the pinned release SHALL be left out, a shipped entry whose page is missing SHALL fail the build, and the rail's Integrations count SHALL be the number of entries shown.

#### Scenario: A guide is renamed
- **WHEN** an entry's documentation page no longer exists in the pinned bundle
- **THEN** the build fails naming the entry and the missing page

### Requirement: OpenTodo Family has its own website
OpenTodo Family SHALL be described on its own website, `https://family.open-todo.app`, and not on this one: this site SHALL only name it, with its icon and at most one sentence, and link there. Its former page, `/get/family/`, SHALL redirect there permanently.

#### Scenario: An old link
- **WHEN** a visitor opens `/get/family/` or `/get/family`
- **THEN** they are sent to `https://family.open-todo.app`

### Requirement: Impressum
The site SHALL have an Impressum (legal notice) at `/impressum/` with the name, postal address and email address of who is responsible for it, as the maintainer gave them, from one place in the site constants. Every page SHALL link it as "Impressum" in the last line of the footer, visible at phone width without opening a menu. The email address SHALL be text and a link. The privacy policy SHALL name the same person, address and email, from the same constants, as responsible for the data of the site and the public demo, and link the Impressum. The page SHALL read at 360 px wide and without JavaScript.

#### Scenario: Looking for who runs the site
- **WHEN** a visitor at 360 px, without JavaScript, chooses "Impressum" in the footer of any page
- **THEN** they read the name, the postal address and info@open-todo.app

#### Scenario: Who is responsible for the data
- **WHEN** a visitor at 360 px, without JavaScript, opens the privacy policy
- **THEN** it says who is responsible, with the postal address and info@open-todo.app, and links the Impressum

### Requirement: App signing keys
The Security page SHALL have a section "App signing keys" at `#app-signing` that lists the official keys of the signed web app, release and recovery, each with its full fingerprint and the short form the app shows (the first 16 characters in upper case, in groups of four), and links the app's documentation on signed app code. The fingerprints SHALL be read at build time from the key table of the pinned bundle's `docs/security/signed-app` page; a bundle without that table SHALL leave the section out. The site SHALL have a static page at `/security/verify/` that reads a fingerprint from its address fragment, compares it in the browser, ignoring case and spaces, with the published list, and says which key it is or that it is not one of OpenTodo's; the fragment SHALL never be sent anywhere. Without JavaScript, or without a fragment, the page SHALL show the list to compare by eye.

#### Scenario: The release key
- **WHEN** a visitor opens `/security/verify/#d463e1ee47f9f29bd7a8f052de415ff3c4f042c6a334b6d624f2f72af2c8e043`
- **THEN** the page says "This is OpenTodo's release key."

#### Scenario: An unknown key
- **WHEN** a visitor opens `/security/verify/` with a fingerprint that is not in the list
- **THEN** the page says "This key is not one of OpenTodo's." and shows the published list

#### Scenario: The short form
- **WHEN** a visitor opens `/security/verify/#D463 E1EE 47F9 F29B`
- **THEN** the page says it matches the release key's short fingerprint and asks to compare the full one in Settings → About

#### Scenario: The keys on the Security page
- **WHEN** a visitor opens `/security/#app-signing`
- **THEN** the release and recovery fingerprints of the pinned release are shown in full and in short form
