# website-community Specification

## Purpose
How the website points visitors to the places where they can talk to the project and to other people who use OpenTodo (the community chat and the issue tracker), and to what those people build for it.

## Requirements

### Requirement: Community link on every page
Every page, in every language, SHALL link to the OpenTodo Discord server from the footer's Community row, as a text link with an icon that names Discord. The link SHALL be a plain anchor that loads nothing from Discord until followed: no script, image, frame or request to a Discord address appears in any built page. The address SHALL be defined once in the site-wide constants (not in the app bundle, since it is a fact about the project, not about a release) so that a changed invite is one edit that updates every page. The footer SHALL read at 360 px wide and without JavaScript, the links reachable by keyboard with a visible focus state, in light and dark.

#### Scenario: Footer on the home page
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** the footer's Community row contains "Discord" pointing at the invite address, and the page requests nothing from a Discord address

#### Scenario: Footer on a translated page
- **WHEN** a visitor opens the Italian home page
- **THEN** the same Discord link is present in the footer

#### Scenario: Changed invite
- **WHEN** the invite address in the site-wide constants is changed and the site is rebuilt
- **THEN** every Discord link and button on every page carries the new address and the link check passes

### Requirement: Where to ask a question
The About page's "Who makes it" section SHALL name the Discord server as the place for questions and conversation, and the issue tracker as the place for bug reports and ideas, each as a link, and SHALL show the Discord button. The Academy home's "Something is wrong" section (which took over the Learn page's and, before it, the Help page's) SHALL offer the Discord server as a way to ask before opening an issue, as a link in its introduction and as the Discord button. Both pages SHALL read the same site-wide constants as the footer and SHALL read at 360 px wide without JavaScript.

#### Scenario: About page
- **WHEN** a visitor reads "Who makes it" on `/about/`
- **THEN** one list item links to the Discord server for questions and one links to the issue tracker for bug reports, security reports are still directed to email, and the Discord button is shown

#### Scenario: Help page
- **WHEN** a visitor reads "Something is wrong" on `/learn/` (the old `/help/` and `/academy/` redirect there) without JavaScript
- **THEN** its introduction links to the Discord server and to the issue tracker, in that order, and the Discord button follows it

### Requirement: Discord button
The site SHALL draw one Discord button used everywhere it invites people to the server: Discord's blurple background (#5865F2, darker on hover), white text and Discord's logo as an inline mark, in both light and dark themes, with a label that invites ("Join us on Discord" in English, translated on translated pages). The logo SHALL be part of the page, not fetched, and hidden from assistive technology; the label alone names the link. The label SHALL meet WCAG 2.2 AA contrast against the background, and the button SHALL show the site's visible focus ring and fit without sideways scrolling at 360 px wide.

#### Scenario: Recognisable and accessible
- **WHEN** a visitor tabs to a Discord button in dark mode at 360 px wide
- **THEN** it shows the blurple background with the logo and "Join us on Discord", a visible focus ring, and the accessibility check of the page passes

### Requirement: X account link
Every page, in every language, SHALL link to the OpenTodo account on X from the footer's Community list, as a text item named "X" after the Discord item. The About page's "Who makes it" section SHALL name the account as the place to follow releases and work in progress in short form, as a link. Both SHALL be plain anchors that load nothing from X until followed: no script, image, frame or request to an X address appears in any built page. The address SHALL be defined once in the site-wide constants (not in the app bundle, since it is a fact about the project, not about a release) so that a changed handle is one edit that updates every page. The links SHALL read at 360 px wide and without JavaScript, reachable by keyboard with a visible focus state, in light and dark.

#### Scenario: Footer on the home page
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** the footer's Community list contains "X" after "Discord", pointing at the account, and the page requests nothing from an X address

#### Scenario: Footer on a translated page
- **WHEN** a visitor opens the Italian home page
- **THEN** the same X link is present in the footer

#### Scenario: About page
- **WHEN** a visitor reads "Who makes it" on `/about/`
- **THEN** a sentence links to the X account for releases and work in progress

#### Scenario: Changed handle
- **WHEN** the address in the site-wide constants is changed and the site is rebuilt
- **THEN** every X link on every page carries the new address and the link check passes

