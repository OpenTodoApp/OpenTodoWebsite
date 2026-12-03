# Spec Delta

## ADDED Requirements

### Requirement: Theme kit read when the bundle carries it
When the pinned bundle has a `theme-kit/` folder, the site SHALL load its module once at build time to validate, derive, check and encode themes. It SHALL ship the module to visitors only on themes pages. Without the folder, the site SHALL build, and every page that depends on the kit SHALL show its no-kit state instead. This holds at every width and without JavaScript.

#### Scenario: Bundle without the kit
- **WHEN** `bundle.json` pins v1.13.3
- **THEN** the build succeeds and `/themes/` shows the ways to get themes in that release, with no gallery

#### Scenario: Bundle with the kit
- **WHEN** `bundle.json` pins a release whose bundle has `theme-kit/theme-kit.mjs`
- **THEN** the build derives every library theme with it, and only themes pages load the module

#### Scenario: A broken kit
- **WHEN** the bundle's `theme-kit/` exists but its module lacks `deriveTheme`
- **THEN** the build fails naming the missing export
