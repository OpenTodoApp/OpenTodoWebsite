## ADDED Requirements

### Requirement: Charts in a post
A blog post MAY carry interactive charts. Their figures SHALL come from a dated data file in the post's folder, counted from public sources, and the post SHALL say how each number is counted and on which day. The post SHALL hold the figures as tables, lists or sentences, so that it reads whole without JavaScript, and SHALL read at 360 px wide without sideways scrolling of the page. The script SHALL be the site's own, SHALL load only on the post that uses it, SHALL work with a keyboard and a touch screen, and SHALL make no request to another site.

#### Scenario: A reader without JavaScript
- **WHEN** a reader opens the year in numbers at 360 px wide without JavaScript
- **THEN** the weekly figures, the times to fix a bug and the contributors' names are there as tables and a list

#### Scenario: Reading a chart with the keyboard
- **WHEN** a reader reaches a chart with Tab and presses an arrow key or chooses a week
- **THEN** the number and its date are shown as text beside the chart

#### Scenario: Another post
- **WHEN** a visitor opens a post without charts
- **THEN** the page loads no chart script and no chart data

### Requirement: A post told by the scroll
The year in numbers MAY have a page of its own that fills the window and moves with the scroll. Its post SHALL be a normal post in the blog, with the main figures and a button to that page, and the page SHALL link back to the post. The page SHALL keep scrolling downwards, SHALL stand still for a visitor who asks for reduced motion and without JavaScript, with every text, link and figure still there, and SHALL not hold a part on the screen when it is taller than the window. Each held chart SHALL change with the scroll in both directions and end complete, with the last part of the scroll left for touching it. A part that moves sideways SHALL also move by touch and by keyboard. Share links SHALL be plain links to the chosen service with the text filled in, and the page SHALL load nothing from those services.

#### Scenario: Reduced motion
- **WHEN** a visitor who asks for reduced motion opens the post
- **THEN** nothing is pinned or moves with the scroll, and every chart is shown complete

#### Scenario: Counts
- **WHEN** a reader scrolls through the weekly chart
- **THEN** it goes from pull requests to releases one count after the other, and choosing a count shows that one complete

#### Scenario: Sharing
- **WHEN** a reader chooses a text and then a service
- **THEN** the service opens with that text and the post's address, and until then no request was made to it
