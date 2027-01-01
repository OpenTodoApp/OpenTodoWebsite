## ADDED Requirements

### Requirement: App signing keys
The Security page SHALL have a section "App signing keys" at `#app-signing` that lists the official keys of the signed web app, release and recovery, each with its full fingerprint and the short form the app shows (the first 16 characters in upper case, in groups of four), and links the app's documentation on signed app code. The fingerprints SHALL be read at build time from the key table of the pinned bundle's `docs/security/signed-app` page; a bundle without that table SHALL leave the section out. The site SHALL have a static page at `/security/verify/` that reads a fingerprint from its address fragment, compares it in the browser, ignoring case and spaces, with the published list, and says which key it is or that it is not one of OpenTodo's; the fragment SHALL never be sent anywhere. Without JavaScript, or without a fragment, the page SHALL show the list to compare by eye.

#### Scenario: The release key
- **WHEN** a visitor opens `/security/verify/#d463e1ee47f9f29bd7a8f052de415ff3c4f042c6a334b6d624f2f72af2c8e043`
- **THEN** the page says "This is OpenTodo's release key."

#### Scenario: An unknown key
- **WHEN** a visitor opens `/security/verify/` with a fingerprint that is not in the list
- **THEN** the page says "This key is not one of OpenTodo's." and shows the published list

#### Scenario: The short form
- **WHEN** a visitor opens `/security/verify/#D463 E1EE 47F9 F29B`
- **THEN** the page says it matches the release key's short fingerprint and asks to compare the full one in Settings → About

#### Scenario: The keys on the Security page
- **WHEN** a visitor opens `/security/#app-signing`
- **THEN** the release and recovery fingerprints of the pinned release are shown in full and in short form
