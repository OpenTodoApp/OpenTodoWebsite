## Why

PikaPods, InstaPods and Werkstatt share part of their revenue with the project, and `/get/run/` does not say so. A reader should be able to tell which links earn the project money. On 2026-12-03 the owner took the earlier disclosure line off this page: this change reverses that decision, so it merges only with their yes to the wording.

## What Changes

- `/get/run/`: under the PikaPods and InstaPods buttons, and at the end of Werkstatt's line, one sentence: "Ad: PikaPods shares part of its revenue with OpenTodo."
- `src/lib/hosting.ts`: each host says whether it pays the project (`paysProject`), and the sentence follows from it.

Out of scope: the order of the hosts, their facts and buttons, the support page's own line about PikaPods, and published blog posts.

## Impact

- One page and a few lines of CSS. No new dependency, script or request.
