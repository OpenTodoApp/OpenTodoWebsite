# website-platform Specification

## Purpose
Defines how the OpenTodo website is built, where its facts about the app come from, the layout every page shares, and the checks every page must pass, so the site stays professional, consistent with the app and truthful as it grows.

## Requirements

### Requirement: Static build and deploy
The site SHALL build to static files and SHALL be served by a single container listening on one port, deployable by pointing Coolify at this repository with no environment variables required. A build SHALL fail rather than deploy a page that did not render. The container build SHALL start from the pictures the last build of the main branch optimised, published by the checks, and SHALL encode only the ones it lacks; when they cannot be fetched it SHALL encode every picture and still succeed.

#### Scenario: Deploy from a fresh clone
- **WHEN** the container is built from a fresh clone of the main branch
- **THEN** it serves the home page, every content page and `/docs/` on its port, with no runtime service other than the web server

#### Scenario: Broken page
- **WHEN** a page fails to render during the build
- **THEN** the build fails, names the page and produces no image

#### Scenario: A deploy that adds one picture
- **WHEN** a post with one new picture merges and the container is built
- **THEN** only that picture is encoded, and every other one is reused from the last build of main

#### Scenario: The published pictures are missing
- **WHEN** the container is built and the published pictures cannot be downloaded
- **THEN** the build says so, encodes every picture and serves the same site

### Requirement: App facts come from a released site bundle
The version, documentation, screenshots, colour tokens, icons, changelog and supported import formats shown by the site SHALL come from the app's site bundle of one pinned release, recorded in the repository. A preview build MAY use a bundle from the app's main branch or a local folder, and SHALL then mark every page as a preview. Production builds SHALL refuse a bundle that is not attached to a release.

#### Scenario: Updating to a new release
- **WHEN** the maintainer changes the pinned version to the app's latest release and the site is rebuilt
- **THEN** the docs, version, screenshots and import formats on the site match that release

#### Scenario: Preview bundle
- **WHEN** the site is built with a bundle from the app's main branch
- **THEN** every page shows a visible "preview" marker and the build cannot be deployed to production

#### Scenario: Bundle missing
- **WHEN** the pinned bundle cannot be downloaded
- **THEN** the build fails with a message naming the version and the URL tried

### Requirement: Documentation served as shipped
While the pinned bundle has no `docs-content/` folder, the documentation site from the bundle SHALL be served under `/docs/` without modification, so its search, version and links behave as the app built them. Once the pinned bundle carries `docs-content/`, the site SHALL build `/docs/` itself as the "Docs in the site's layout" requirement states, and SHALL NOT copy the bundle's `docs/` folder.

#### Scenario: Docs search
- **WHEN** a visitor searches the docs on the website
- **THEN** the search works over the bundle's index and no query leaves the browser

#### Scenario: A bundle with Docs content
- **WHEN** `bundle.json` pins a release whose bundle has `docs-content/nav.json`
- **THEN** `dist/docs/` contains pages built by the site, and none of the bundle's `docs/*.html` files is copied

### Requirement: Shared layout and navigation
Every page SHALL share one header and one footer. The header is as "Five-destination navigation" states. The footer has:
- the brand line, with the language switch and a Star link to the app repository;
- four link groups:
  - **Product**: Features, Themes, Templates, Get OpenTodo, Changelog;
  - **Learn**: Learn, Moving from another app, Docs, Blog;
  - **Developers**: Developers, API reference, Build your own client, Demo status;
  - **Project**: About, Ecosystem, Support OpenTodo, Security, Accessibility, Privacy, Press kit;
- a Community row of text links: Discord, X, RSS (asking for support stays on `/support/`);
- one line of version and licence links, with the Impressum.

A footer link SHALL be left out while its target is not built. Targets SHALL be defined once in the site constants and checked by the link check. The layout SHALL follow the visitor's colour preference, use the bundle's tokens, typeface and icons, and collapse into a menu below 768 px that works without JavaScript.

Below 768 px the footer SHALL be compact:
- the four link groups as disclosures that open by keyboard and pointer without JavaScript, to the same links as the wider footer;
- the brand line, the Community row and the licence line visible;
- every link at least 24 px tall.

#### Scenario: Phone navigation without JavaScript
- **WHEN** a visitor on a 360 px wide screen with JavaScript disabled opens the menu
- **THEN** the header's destinations are shown and work

