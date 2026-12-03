# Proposal

## Why

Agents merge about 100 website pull requests a month without review. Each check in `check:dist` already keeps one kind of mistake out: broken links, emoji icons, third-party scripts, missing metadata. Nothing keeps the site's **structure** from growing back into what the audit of 2026-12-03 found:

- 23 top-level sections;
- the same topic on up to six pages;
- pages that mark no header item as current;
- pages four clicks deep;
- a second header in Docs.

Once `site-hubs` regroups the site, these rules need to be checks, or they will erode within weeks.

## What Changes

- A new `check:structure` step, added to `check:dist`, that fails on any of these:
  - **A top-level section not allowed by the spec.** The allowed list is read from this requirement's text, so adding a section means changing the spec.
  - **A header with more than six items**, or a page marking the wrong number of current items.
  - **A page without the site's shared header and footer**, Docs included once they're rendered by the site.
  - **Two pages with the same `<h1>`**, unless the pair is declared in `structure-pairs.json` with a reason.
  - **A page more than three clicks from the home page.** It also fails when a Docs or API page is missing from its section's navigation.
  - **A breadcrumb whose first crumb isn't the page's hub.**
  - **A translated page linking the English version of a page that exists in its language**, or linking an English-only page without `hreflang="en"`.
- `structure-pairs.json`, the reviewed list of allowed duplicate headings: for example, a Docs reference page and its Learn guide.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `website-platform`: adds the requirement "Structure checks", next to "Website checks". It's added rather than modified, because the in-flight `ci-fast-checks` change is editing "Website checks".

## Impact

- **Code:** new `scripts/checks/structure.mjs` reusing `scripts/checks/lib.mjs` (`htmlFiles`, `load`, `urlOf`), and new unit tests in `scripts/test/`. `package.json` adds `check:structure` to `check:dist`.
- **No page changes.** It only fails builds that break the rules.
- **Depends on:** `site-hubs` (hubs, `HUBS` and the five sections). `docs-in-site-layout` (Docs with the shared header). Until that lands, the shared-chrome rule skips Docs served as shipped.
- **No new dependency.** Under a second of build time.
- **Out of scope:** the home page length test (part of `site-hubs`), visual regressions, and content quality checks (`check-content.mjs`).
