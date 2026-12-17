## ADDED Requirements

### Requirement: OpenTodoFamily on the home page
From 640 px wide, the home page in every language SHALL show one quiet bordered row for OpenTodoFamily after the Use it and Run it cards: its icon, name, a "New" mark and one sentence in the page's language, linking `/get/family/`, with no screenshot or button. Below 640 px the closing line SHALL link it after the community apps instead.

#### Scenario: Italian home page
- **WHEN** a visitor opens `/it/` at 1280 px wide, with or without JavaScript
- **THEN** after the two cards one line shows the OpenTodoFamily icon, name and "Nuovo", and opens `/get/family/`

#### Scenario: On a phone
- **WHEN** a visitor opens `/it/` at 390 px wide
- **THEN** the closing line ends with "Fatto dalla community · OpenTodoFamily", the second opening `/get/family/`

#### Scenario: Height on a phone
- **WHEN** any home page is shown at 390 px wide
- **THEN** it is still at most 4220 px tall
