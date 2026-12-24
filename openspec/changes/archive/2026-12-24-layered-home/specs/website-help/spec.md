## MODIFIED Requirements

### Requirement: Desktop links lead to the apps page
When the pinned release has desktop downloads, the invited card on the home page in every language SHALL name Windows and Mac among the devices. Its "Get the apps" link SHALL lead to `/get/apps/` in the page's language. The Use it part of `/get/` SHALL link "Windows and Mac" to `/get/apps/#computer`. Neither SHALL say that nothing needs installing, since the downloads are installed programs.

#### Scenario: Home hero
- **WHEN** a visitor on `/it/` follows "Get the apps" in the invited card, which took over the hero's store badges
- **THEN** `/it/get/apps/` opens

#### Scenario: Desktop from Get OpenTodo
- **WHEN** a visitor on `/get/` at 360 px wide without JavaScript follows "Windows and Mac"
- **THEN** `/get/apps/#computer` opens at the desktop downloads
