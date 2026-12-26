## MODIFIED Requirements

### Requirement: Generated lesson media
Every screenshot, clip, poster and caption file of a lesson or idea SHALL be produced by the repository's recorder from a scene file kept beside the content, against a server of the pinned release, with a fixed clock, a fixed locale and example people only. A scene of something the server works out on its own day, such as a habit partner's week, MAY keep the real clock and SHALL say so in its scene file. Screenshots SHALL be taken in light and in dark. Clips SHALL have no audio track, last at most 20 seconds, never autoplay, show the pointer and the keys pressed, be offered as MP4 (H.264) and WebM (VP9), and show their length before they play. Each entry's media manifest SHALL name the release recorded, and the media test SHALL fail when that release differs from `bundle.json`, when a file exceeds its budget, or when a screenshot has no alt text. A lesson's first load at 360 px wide before its clip plays SHALL stay within 350 KB.

#### Scenario: A release bump
- **WHEN** `bundle.json` moves to a new release and the media has not been recorded again
- **THEN** the media test fails and names each entry whose manifest names the old release

#### Scenario: Wrong server
- **WHEN** the recorder is run against a server that reports a version other than the pin
- **THEN** it records nothing and exits with an error naming both versions

#### Scenario: A scene broken by the app
- **WHEN** a button a scene clicks is renamed in the pinned release
- **THEN** the recording fails and names the entry and the step

#### Scenario: A browser without H.264
- **WHEN** a lesson is opened in a browser that cannot play H.264
- **THEN** the clip plays from its WebM source and the player shows its length, not 0:00

#### Scenario: Same release, same pictures
- **WHEN** the media of an entry is recorded twice against the same release
- **THEN** the screenshot files are identical and the recorder reports no change

#### Scenario: A partner's week
- **WHEN** a scene exports `realClock = true`
- **THEN** the recorder leaves the browser's clock alone, and the picture shows the week it was recorded in
