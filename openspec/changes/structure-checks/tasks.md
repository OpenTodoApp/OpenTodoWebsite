# Tasks

## 1. The check

- [ ] 1.1 Add `scripts/checks/structure.mjs` with the section rule (D1), parsing the list from `openspec/specs/website-platform/spec.md`. Verify: a unit test with a fixture `dist/` containing `/resources/` fails naming it, and a spec without the requirement fails with "Structure checks requirement not found".
- [ ] 1.2 Add the header and current-item rule (D2), using a `.mjs` export of `HUBS`. Verify: unit tests where a template page marks Learn (fails, naming Features) and `/about/` marks nothing (passes).
- [ ] 1.3 Add the shared-chrome rule, exempting Docs served as shipped while the bundle lacks `docs-content/`. Verify: unit tests with a page missing the footer (fails) and a shipped Docs page (skipped).
- [ ] 1.4 Add the heading rule with `structure-pairs.json` (D4). Verify: unit tests with an undeclared duplicate (fails, naming both pages) and a declared pair without a reason (fails).
- [ ] 1.5 Add the depth and section-navigation rule (D3). Verify: unit tests where a page reachable only at depth 4 fails and reports its shortest path, and an API page missing from the rail fails.
- [ ] 1.6 Add the breadcrumb and language rules. Verify: unit tests for a BreadcrumbList starting with the wrong hub, a German page linking an English page that has a German twin, and an English-only link without `hreflang="en"`.

## 2. Turn it on

- [ ] 2.1 Add `check:structure` to `package.json` and to `check:dist`. Verify: `npm run check:dist` runs it and prints the rule count.
- [ ] 2.2 Run it on the built site after `site-hubs`, and fix or declare every finding (pairs with reasons). Verify: `npm run build && npm run check:dist` passes on main.
- [ ] 2.3 Document the rules and `structure-pairs.json` in `AGENTS.md` under "Non-negotiables". Verify: the section names the command and the file, and both exist.
