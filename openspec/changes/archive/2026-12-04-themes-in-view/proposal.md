# Proposal: themes-in-view

## Why

The theme library at `/themes/` is linked only from the footer, the theme pages themselves and the app's Browse themes. It is an important feature, but a visitor of the site does not find it there.

## What Changes

- The home page shows a "Make it yours" row inside its pillars part: swatches of the first three library themes and Browse themes, in every language. On phones only the title, the swatches and the link show, and the phone sections are tightened so the home page keeps within five screens.
- The Features page (English and German) opens with "Make it yours": the first three themes as cards, All themes and Templates for projects. Its sidebar's Also group lists Themes and Templates, and names Developers instead of Under the hood.

## Capabilities

### Modified Capabilities

- The theme library's website spec gains "Themes in view".

## Impact

`HomeStory.astro`, the eight home dictionaries, `MakeItYours.astro`, `FeaturesIndex.astro`, `catalog.ts`, `site.css`. No page, redirect or dependency added. The home page's part count is unchanged.
