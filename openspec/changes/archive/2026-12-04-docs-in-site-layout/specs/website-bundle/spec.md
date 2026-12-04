# Spec Delta

## ADDED Requirements

### Requirement: Docs content read when the bundle carries it
When the pinned bundle has `docs-content/`, the site SHALL read its tree (`nav.json`: entry points in order, their groups each with an audience, either users or contributors, and each page's slug, title and summary) and one file per page (title, summary, the page's content as HTML without header or footer, its headings, its edit link and its last-updated date). A missing page, a page not in the tree, or an unknown audience SHALL fail the build, naming it.

#### Scenario: Missing page file
- **WHEN** `nav.json` lists `backups` but `docs-content/pages/backups.json` is missing
- **THEN** the build fails naming `backups`

#### Scenario: Bundle without Docs content
- **WHEN** `bundle.json` pins v1.14.0, whose bundle has no `docs-content/`
- **THEN** the build succeeds and `/docs/` is served as shipped
