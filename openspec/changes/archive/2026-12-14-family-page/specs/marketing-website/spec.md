## MODIFIED Requirements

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

The header SHALL carry one announcement link, "New: OpenTodoFamily" ("Neu: OpenTodoFamily" on German pages), leading to `/get/family/`, styled as a soft accent pill so that it stands out a little from the destinations. From 1200 px wide it SHALL sit between the destinations and Try the demo; below 768 px it SHALL be the first entry of the phone menu; between 768 and 1199 px, where the destinations and Try the demo fill the line, it SHALL NOT be shown. It is not a destination: it SHALL NOT be marked current, and the five-to-seven-destination limit does not count it. Removing or replacing it is a change to this requirement.

#### Scenario: Learn without JavaScript on a laptop
- **WHEN** a visitor at 1280 px wide with JavaScript disabled activates Learn with the keyboard
- **THEN** the Learn page opens and links the paths, the ideas and the library

#### Scenario: Blog follows the content
- **WHEN** no post is published
- **THEN** the header and the phone menu list no Blog link, as the blog specification requires

#### Scenario: Phone menu
- **WHEN** a visitor on a 360 px wide screen without JavaScript opens the menu
- **THEN** it shows New: OpenTodoFamily, then Features, Learn, Get OpenTodo, Hosting, Community, Blog and Docs and nothing else, each works, and Try the demo stays visible in the bar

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
- **THEN** the header shows the destinations, then the pill "New: OpenTodoFamily" (or "Neu: OpenTodoFamily"), then Try the demo, on one line, and the pill opens `/get/family/`

#### Scenario: No announcement where it does not fit
- **WHEN** the header is shown at 1024 px wide in German
- **THEN** it shows no announcement link, and every destination and Try the demo stay on one line

## ADDED Requirements

### Requirement: OpenTodoFamily page
The site SHALL have an English page at `/get/family/`, titled "OpenTodoFamily", owned by Get OpenTodo and opened by the header's announcement link, that shows in this order:
1. its icon, name and one line in the app's own words, a "New" mark, and links to the demo, the install guide and the source code;
2. its screenshots, each with a caption, in a gallery that scrolls sideways;
3. what it is: a separate, optional app for people who live together, with Today, Lists (shopping first), Meals and Home;
4. why it was made, in the words of the project's plan (the home belongs to everyone, and so does remembering it; things are taken, not handed out; no blame);
5. how it relates to OpenTodo: everything stays in a workspace of the visitor's own OpenTodo server, linked to the workspaces documentation of the pinned release, so a chore taken in one app is in the other; it runs as its own server beside OpenTodo (Docker), needs OpenTodo 1.18 or later, and leaving it keeps all the data readable in OpenTodo;
6. that it is early work, made by the OpenTodo project, under AGPL-3.0, and the date its facts were last checked against its repository, at most 180 days before the build.

The facts SHALL be defined once in `src/lib/family.ts` and come from its repository (README, install guide, plan); the screenshots SHALL be taken from its demo and stored in `src/assets/family/`, so that the page requests nothing from the demo or GitHub. The page SHALL read at 360 px wide and without JavaScript, in light and dark, the gallery reachable by keyboard, with no serious or critical accessibility violation. Its breadcrumbs SHALL read OpenTodo, Get OpenTodo, OpenTodoFamily.

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/get/family/` at 360 px wide with JavaScript disabled
- **THEN** they see the name with the New mark, the Try the demo link, the screenshots scrolling sideways, and the sections on what it is, why, how it relates to OpenTodo and that it is early work, without the page scrolling sideways

#### Scenario: Hosted on its own
- **WHEN** a visitor reads how OpenTodoFamily relates to OpenTodo
- **THEN** the page says it needs an OpenTodo server of version 1.18 or later and runs as a server of its own, and links the install guide in its repository

#### Scenario: Facts get old
- **WHEN** the date in `src/lib/family.ts` is more than 180 days before the build
- **THEN** the build fails, naming the file
