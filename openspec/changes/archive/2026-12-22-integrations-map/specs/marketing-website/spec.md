# Spec Delta

## ADDED Requirements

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
