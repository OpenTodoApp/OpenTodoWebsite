## ADDED Requirements

### Requirement: Essential analytics
The site SHALL record, on the self-hosted analytics and without cookies, only:
- page views;
- links followed to the documentation, the demos, GitHub, the other apps, the support options and other sites;
- install commands chosen or copied;
- documentation searches, never the words typed, and examples copied from the documentation;
- errors of the site's own scripts, three per page at most.

It SHALL send no event by itself while a visitor reads: not the sections seen, the scroll depth, the time on the page or the display settings. The privacy page SHALL name everything recorded.

#### Scenario: Reading a page
- **WHEN** a visitor opens a page, scrolls to its end and leaves without following a link
- **THEN** only the page view is recorded

#### Scenario: Following a link to the demo
- **WHEN** a visitor follows a link to a demo
- **THEN** one event names the app whose demo it is
