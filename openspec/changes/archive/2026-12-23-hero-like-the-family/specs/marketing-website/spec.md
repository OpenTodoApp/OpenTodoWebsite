## MODIFIED Requirements

### Requirement: Outcome-first home page
The home page SHALL open with the outcome for people who use a task app, not with implementation details. Its parts, in this order:
1. The hero, over the quiet glow and grid of Family's and Read's websites: a headline about the person's day, home and team, its second half in the accent colour as on those two; a one-sentence promise; Try the demo (primary) and Get OpenTodo (secondary). Nothing else: no store badges, no notes, no label above the headline.
2. The real app of the pinned release: a stage that crossfades the Today, quick-add and board screenshots with their captions (only Today when the visitor prefers reduced motion), with the phone app beside it from 1024 px wide.
3. Three everyday pillars, each linked to its documentation.
4. The promises in one compact row, as the differentiators requirement lists them.
5. The two paths, then the three latest posts.

Architecture terms SHALL NOT appear above the fold. No section numbers.

#### Scenario: A Todoist user lands on the home page
- **WHEN** a visitor opens the home page on a 390 px wide phone
- **THEN** the first screenful shows the headline, the promise and the two actions, and the Today screenshot is reachable by scrolling once, without any mention of servers, op logs, clocks or SQLite

#### Scenario: Without JavaScript
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** all five parts show in order, every link works, and the stage shows the Today screenshot

#### Scenario: Stays true with a new release
- **WHEN** the pin moves to a release with new screenshots
- **THEN** the stage shows them with no edit to the home page