### Requirement: Support page
The site SHALL have an English page at `/support/` that shows the maintainer's approved text about why OpenTodo stays free, what he promises, what it costs to run and how to help, without changing its wording. The promises SHALL be an ordered list, the costs a table with a header row, and the sponsor links buttons: "Sponsor on GitHub" and "Buy me a coffee" in the opening section and again in the section about helping, and the Discord button with the ways to help without money. Under the ways to give money, the page SHALL name hosting on PikaPods as a way to help, in the line "Host on PikaPods: part of what you pay goes to the project." linking PikaPods' OpenTodo page from the site-wide constants. The sponsor, coffee and Discord addresses SHALL come from the site-wide constants. The buttons SHALL be drawn by the site, loading nothing from GitHub, Buy Me a Coffee or Discord. The costs are the project's own and SHALL stay in the currency the maintainer wrote them in; when they change, the maintainer's text and the page change together. The page SHALL read at 360 px wide and without JavaScript, in light and dark, with no serious or critical accessibility violation.

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/support/` at 360 px wide with JavaScript disabled
- **THEN** they see the title "Support OpenTodo", the Sponsor on GitHub and Buy me a coffee buttons, five numbered promises, the cost table and the Discord button, without sideways scrolling

#### Scenario: Changed sponsor address
- **WHEN** the sponsor address in the site-wide constants changes and the site is rebuilt
- **THEN** every Sponsor on GitHub button carries the new address

#### Scenario: Hosting as a way to help
- **WHEN** a visitor reads the section about helping
- **THEN** below the sponsor and coffee buttons a line says "Host on PikaPods: part of what you pay goes to the project." and links PikaPods' OpenTodo page

### Requirement: Ways to the support page
Every page SHALL link to `/support/` from the footer's Project group, and the footer's Community row SHALL link the GitHub repository (Star on GitHub), GitHub Sponsors, Buy me a coffee and Discord as plain text links. The header SHALL carry no support pill or button. The closing call to action of blog posts and blog listings SHALL say that OpenTodo is free and always will be, in one line of text links to the star, Sponsors, Buy me a coffee and `/support/`; the home page's closing line (the latest posts, the star) SHALL end with a text link "Support OpenTodo", in the page's language, leading to `/support/`; other content pages SHALL NOT repeat the ask. The About page's licence section SHALL link to `/support/`, and the Support page SHALL say that both ways to give take a one-off amount or a monthly membership. The footer SHALL fit without sideways scrolling from 360 px.

#### Scenario: Navigation on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript and opens the footer's Project group
- **THEN** it lists "Support OpenTodo", leading to `/support/`, and the Community row shows the star, sponsor, coffee and Discord links

#### Scenario: End of a guide
- **WHEN** a visitor reaches the end of a guide, and then the end of a blog post
- **THEN** the guide ends with one action and no support line, and the post ends with the support line linking `/support/`

#### Scenario: End of the home page
- **WHEN** a visitor reaches the end of the home page, in English or in German, at 360 px wide without JavaScript
- **THEN** the line under the latest posts links the blog, the star and "Support OpenTodo" ("OpenTodo unterstützen" in German), leading to `/support/`, and no other part of the page asks for support

### Requirement: Buy Me a Coffee first
Wherever the site offers both Buy Me a Coffee and GitHub Sponsors, Buy Me a Coffee SHALL come first: in both button rows of the support page, in the footer's Community row, and in the support line at the end of blog posts and blog listings. The wording and the addresses of both SHALL stay as they are, from the site-wide constants.

#### Scenario: Support page buttons
- **WHEN** a visitor opens `/support/` at 360 px wide without JavaScript
- **THEN** each button row shows "Buy me a coffee" before "Sponsor on GitHub"

#### Scenario: Footer and blog posts
- **WHEN** a visitor reaches the footer of any page, or the end of a blog post
- **THEN** the Buy me a coffee link comes before the GitHub Sponsors link

### Requirement: Discord button on support and help
The Support page and the Learn home's "Something is wrong" section SHALL show the Discord button, with one sentence in a first-person-plural voice on what people find there. The home page and the closing call to action of content pages SHALL NOT show it, since every footer links Discord. The text SHALL make no claim about the app that needs a docs link. It SHALL read at 360 px wide without JavaScript.

#### Scenario: Asking from Learn
- **WHEN** a visitor reads "Something is wrong" on `/learn/` at 360 px wide without JavaScript
- **THEN** the Discord button is shown and opens the invite

#### Scenario: Home page
- **WHEN** a visitor opens `/`
- **THEN** no Discord button or community section is shown above the footer

### Requirement: Made by the community
The site SHALL have an English directory at `/get/community/`, titled "Made by the community", owned by the header's Community destination, that lists apps and tools built for OpenTodo by people outside the project, grouped by category (Phone apps, Desktop companions, Integrations and tools) in that order; a category with no project SHALL NOT be shown. Each category SHALL show its projects as a grid of compact cards, featured projects first, each card showing the project's icon, name, a short line, author and platforms, marking a featured project as Featured, and linking the project's own page. The directory SHALL say that the projects are made and maintained by their authors, not by the OpenTodo project, SHALL link each category from its head, and SHALL end with a way to propose a project (an issue on the website repository, and Discord).

Each project SHALL have its own English page at `/get/community/<slug>/` that shows its icon, name, a link to its author, its platforms, its licence, a description, its highlights, any caveat, its download or store links, a link to its source code, its screenshots with a caption each, the note that it is made by its author and not by the OpenTodo project, other projects of its category, and the date its facts were last checked against its repository or website, at most 180 days before the build. A project that states no licence SHALL say so in place of its licence, and a project whose source code is not published yet SHALL say when it will be, in the project's words, without a link to its source code. Its breadcrumbs SHALL start at the directory.

The list SHALL be defined once in `src/lib/community.ts`, and its screenshots and icons SHALL be copied from each project's repository under its licence, or with its author's permission (from its repository or its website), with the project's page saying which, so that no page requests anything from GitHub or the projects' sites. The directory and every project's page SHALL read at 360 px wide and without JavaScript, the galleries scrolling sideways and reachable by keyboard, in light and dark, with no serious or critical accessibility violation.

The Get OpenTodo page, in English and German, SHALL show the featured projects as cards (cover screenshot, icon, name, author, platforms) linking to their pages, with a link to the directory. The home page, in every language, SHALL show the same cards inside its paths part from 640 px wide; below 640 px its closing line SHALL link the directory, so the home page keeps its five parts and its height limit at 390 px. The footer's Product group SHALL link the directory as "Community apps".

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/get/community/` at 360 px wide with JavaScript disabled
- **THEN** they see the note about who makes the projects, the Phone apps category with Dayline first, marked Featured, then DoFlow and Odot, and the Desktop companions category with Buddy for OpenTodo then otclip, each as a card with its author and platforms, without the page scrolling sideways

