## MODIFIED Requirements

### Requirement: Five-destination navigation
From 768 px wide, the header SHALL show Features, Academy, Docs, Blog and Hosting on one line, then the language switch, a "Star" link to the app repository and one primary action, Try the demo. Below 768 px the header SHALL show the logo, Try the demo and a menu button whose panel opens without JavaScript, by keyboard and pointer, and shows the same destinations, Get started, Star on GitHub and the language switch. Hosting SHALL link the site's `/hosting/` page and be marked current there; the header SHALL NOT link PikaPods itself. The Academy and the guidance content (lessons, ideas, guides, how-tos, toolkit, templates, switch pages and topics) SHALL be reached through the Academy page and the footer rather than a menu in the header. Academy SHALL be marked current on every page under `/academy/`.

#### Scenario: Learn without JavaScript on a laptop
- **WHEN** a visitor at 1280 px wide with JavaScript disabled activates Academy with the keyboard
- **THEN** the Academy page opens and links the paths, the ideas, and the library of guides, how-tos, toolkit and templates

#### Scenario: Blog follows the content
- **WHEN** no post is published
- **THEN** the header and the phone menu list no Blog link, as the blog specification requires

#### Scenario: Phone menu
- **WHEN** a visitor on a 360 px wide screen without JavaScript opens the menu
- **THEN** it shows Features, Academy, Docs, Blog and Hosting, then Get started and Star on GitHub, and each works, while Try the demo stays visible in the bar

#### Scenario: Hosting is current on its page
- **WHEN** a visitor opens `/hosting/`
- **THEN** the header's Hosting link, on desktop and in the phone menu, is marked as the current page

#### Scenario: Tablet width
- **WHEN** the header is shown at 768 px wide
- **THEN** every header item stays on one line and the page does not scroll sideways
