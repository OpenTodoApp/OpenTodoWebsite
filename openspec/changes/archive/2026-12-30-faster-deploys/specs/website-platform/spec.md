## MODIFIED Requirements

### Requirement: Static build and deploy
The site SHALL build to static files and SHALL be served by a single container listening on one port, deployable by pointing Coolify at this repository with no environment variables required. A build SHALL fail rather than deploy a page that did not render. The container build SHALL start from the pictures the last build of the main branch optimised, published by the checks, and SHALL encode only the ones it lacks; when they cannot be fetched it SHALL encode every picture and still succeed.

#### Scenario: Deploy from a fresh clone
- **WHEN** the container is built from a fresh clone of the main branch
- **THEN** it serves the home page, every content page and `/docs/` on its port, with no runtime service other than the web server

#### Scenario: Broken page
- **WHEN** a page fails to render during the build
- **THEN** the build fails, names the page and produces no image

#### Scenario: A deploy that adds one picture
- **WHEN** a post with one new picture merges and the container is built
- **THEN** only that picture is encoded, and every other one is reused from the last build of main

#### Scenario: The published pictures are missing
- **WHEN** the container is built and the published pictures cannot be downloaded
- **THEN** the build says so, encodes every picture and serves the same site

### Requirement: Website checks
Every pull request and every build of the main branch SHALL run checks that fail on any of these:
- a broken internal or docs link
- a serious or critical automated accessibility violation on any page in light or dark
- an emoji or Unicode symbol used as an icon
- a third-party script other than the self-hosted analytics
- a page whose main text, navigation or links do not work without JavaScript
- horizontal scrolling at 360 px wide
- a page without a title, a meta description, a canonical link or a built social card; two pages with the same title
- an hreflang alternate that is not built, is not reciprocal or lacks an x-default
- a page that is not marked noindex and is missing from the sitemap

The checks that need a browser (accessibility, horizontal scrolling and the pass without JavaScript) SHALL visit every page in a nightly run and in a manual run. On a pull request and on the main branch they SHALL visit one page of every page template, every page of the home page in each language, and every page no template accounts for, derived from the templates and the built pages on each run so that a new template is included without a change to the checks. When a pull request changes only Markdown and images of the site's content, they SHALL instead visit the pages whose HTML differs from the last recorded build of the main branch, or the template set when no build is recorded. A failed nightly run SHALL open or update one issue, and the next green nightly run SHALL close it.

#### Scenario: Third-party script added
- **WHEN** a change adds a script loaded from another origin than the site or the self-hosted analytics
- **THEN** the checks fail and name the page and the script URL

#### Scenario: A page left out of the sitemap
- **WHEN** a built page is missing from `sitemap-0.xml`
- **THEN** `npm run check:dist` fails and names the page

#### Scenario: Accessibility regression
- **WHEN** a change lowers the contrast of body text below 4.5:1 in dark
- **THEN** the accessibility check fails and names the page, theme and element

#### Scenario: A new page template
- **WHEN** a pull request adds a page template under `src/pages/`
- **THEN** the browser checks of that pull request visit one page built from it, in light and dark at 360 and 1280 px and without JavaScript

#### Scenario: A new blog post
- **WHEN** a pull request only adds a post's Markdown and images
- **THEN** the browser checks visit the post and the pages that list it, and the nightly run visits every page

#### Scenario: A red night
- **WHEN** the nightly run fails on a page
- **THEN** an issue labelled `ci-nightly` names the run and the failed job, and it closes after the next green nightly run

#### Scenario: A second heading of the first level
- **WHEN** a page is built with two `<h1>` elements
- **THEN** `npm run check:dist` fails and names the page

#### Scenario: An image from another site's script
- **WHEN** a page loads a resource the Content-Security-Policy of `nginx.conf` does not allow
- **THEN** `npm run test:browser` fails and names the page and the refused resource
