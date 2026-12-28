# Content backlog

The next pieces, top first. Each names its audience, the template it ships with and the docs it relies on. The drafting routine takes the top item that has no open pull request.

| # | Working title | Kind | Audience | Template | Docs it relies on |
| --- | --- | --- | --- | --- | --- |
| 1 | Moving from Todoist without losing anything | guide | Todoist users | (none) | /docs/import/, /docs/import-export/ |
| 3 | Planning a wedding as a couple | template + guide | households | Wedding (new) | /docs/sharing/, /docs/sections-and-boards/ |
| 6 | Sprint-free planning for a team of five | guide | small teams | Product launch | /docs/sections-and-boards/, /docs/views/ |
| 8 | Renovation project | template | households | Renovation (new) | /docs/tasks-and-projects/, /docs/reminders/ |
| 9 | What local-first means for you | blog (Ownership) | everyone | (none) | /docs/offline-and-sync/ |
| 10 | Freelancer client tracker | template | freelancers | Client projects (new) | /docs/labels-and-filters/, /docs/time-blocking/ |
| 12 | Job search tracker | template (Professionals, board) | professionals | Job search (new) | /docs/sections-and-boards/, /docs/reminders/ |
| 13 | Exam revision, four weeks out | template (Students, calendar) | students | Exam revision (new) | /docs/time-blocking/, /docs/recurrence/ |
| 14 | Onboarding a new hire | template (Teams, board) | small teams | Onboarding (new) | /docs/sharing/, /docs/sections-and-boards/ |
| 15 | Content calendar for a small team | template (Teams, calendar) | small teams | Content calendar (new) | /docs/time-blocking/, /docs/recurrence/ |

When a piece ships, remove its row in the same pull request. New templates need their screenshots captured against the pinned app image (`npm run templates:check -- --shots`), so they ship from an environment that can run it.

## Academy

Rows 2, 4, 7 and 11 shipped as Academy lessons and ideas (the shopping list, the inbox with email, an assistant on your own model, the packing list). A new piece that teaches a way of working in the app is a lesson or an idea, not a post: an idea when it fits one screen (at most three steps, one picture), a lesson when it needs steps, a clip and "Good to know" (`openspec/changes/academy/design.md`, D3 and D4). Each declares the search phrase it is written for; `npm run check:intent` refuses a phrase another page already has.

Waiting for the OpenTodo release after 1.31 (the notes as Sheets, OpenTodo pull request 3800; write it in the pull request that pins that release):

- Idea "Your notes, readable at a glance" (needs entry `notes` in `scripts/lib/learn-needs.mjs`): open Notes, choose a project above the sheets, pin what you open most. Docs: /docs/notes/, /docs/notes-home/. One picture of the Sheets.
- `ideas/undo-a-bad-edit`, step 1: name **Details**, then **Versions**.
- `academy/go-further/notes-and-tasks`, "Notes of their own": one sentence on the Sheets.
- Take again the pictures that show the Notes page or an open note: `daily-journal`, `quick-notes-tasks-later`, `moving-day-diagram`, `undo-a-bad-edit`, `scan-a-receipt`, `plan-from-a-note`.

## Blog

Blog posts are planned in the private repository `OpenTodoApp/social` (`blog/PLAN.md`), together with the social channels; the next post there is the next one to draft. "OpenTodo in practice" ended when its posts became lessons; ideas of that kind go to the Academy. Posts still ship from here as draft pull requests (`src/content/blog/<slug>/index.md`, `draft: true`), and release posts follow every release as before.

Waiting for the OpenTodo release that has People (OpenTodo pull request 3788):

- Idea "Everything to ask someone, before you call" (`ideas/before-you-call-someone`), written with its scene in a draft pull request of its own. In the pull request that pins that release: take its picture with `npm run academy:record -- ideas/before-you-call-someone`, then merge both.
