# Proposal: family-visibility

## Why

OpenTodoFamily has its page (`/get/family/`) and a pill in the header, but the pill is hidden between 768 and 1199 px and nothing else on the site points to it, so few visitors find it. The maintainer (2026-12-17) wants it on the home page without overdoing it, among the community apps, and always leading to its page.

## What Changes

- Home page, every language: after the Use it and Run it cards, one quiet bordered line with the OpenTodoFamily icon, name, a New mark and one sentence, linking `/get/family/`, from 640 px wide. Below 640 px the closing line links it after the community apps, as it already does for them: German and French home pages would otherwise pass the 4,220 px limit at 390 px. No new home part.
- `/get/community/`: a first group "From the OpenTodo project" with one OpenTodoFamily card (New, by OpenTodo, Phone, tablet) linking `/get/family/`, and a first category chip for it. It is not counted as a community project and has no page under `/get/community/`.

This reverses the family-page change's "listing OpenTodoFamily among community apps" being out of scope: it is listed, but in its own group, so the directory still says who makes what.

## Capabilities

### Modified Capabilities

- `marketing-website`: new requirement "OpenTodoFamily on the home page".
- `website-community`: new requirement "OpenTodoFamily in the community directory".

## Impact

`src/components/home/HomeStory.astro`, `src/styles/site.css`, `src/i18n/*.mjs` (one string group per language), `src/pages/get/community/index.astro`. No dependency, no script, no new image (the icon is already in `src/assets/family/`).