#### Scenario: A new project
- **WHEN** a project is added to `src/lib/community.ts` with its images in `src/assets/community/` and the site is rebuilt
- **THEN** it appears as a card on `/get/community/` under its category, has its own page at `/get/community/<slug>/`, and appears on `/get/` and the home page only when it is featured

#### Scenario: Home page on a phone
- **WHEN** the German home page is shown at 390 px wide
- **THEN** its closing line links "Von der Community gemacht" to `/get/community/`, and the page is at most 4220 px tall

#### Scenario: Featured cards
- **WHEN** a visitor opens `/get/` or the home page at 1280 px wide
- **THEN** they see the cards of Dayline and Buddy for OpenTodo, each opening its project's page, and no card for DoFlow, Odot or otclip

#### Scenario: Source not published yet
- **WHEN** a project's entry in `src/lib/community.ts` has no repository and says its source code will be published with version 1.0
- **THEN** its page says so in place of its licence, shows no Source code link, and says where its screenshots come from

#### Scenario: No licence stated
- **WHEN** a visitor reads DoFlow's page
- **THEN** it says its source code is public with no licence stated, and links its source code

#### Scenario: A project's own page
- **WHEN** a visitor opens a card on `/get/community/`
- **THEN** the project's page shows its screenshots in a gallery that scrolls sideways, its links, the other projects of its category and a way back to the directory, and its breadcrumbs read OpenTodo, Community and the project

### Requirement: OpenTodo Family in the community directory
Before its categories, `/get/community/` SHALL show a group "From the OpenTodo project", saying it is made by the people who make OpenTodo, with one OpenTodo Family card (icon, name, "New", a short line, "by OpenTodo", its platforms) that opens `https://family.open-todo.app`. Its chip SHALL come first among the category links. It SHALL NOT be counted among the community projects and SHALL have no page under `/get/community/`.

#### Scenario: Opening the directory
- **WHEN** a visitor opens `/get/community/` at 360 px wide without JavaScript
- **THEN** the first group is "From the OpenTodo project" with the OpenTodo Family card, which opens `https://family.open-todo.app`, and the intro's count names only the community projects

### Requirement: Merch shop link
Every page, in every language, SHALL link to the OpenTodo merch shop from the footer's Community list, as a text item named "Merch" after the Sponsor item. The Support page's "If you'd like to help" callout SHALL link the shop in one line that says buying there supports the project. Both SHALL be plain anchors that load nothing from the shop until followed: no script, image, frame or request to a Spreadshop address appears in any built page. The address SHALL be defined once in the site-wide constants so that a changed shop address is one edit that updates every page. The links SHALL read at 360 px wide and without JavaScript, reachable by keyboard with a visible focus state, in light and dark.

#### Scenario: Footer on the home page
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** the footer's Community list contains "Merch" after "Sponsor", pointing at the shop, and the page requests nothing from a Spreadshop address

#### Scenario: Footer on a translated page
- **WHEN** a visitor opens the German home page
- **THEN** the same shop link is present in the footer

#### Scenario: Support page
- **WHEN** a visitor reads "If you'd like to help" on `/support/`
- **THEN** a line links to the shop and says buying there supports the project
