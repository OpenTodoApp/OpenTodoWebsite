## MODIFIED Requirements

### Requirement: Shared layout and navigation
Every page SHALL share one header and one footer. The header is as "Five-destination navigation" states. The footer has:
- the brand line, with the language switch and a Star link to the app repository;
- four link groups:
  - **Product**: Features, Themes, Templates, Get OpenTodo, Changelog;
  - **Learn**: Learn, Moving from another app, Docs, Blog;
  - **Developers**: Developers, API reference, Build your own client, Demo status;
  - **Project**: About, Ecosystem, Support OpenTodo, Security, Accessibility, Privacy, Press kit;
- a Community row of text links: Discord, X, RSS (asking for support stays on `/support/`);
- one line of version and licence links.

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
