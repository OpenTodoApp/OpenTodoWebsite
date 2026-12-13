## MODIFIED Requirements

### Requirement: Five-destination navigation
From 768 px wide, the header SHALL show the logo, then Features, Learn, Get OpenTodo, Hosting, Community, Blog and Docs on one line, then one primary action, Try the demo, and nothing else.

Below 768 px the header SHALL show the logo, Try the demo and a menu button. Its panel opens without JavaScript, by keyboard and pointer, and lists the same destinations and nothing else.

A page whose address belongs to a destination SHALL mark that destination as current, and only that one:
- Features: `/features/` and `/themes/`;
- Learn: `/learn/`;
- Get OpenTodo: `/get/`, except what Hosting and Community own;
- Hosting: `/get/run/` (where to run OpenTodo, self-hosting and the server planner);
- Community: `/get/community/` (the community apps and each one's page);
- Blog: `/blog/` and `/changelog/`;
- Docs: `/docs/` and `/developers/`.

When two destinations own an address, the one with the longer prefix is current. Any other page SHALL mark none. The language switch, the Star link and community links SHALL be in the footer, not the header. The header SHALL NOT link PikaPods or another host.

#### Scenario: Learn without JavaScript on a laptop
- **WHEN** a visitor at 1280 px wide with JavaScript disabled activates Learn with the keyboard
- **THEN** the Learn page opens and links the paths, the ideas and the library

#### Scenario: Blog follows the content
- **WHEN** no post is published
- **THEN** the header and the phone menu list no Blog link, as the blog specification requires

#### Scenario: Phone menu
- **WHEN** a visitor on a 360 px wide screen without JavaScript opens the menu
- **THEN** it shows Features, Learn, Get OpenTodo, Hosting, Community, Blog and Docs and nothing else, each works, and Try the demo stays visible in the bar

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