#### Scenario: Colours match the app
- **WHEN** the bundle's accent token changes in a new release and the site is rebuilt
- **THEN** buttons and links on the site use the new value without any edit in this repository

#### Scenario: Header on a laptop
- **WHEN** a visitor opens any page at 1280 px wide with JavaScript disabled
- **THEN** the header shows Features, Learn, Get OpenTodo, Blog and Docs on one line with Try the demo, and each link opens its page

#### Scenario: Footer on a phone
- **WHEN** a visitor opens the home page at 390 px wide without JavaScript
- **THEN** the footer is at most 600 px tall, the language switch and Star are on the brand line, and opening its four groups shows every link of the wider footer

#### Scenario: A release without an API description
- **WHEN** the pinned bundle has no `api/openapi.json`
- **THEN** the Developers group lists no API reference link and the link check passes

### Requirement: Typed content
Content pages that make claims (switch guides, templates, guides and how-tos) SHALL be written as content entries whose required fields are checked at build time, including a "checked on" date and source links where the content kind requires them. A missing or malformed field SHALL fail the build and name the entry.

#### Scenario: Comparison without a date
- **WHEN** a switch guide has no "checked on" date
- **THEN** the build fails and names the entry and the missing field

### Requirement: Website checks
Every pull request and every build of the main branch SHALL run checks that fail on any of these:
- a broken internal or docs link
- a serious or critical automated accessibility violation on any page in light or dark
- an emoji or Unicode symbol used as an icon
- a third-party script other than the self-hosted analytics
- a page whose main text, navigation or links do not work without JavaScript
- horizontal scrolling at 360 px wide
- a page without a title, a meta description, a canonical link or a built social card; two pages with the same title
- an hreflang alternate that is not built, is not reciprocal or lacks an x-default
- a page that is not marked noindex and is missing from the sitemap

The checks that need a browser (accessibility, horizontal scrolling and the pass without JavaScript) SHALL visit every page in a nightly run and in a manual run. On a pull request and on the main branch they SHALL visit one page of every page template, every page of the home page in each language, and every page no template accounts for, derived from the templates and the built pages on each run so that a new template is included without a change to the checks. When a pull request changes only Markdown and images of the site's content, they SHALL instead visit the pages whose HTML differs from the last recorded build of the main branch, or the template set when no build is recorded. A failed nightly run SHALL open or update one issue, and the next green nightly run SHALL close it.

#### Scenario: Third-party script added
- **WHEN** a change adds a script loaded from another origin than the site or the self-hosted analytics
- **THEN** the checks fail and name the page and the script URL

#### Scenario: A page left out of the sitemap
- **WHEN** a built page is missing from `sitemap-0.xml`
- **THEN** `npm run check:dist` fails and names the page

#### Scenario: Accessibility regression
- **WHEN** a change lowers the contrast of body text below 4.5:1 in dark
- **THEN** the accessibility check fails and names the page, theme and element

#### Scenario: A new page template
- **WHEN** a pull request adds a page template under `src/pages/`
- **THEN** the browser checks of that pull request visit one page built from it, in light and dark at 360 and 1280 px and without JavaScript

#### Scenario: A new blog post
- **WHEN** a pull request only adds a post's Markdown and images
- **THEN** the browser checks visit the post and the pages that list it, and the nightly run visits every page

#### Scenario: A red night
- **WHEN** the nightly run fails on a page
- **THEN** an issue labelled `ci-nightly` names the run and the failed job, and it closes after the next green nightly run

#### Scenario: A second heading of the first level
- **WHEN** a page is built with two `<h1>` elements
- **THEN** `npm run check:dist` fails and names the page

#### Scenario: An image from another site's script
- **WHEN** a page loads a resource the Content-Security-Policy of `nginx.conf` does not allow
- **THEN** `npm run test:browser` fails and names the page and the refused resource

### Requirement: Sitemap and robots
The build SHALL write a sitemap index that lists every page of the site meant for search and every documentation page of the pinned bundle, excluding the not-found page and pages marked `noindex`, plus a video sitemap with every Academy clip. `robots.txt` SHALL point at the index.

#### Scenario: Docs in the sitemap
- **WHEN** the site is built
- **THEN** the sitemap lists `/docs/getting-started/` alongside the site's own pages

#### Scenario: New page
- **WHEN** a content entry is added and the site rebuilt
- **THEN** its URL appears in the sitemap without any edit to the sitemap configuration

