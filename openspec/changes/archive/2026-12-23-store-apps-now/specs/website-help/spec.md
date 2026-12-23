# Spec Delta

## MODIFIED Requirements

### Requirement: Phone apps page
The site SHALL have a page at `/get/apps/` for the phone apps: the official App Store badge linking to the App Store listing and the official Google Play badge, the same height, linking to the Google Play listing, and F-Droid as a greyed button that links nowhere, cannot be focused, is announced as unavailable and says where the store stands without a date. On Android the page SHALL point to Google Play first and name the GitHub APK as an alternative. The page SHALL say what the store apps add as the pinned release's docs describe it (the everyday screens drawn natively, and what only an app can do), that every other page is the web app, and SHALL link the iOS and Android app docs. When a store listing goes live or the apps change, the page changes with it. It SHALL read at 360 px wide without JavaScript, in light and dark.

#### Scenario: Reading on a phone
- **WHEN** a visitor opens `/get/apps/` at 390 px wide without JavaScript
- **THEN** they see the App Store and Google Play badges, the greyed F-Droid button and the paragraph about the apps, without sideways scrolling

#### Scenario: Keyboard
- **WHEN** a keyboard user tabs through `/get/apps/`
- **THEN** the App Store and Google Play badges take focus and the F-Droid button does not

### Requirement: The web app leads the apps page
`/get/apps/` SHALL first present the installable web app: that it is the full app, installed from the browser on any phone or computer, works offline, syncs and updates itself, the install step for iPhone and iPad, Android and computers, push reminders only as the pinned docs describe them, and a link to `/get/`. The store apps SHALL follow it.

#### Scenario: Order
- **WHEN** a visitor opens `/get/apps/`
- **THEN** the web app section comes before the App Store badge
