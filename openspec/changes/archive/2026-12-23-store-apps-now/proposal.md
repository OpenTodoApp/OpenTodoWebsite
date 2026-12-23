# Proposal

## Why

Since 1.24 the iPhone and Android apps draw the everyday screens natively, and the iPhone app has widgets, Siri and an Apple Watch app. The site still says the native apps will come "in one to two weeks" with React Native (which was never used), that the iOS app is "a first release" with rough edges, that installing involves "no app store", and that "the iOS app" is still to come. A few numbers disagree between pages too. These are the pages a visitor reads right before installing.

## What Changes

- `/get/apps/` (and its seven translations): the paragraph about the store apps says what they do today and links the iOS and Android docs; the web app section stays first, described as the full app from the browser, no longer as the way to use until the native apps are ready.
- The install pages: the iPhone notice, the platform pages' lede and description, and the install hub no longer say there is no app store or that the iOS app is a first release.
- `/support/`, `/about/` and an Academy lesson lose a stale or broken sentence.
- `/features/`: the quick add count comes from the pinned bundle, as on the home page; the interface languages are eighteen, as the docs of the pinned release say; the Integrations heading counts the map's entries, as the rail does.
- The home page's Today screenshot carries the general caption instead of a sentence that did not match the picture.

Out of scope: new screenshots (they come from the app's bundle), the order of the apps page, layout and message changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `website-help`: the apps page describes the native apps that shipped.

## Impact

Strings in `src/i18n/`, `src/i18n/path/`, `src/lib/features*.ts`, `FeaturesIndex.astro`, `HomeStory.astro`, `support.astro`, `about.astro`, one Academy lesson and one how-to summary. No new dependency, no script.
