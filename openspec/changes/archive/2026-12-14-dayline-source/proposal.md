# Proposal: dayline-source

## Why

Dayline moved into the OpenTodoApp organization (2026-12-14) and published its source code under the MIT licence at https://github.com/OpenTodoApp/dayline-todo. Its entry still says the source will be published with version 1.0, and the spec uses it as the example of a project without published source.

## What Changes

- Dayline's entry gets its licence (MIT) and its Source code link. It loses the "published with version 1.0" line and the note that its screenshots come from its website.
- The scenario for a project without published source no longer names Dayline.

Out of scope: any other project.

## Capabilities

### Modified Capabilities

- `website-community`: the "Source not published yet" scenario describes any such project instead of Dayline.

## Impact

`src/lib/community.ts`. No dependency, no script.
