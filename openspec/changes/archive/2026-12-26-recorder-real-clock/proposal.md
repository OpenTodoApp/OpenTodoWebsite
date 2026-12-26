# Record a habit partner's week on the real clock

## Why
A habit partner's days are worked out by the server on its own clock. The recorder fixes only the browser's clock, so a partner's week would be empty in every picture.

## What Changes
- A scene that shows something the server works out on its own day may export `realClock = true`; the recorder then leaves the browser's clock alone. Every other scene keeps the fixed one.

## Impact
- Spec: `website-academy`. Code: `scripts/record-academy.mjs`. The first scene is `ideas/habit-with-a-partner`.
