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

The header SHALL carry one announcement link, "New: OpenTodoFamily" ("Neu: OpenTodoFamily" on German pages), leading to `https://family.open-todo.app`, styled as a soft accent pill so that it stands out a little from the destinations. From 1200 px wide it SHALL sit between the destinations and Try the demo; below 768 px it SHALL be the first entry of the phone menu; between 768 and 1199 px, where the destinations and Try the demo fill the line, it SHALL NOT be shown. It is not a destination: it SHALL NOT be marked current, and the five-to-seven-destination limit does not count it. Removing or replacing it is a change to this requirement.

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
- **THEN** the header shows the destinations, then the pill "New: OpenTodoFamily" (or "Neu: OpenTodoFamily"), then Try the demo, on one line, and the pill opens `https://family.open-todo.app`

#### Scenario: No announcement where it does not fit
- **WHEN** the header is shown at 1024 px wide in German
- **THEN** it shows no announcement link, and every destination and Try the demo stay on one line

### Requirement: OpenTodoFamily on the home page
From 640 px wide, the home page in every language SHALL show one quiet bordered row for OpenTodoFamily after the Use it and Run it cards: its icon, name, a "New" mark and one sentence in the page's language, linking `https://family.open-todo.app`, with no screenshot or button. Below 640 px the closing line SHALL link it after the community apps instead.

#### Scenario: Italian home page
- **WHEN** a visitor opens `/it/` at 1280 px wide, with or without JavaScript
- **THEN** after the two cards one line shows the OpenTodoFamily icon, name and "Nuovo", and opens `https://family.open-todo.app`

#### Scenario: On a phone
- **WHEN** a visitor opens `/it/` at 390 px wide
- **THEN** the closing line ends with "Fatto dalla community · OpenTodoFamily", the second opening `https://family.open-todo.app`

#### Scenario: Height on a phone
- **WHEN** any home page is shown at 390 px wide
- **THEN** it is still at most 4220 px tall

## ADDED Requirements

### Requirement: OpenTodoFamily has its own website
OpenTodoFamily SHALL be described on its own website, `https://family.open-todo.app`, and not on this one: this site SHALL only name it, with its icon and at most one sentence, and link there. Its former page, `/get/family/`, SHALL redirect there permanently.

#### Scenario: An old link
- **WHEN** a visitor opens `/get/family/` or `/get/family`
- **THEN** they are sent to `https://family.open-todo.app`

## REMOVED Requirements

### Requirement: OpenTodoFamily page
**Reason**: OpenTodoFamily has a website of its own, like OpenTodo Read.
**Migration**: `/get/family/` redirects permanently to `https://family.open-todo.app`.
