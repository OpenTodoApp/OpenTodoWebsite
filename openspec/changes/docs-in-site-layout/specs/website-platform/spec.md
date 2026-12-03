# Spec Delta

## MODIFIED Requirements

### Requirement: Documentation served as shipped
While the pinned bundle has no `docs-content/` folder, the documentation site from the bundle SHALL be served under `/docs/` without modification, so its search, version and links behave as the app built them. Once the pinned bundle carries `docs-content/`, the site SHALL build `/docs/` itself as the "Docs in the site's layout" requirement states, and SHALL NOT copy the bundle's `docs/` folder.

#### Scenario: Docs search
- **WHEN** a visitor searches the docs on the website
- **THEN** the search works over the bundle's index and no query leaves the browser

#### Scenario: A bundle with Docs content
- **WHEN** `bundle.json` pins a release whose bundle has `docs-content/nav.json`
- **THEN** `dist/docs/` contains pages built by the site, and none of the bundle's `docs/*.html` files is copied