#### Scenario: Video sitemap
- **WHEN** the site is built with published lessons
- **THEN** the sitemap index lists `/sitemap-video.xml`, which has one entry per clip of a published, indexable lesson or idea

### Requirement: Social card per page
Every page SHALL declare a social preview image of its own, drawn at build time from that page's title and description with the app's typeface, unless the page provides an image of its own (such as a post's cover). The card SHALL render identically on every build machine, using font files kept in the repository.

#### Scenario: A how-to shared in a chat
- **WHEN** a how-to's URL is previewed by a messaging app
- **THEN** the card shows that how-to's title and section, not the home page's image

#### Scenario: Post with a cover
- **WHEN** a blog post has a cover image
- **THEN** its social image is the cover and no card is rendered for it

### Requirement: Structured data
Pages SHALL carry inline schema.org JSON-LD built from their own data. Every page of the site SHALL carry a WebPage entity (a CollectionPage on a list of pieces, an AboutPage on the About page) with its canonical URL, title, description, language and social image, part of the site's WebSite and published by its Organization; the page entity is built by the shared layout from the page's own title and description, so it stays true without a second edit, and refers to the page's BreadcrumbList when it has one. In addition:
- the home page: a WebSite, an Organization (name, address, logo, the repository, X and Discord) and a SoftwareApplication with the bundle's version, the operating systems, the licence and an offer of price 0;
- how-tos, guides, toolkit pieces, posts, Academy lessons and ideas: an article entity with author and dates;
- every clip on an Academy page: a VideoObject with its transcript;
- Academy path pages and the Academy home: an ItemList;
- templates: a Dataset with the download;
- pages with a place in the site (posts, switch guides, how-tos, guides, toolkit pieces, lessons, ideas, paths): a BreadcrumbList.

No third-party script SHALL be loaded for it. No rating or user count, and no price other than the free offer, SHALL be stated. Structured data is not shown, so it reads the same at phone width and without JavaScript.

#### Scenario: FAQ questions follow the page
- **WHEN** a how-to is published
- **THEN** its page carries an article entity with its author and dates without a second edit

#### Scenario: A lesson with a clip
- **WHEN** a lesson with one clip is built
- **THEN** its page carries an Article, a BreadcrumbList and a VideoObject whose transcript is the clip's caption text

#### Scenario: Still no third-party scripts
- **WHEN** the website checks scan the built pages
- **THEN** the structured data blocks have no `src` and the script check passes

#### Scenario: A new page
- **WHEN** a page is added that uses the shared layout
- **THEN** it carries a WebPage entity with its own title, description and canonical URL, with no edit to the page for it

### Requirement: Moved pages keep their addresses
When a page moves or is folded into another, its old address SHALL answer with a permanent redirect, defined in the server configuration, to the page that now holds its content. A redirect SHALL lead straight to the final address, never to another redirect. The website checks SHALL fail when:
- a redirect leads to a page or fragment that is not built;
- a redirect leads to another redirect;
- a redirect hides a page that is still built.

Redirects SHALL work without JavaScript, as the server answers them.

#### Scenario: An old index
- **WHEN** a visitor opens `/help/` or `/academy/`
- **THEN** the server answers with one permanent redirect to `/learn/`

#### Scenario: A lesson keeps its place
- **WHEN** a visitor opens `/academy/get-started/quick-add/`
- **THEN** one permanent redirect takes them to `/learn/get-started/quick-add/`

#### Scenario: A post folded into a lesson
- **WHEN** a visitor opens `/blog/write-it-the-way-you-say-it/`
- **THEN** the server answers with one permanent redirect to `/learn/get-started/quick-add/`

#### Scenario: A how-to moves into the library
- **WHEN** a visitor opens `/how-to/add-a-passkey/`
- **THEN** one permanent redirect takes them to `/learn/library/how-tos/add-a-passkey/`

#### Scenario: Getting OpenTodo
- **WHEN** a visitor opens `/start/`, `/install/`, `/hosting/` or `/apps/#computer`
- **THEN** each answers with one permanent redirect to `/get/`, `/get/`, `/get/run/` and `/get/apps/#computer` respectively

#### Scenario: Compare is gone
- **WHEN** a visitor opens `/vs/todoist/`
- **THEN** the server answers with one permanent redirect to `/learn/library/switch/todoist/`

#### Scenario: Developers became Under the hood
- **WHEN** a visitor opens `/under-the-hood/`, the page that took over `/developers/` before this change
- **THEN** the server answers with one permanent redirect to `/developers/`, which is a page again, not a redirect

#### Scenario: A broken redirect
- **WHEN** a redirect in the server configuration names a target that the build does not produce
- **THEN** `npm run check:dist` fails naming the line and the target

#### Scenario: A chain
- **WHEN** a redirect's target is itself redirected
- **THEN** `npm run check:dist` fails naming both lines

### Requirement: Search metadata
Every page SHALL have a unique title and a meta description of at most 160 characters (a longer description is cut at the last sentence or word that fits), a canonical link and a social card. A title SHALL end with " · OpenTodo" unless it already names OpenTodo. Every page SHALL carry the Open Graph title, description, image and URL, the same as Twitter card tags with the project's account from the site constants, and SHALL allow search results to show its large preview image; a preview build SHALL be marked noindex instead. Descriptions SHALL say what the page offers in plain words, without repeated keywords. The site SHALL emit search-engine ownership tags only when their tokens are set in the site constants. The docs' default card (`/assets/og.png`) SHALL be built from the home page's card. The quiz's steps and results SHALL have titles that name their question or the answer that led to them.

#### Scenario: A long post summary
- **WHEN** a post's summary is 230 characters long
- **THEN** its meta description ends at the last full sentence within 160 characters

#### Scenario: Verification token set
- **WHEN** the maintainer sets `SITE.verification.google`
- **THEN** every page carries `<meta name="google-site-verification">` with it, and no page does while it is empty

#### Scenario: A release post
- **WHEN** a post is titled "OpenTodo 1.6: away, a quarter view and safer sign-out"
- **THEN** its `<title>` is that title, without " · OpenTodo" after it

### Requirement: Brand mark from the bundle
The site's favicon, its Apple touch icon, the mark in the header and the footer, and the mark on every social card SHALL be the colour mark of the pinned bundle's `brand/` folder, read at build time and by the dev server. The site SHALL NOT keep a copy of the mark of its own. A bundle pin to a release with another mark SHALL change all of them with no other edit. The favicon SHALL be byte-identical to the bundle's `brand/mark-colour.svg`. The touch icon SHALL be a 180 px opaque render of that mark filling its square, because iOS rounds it itself. The mark is an image: a page shows it at phone width and without JavaScript like any other image.

#### Scenario: A new mark in the pinned release
- **WHEN** `bundle.json` is bumped to a release whose `brand/mark-colour.svg` differs, and the site is built
- **THEN** `/assets/favicon.svg` equals the new file, the touch icon and every social card show the new mark, and no other file in the repository changed

#### Scenario: A hand-made copy comes back
- **WHEN** a contributor adds `public/assets/favicon.svg` or another copy of the mark
- **THEN** the tests fail and name the file

#### Scenario: Phone without JavaScript
- **WHEN** a page is opened at 360 px with JavaScript turned off
- **THEN** the header shows the bundle's mark beside the name, and the browser tab shows it as the favicon

### Requirement: Default social card from the bundle
The site's default social card at `/assets/og.png` SHALL be the pinned site bundle's brand kit card (`brand/kit/png/og-default-1200x630.png`) when the bundle carries one, and the home page's own card otherwise.

#### Scenario: A bundle with the brand kit
- **WHEN** the pinned bundle has `brand/kit/png/og-default-1200x630.png`
- **THEN** the built `/assets/og.png` is that file byte for byte

#### Scenario: An older bundle
- **WHEN** the pinned bundle has no brand kit
- **THEN** the built `/assets/og.png` is the home page's card

### Requirement: Security headers
The server SHALL answer every request with a Content-Security-Policy that allows scripts and connections only from the site and the self-hosted analytics, and forbids plugins, foreign framing and foreign form targets, with Strict-Transport-Security, `nosniff`, a Referrer-Policy and a Permissions-Policy. The headers live in the server configuration; the preview server of the browser checks SHALL read them from there, and the policy's origins SHALL equal the script check's allow-list.

#### Scenario: A page under the policy
- **WHEN** the browser checks open any page of the build
- **THEN** it renders, its islands work and its console shows no refused resource

#### Scenario: The analytics move
- **WHEN** the analytics origin changes in the script check's allow-list but not in `nginx.conf`
- **THEN** `npm test` fails

### Requirement: Quiet motion
Hover and navigation feedback SHALL be drawn from the bundle's tokens and stay small: colour changes of at most 160 ms, an arrow icon that moves at most 3 px, and a cross-fade between pages of at most 140 ms in browsers that support it. All of it SHALL stop for visitors who prefer reduced motion, SHALL need no JavaScript, and SHALL change no layout at any width from 360 px.

#### Scenario: Reduced motion
- **WHEN** a visitor who prefers reduced motion moves from the home page to Features
- **THEN** the page changes at once, with no fade

#### Scenario: Without JavaScript
- **WHEN** a visitor without JavaScript hovers "Try the demo"
- **THEN** the button changes colour and its arrow moves as with JavaScript

### Requirement: Survey strip
Until the end date set once in `src/lib/survey.mjs` (2026-12-11), every page built from the shared layout SHALL show one line above the header, in the page's language, asking for five minutes for the anonymous user survey, with a plain link to the survey and no script or frame from the survey service. Pages not in English SHALL say that the survey is in English. A build on a later day (UTC) SHALL leave the strip out, so it ends without an edit.

#### Scenario: Translated page
- **WHEN** a visitor opens the German home page
- **THEN** the strip is in German and says the survey is in English

#### Scenario: After the end date
- **WHEN** the site is built on 2026-12-12 (UTC) or later
- **THEN** no page contains the strip or its script

### Requirement: Closing the survey strip
The survey strip SHALL have a close button with an accessible name, reachable by keyboard, that hides it and remembers that in the browser, so later pages do not show it, not even for a moment. Without JavaScript the strip SHALL stay visible without the close button. The strip SHALL meet WCAG 2.2 AA in light and dark and fit from 360 px without sideways scrolling.

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens the home page at 360 px wide with JavaScript disabled before the end date
- **THEN** the strip shows the line and the "Take the survey" link, no close button, and the page does not scroll sideways

#### Scenario: Closing the strip
- **WHEN** a visitor with JavaScript closes the strip with the keyboard and opens another page
- **THEN** the strip is gone on both pages

### Requirement: One notice at a time
A page SHALL show at most one notice above the header, such as the survey strip or a time-limited announcement. When two are due at once, only the one with the earlier end date shows. A notice SHALL NOT shift the header out of the first screen at 360 px wide, and closing it SHALL work without JavaScript, as the survey strip's requirement states.

#### Scenario: Two notices due
- **WHEN** the survey strip and another notice are both within their dates at build time
- **THEN** every page shows only the one that ends first

#### Scenario: Phone
- **WHEN** a visitor opens any page at 360 px wide while a notice shows
- **THEN** the notice and the whole header fit within the first 160 px of the page

### Requirement: Structure checks
`npm run check:dist` SHALL fail, naming the page and the rule, when the built site breaks one of the structure rules below.

1. **Top-level sections.** A built page sits under a first path segment not in this list: `features`, `themes`, `learn`, `get`, `blog`, `changelog`, `docs`, `developers`, `about`, `ecosystem`, `support`, `security`, `privacy`, `impressum`, `accessibility`, `press-kit`, `status`, plus the language prefixes `de`, `fr`, `it`, `es`, `pt`, `zh` and `nl`. The check reads the list from this paragraph, so adding a section is a change to this requirement.
2. **Header.** The header has more than seven links, a page marks more than one as current, or a page under a hub's prefixes marks none.
3. **Shared chrome.** A page lacks the site's shared header or footer. Docs served as shipped are exempt while the bundle has no `docs-content/`.
4. **Headings.** Two pages share an `<h1>` and the pair isn't declared, with a reason, in `structure-pairs.json`.
5. **Depth.** A page that isn't `noindex` is more than three links from the home page. A Docs or API page is missing from its section's navigation.
6. **Breadcrumbs.** A page's BreadcrumbList starts with a crumb other than its hub.
7. **Languages.** A translated page links the English address of a page built in its own language, or links an English-only page without `hreflang="en"`.

These rules read the built HTML only, so they behave the same at every width and with or without JavaScript.

#### Scenario: A new section
- **WHEN** a change builds a page at `/resources/`
- **THEN** `npm run check:dist` fails naming `/resources/` and the rule "top-level sections", until this requirement's list names `resources`

#### Scenario: Wrong current item
- **WHEN** a template page at `/features/templates/weekly-review/` marks Learn as current
- **THEN** the check fails naming the page, Learn, and the expected item, Features

#### Scenario: A repeated heading
- **WHEN** a new how-to is titled "Calendar sync" while the Docs page `/docs/calendar-sync/` has the same `<h1>`
- **THEN** the check fails naming both pages, until the how-to is retitled or the pair is declared with a reason

#### Scenario: A deep page
- **WHEN** a page is linked only from a page that is itself three links from home
- **THEN** the check fails naming the page and its shortest path

#### Scenario: A German page linking English
- **WHEN** `/de/get/` links `/learn/library/switch/todoist/` while `/de/learn/library/switch/todoist/` is built
- **THEN** the check fails naming the German page and the link to fix

#### Scenario: Docs served as shipped
- **WHEN** the pinned bundle has no `docs-content/` and its Docs carry their own header
- **THEN** the shared-chrome rule skips `/docs/` pages and the other rules still apply to them

### Requirement: Ecosystem bar
Every page, in every language, SHALL open with one line above the header naming the apps of the OpenTodo ecosystem: the label "The OpenTodo ecosystem" (translated where the chrome is), OpenTodo (marked current), Family, Read and Wall with their marks, and a "How they fit" link to `/ecosystem/`. The apps and addresses SHALL be defined once in the site-wide constants, and the bar SHALL look like the one on Read's website.

#### Scenario: Home page
- **WHEN** a visitor opens `/`
- **THEN** above the header a line reads "The OpenTodo ecosystem", OpenTodo (current), Family, Read, Wall and "How they fit", Read leads to https://read.open-todo.app and Wall to https://wall.open-todo.app

#### Scenario: German page
- **WHEN** a visitor opens `/de/`
- **THEN** the bar is labelled "Das OpenTodo-Ökosystem" and OpenTodo leads to `/de/`

#### Scenario: Family
- **WHEN** a visitor follows Family in the bar
- **THEN** they land on `https://family.open-todo.app`

### Requirement: Ecosystem bar at phone width
The ecosystem bar SHALL be plain links that work without JavaScript and by keyboard, readable in light and dark. Below 640 px it SHALL show only the apps, centred, and fit at 360 px without horizontal scrolling.

#### Scenario: Phone without JavaScript
- **WHEN** a page is opened at 360 px with JavaScript turned off
- **THEN** the bar shows OpenTodo, Family, Read and Wall centred on one line, each a working link

### Requirement: Ecosystem page
`/ecosystem/` SHALL say what OpenTodo, Family, Read and Wall each are for, what they share, and how they connect, with links to each app's website, demo and source. It SHALL claim for all of them only what is true of all of them, and SHALL name what one of them lacks. At phone width the apps SHALL be stacked, and the page SHALL read without JavaScript. Addresses SHALL come from the site constants; the text is checked against the apps' READMEs when one of the apps releases a change to it.

#### Scenario: From the bar
- **WHEN** a visitor follows "How they fit" on any page
- **THEN** they land on `/ecosystem/`, which says that Family needs an OpenTodo server, and Read and Wall do not

#### Scenario: An old address
- **WHEN** a visitor opens `/de/ecosystem/`
- **THEN** they are sent to `/ecosystem/`

### Requirement: Essential analytics
The site SHALL record, on the self-hosted analytics and without cookies, only:
- page views;
- links followed to the documentation, the demos, GitHub, the other apps, the support options and other sites;
- install commands chosen or copied;
- documentation searches, never the words typed, and examples copied from the documentation;
- errors of the site's own scripts, three per page at most.

It SHALL send no event by itself while a visitor reads: not the sections seen, the scroll depth, the time on the page or the display settings. The privacy page SHALL name everything recorded.

#### Scenario: Reading a page
- **WHEN** a visitor opens a page, scrolls to its end and leaves without following a link
- **THEN** only the page view is recorded

#### Scenario: Following a link to the demo
- **WHEN** a visitor follows a link to a demo
- **THEN** one event names the app whose demo it is

### Requirement: The push relay in the privacy policy
While the project runs a push relay for the iPhone app, the privacy policy SHALL say who is responsible for it, that it is optional and off by default, what it receives from a server, what it keeps, what Apple receives, where it runs, and what turning it off does. It SHALL NOT describe iPhone push as available before a release has it.

#### Scenario: What the relay learns
- **WHEN** a visitor without JavaScript opens the privacy policy
- **THEN** it says that the relay never receives a task, a title, a name or an account, and names what it does receive
