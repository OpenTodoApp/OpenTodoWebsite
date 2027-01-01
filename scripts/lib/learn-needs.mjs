// Learn by need (learn-by-need D1): what a person wants to sort out, and every published lesson,
// idea, template, method, how-to and guide under exactly one need, in the order its page lists
// them. The first lesson opens the page. Plain ESM, so the pages, the content check and the tests
// read the same table. A new entry goes here too: the build fails on one that is missing, listed
// twice or gone, and names it.

/** @typedef {{ slug: string, title: string, line: string, group: 'life' | 'setup' | 'fix', href?: string, cover?: string, entries: string[] }} Need */

/** @type {Need[]} */
export const NEEDS = [
  {
    slug: 'start', title: 'Start with OpenTodo', line: 'Your first tasks, reminders and phone', group: 'setup',
    entries: [
      'lesson:get-started/first-tasks',
      'lesson:get-started/quick-add',
      'lesson:get-started/on-your-phone',
      'lesson:get-started/reminders',
      'lesson:get-started/find-anything',
      'how-to:sign-in-and-add-your-first-task',
      'how-to:add-a-task-with-everything-in-one-line',
      'how-to:install-on-your-phone',
      'how-to:set-a-reminder',
      'how-to:reminders-on-your-phone',
      'how-to:reminders-on-time-on-iphone',
      'how-to:your-day-on-the-lock-screen-and-watch',
    ],
  },
  {
    slug: 'home', title: 'Run a home', line: 'Chores, shopping, school and trips', group: 'life', cover: 'idea:school-week-board',
    entries: [
      'lesson:home-and-family/recurring-chores',
      'lesson:home-and-family/shared-household-list',
      'lesson:home-and-family/shopping-list',
      'lesson:home-and-family/whose-turn',
      'lesson:home-and-family/home-maintenance',
      'lesson:home-and-family/family-project',
      'idea:school-week-board',
      'idea:plant-watering-reminders',
      'idea:packing-list-for-every-trip',
      'idea:babysitter-list',
      'idea:birthdays-with-time-to-buy-a-present',
      'idea:whats-open-with-someone',
      'idea:keep-in-touch',
      'idea:remind-me-at-the-shop',
      'idea:washing-machine-done',
      'idea:printed-shopping-list',
      'template:household-chores',
      'template:meal-planning',
      'template:home-maintenance',
      'template:moving-house',
      'template:trip-planning',
      'how-to:make-a-task-repeat',
      'how-to:add-opentodofamily',
      'setup:household',
    ],
  },
  {
    slug: 'work', title: 'Keep work moving', line: 'Projects, clients and small teams', group: 'life', cover: 'lesson:work-and-projects/project-at-a-glance',
    entries: [
      'lesson:work-and-projects/inbox',
      'lesson:work-and-projects/project-at-a-glance',
      'lesson:work-and-projects/what-first',
      'lesson:work-and-projects/time-for-the-work',
      'lesson:work-and-projects/small-team',
      'lesson:work-and-projects/weekly-review',
      'idea:waiting-for-list',
      'idea:client-time-tracking',
      'idea:client-request-form',
      'idea:email-to-task',
      'idea:outlook-email-to-task',
      'template:product-launch',
      'template:new-job',
      'method:kanban',
      'how-to:turn-a-project-into-a-board',
      'how-to:share-a-project',
      'setup:small-team',
    ],
  },
  {
    slug: 'days', title: 'Plan your days', line: 'A Today you can finish, and ways to get there', group: 'life', cover: 'lesson:work-and-projects/time-for-the-work',
    entries: [
      'lesson:get-started/a-today-you-can-finish',
      'lesson:go-further/filters',
      'lesson:go-further/views',
      'lesson:go-further/keyboard',
      'idea:low-energy-evenings',
      'idea:evening-reminder-to-close-the-day',
      'template:weekly-review',
      'template:gtd-setup',
      'method:time-blocking',
      'method:eat-the-frog',
      'method:weekly-review',
      'method:eisenhower-matrix',
      'method:getting-things-done',
      'method:pomodoro',
      'method:inbox-zero-for-tasks',
      'method:para-method',
      'how-to:plan-your-day',
      'how-to:save-a-filter-as-a-view',
    ],
  },
  {
    slug: 'habits', title: 'Build habits, reach goals', line: 'Keep going on the hard weeks', group: 'life', cover: 'idea:running-habit',
    entries: [
      'lesson:habits-and-goals/habits',
      'lesson:habits-and-goals/targets-and-amounts',
      'lesson:habits-and-goals/a-habits-page',
      'lesson:habits-and-goals/goals',
      'lesson:habits-and-goals/measured-goals',
      'lesson:habits-and-goals/practice-week',
      'idea:running-habit',
      'idea:habit-with-a-friend',
      'idea:quarterly-goals',
      'template:study-plan',
      'method:smart-goals',
    ],
  },
  {
    slug: 'notes', title: 'Keep notes and ideas', line: 'Thoughts that sit next to the work', group: 'life', cover: 'idea:scan-a-receipt',
    entries: [
      'lesson:go-further/notes-and-tasks',
      'idea:daily-journal',
      'idea:scan-a-receipt',
      'idea:moving-day-diagram',
      'idea:plan-from-a-note',
      'idea:say-it-instead',
      'idea:quick-notes-tasks-later',
      'idea:notes-come-back',
      'idea:undo-a-bad-edit',
    ],
  },
  {
    slug: 'automation', title: 'Let it do more', line: 'Assistants, rules and other apps', group: 'life', cover: 'lesson:go-further/automations',
    entries: [
      'lesson:assistant/assistant-setup',
      'lesson:assistant/review-before-change',
      'lesson:assistant/ask-your-list',
      'lesson:assistant/claude-and-mcp',
      'lesson:assistant/agent-accounts',
      'lesson:go-further/automations',
      'lesson:go-further/connect',
      'idea:articles-to-read',
      'idea:save-a-page-from-your-browser',
      'setup:ai-on-your-terms',
    ],
  },
  {
    slug: 'switching', title: 'Move from another app', line: 'Bring your lists from the app you use now', group: 'setup', href: '/learn/library/switch/',
    entries: [
      'switch:todoist',
      'switch:ticktick',
      'switch:microsoft-todo',
      'switch:things',
      'switch:notion',
      'switch:omnifocus',
      'switch:super-productivity',
      'switch:linear',
      'switch:vikunja',
      'switch:tududi',
    ],
  },
  {
    slug: 'server', title: 'Run your server', line: 'Install, invite, back up, update', group: 'setup',
    entries: [
      'setup:your-first-server',
      'setup:opentodo-on-your-mac',
      'setup:raspberry-pi',
      'setup:keeping-your-server-healthy',
      'how-to:invite-people-to-your-server',
      'how-to:invite-someone-with-a-link',
      'how-to:add-a-passkey',
      'how-to:turn-on-backups',
      'how-to:update-the-server',
      'how-to:download-everything',
      'how-to:recover-the-owner-password',
    ],
  },
  {
    slug: 'problems', title: 'Fix a problem', line: 'Reminders, sync and signing in', group: 'fix',
    entries: [
      'how-to:reminders-not-arriving-on-iphone',
      'how-to:changes-not-showing-on-another-device',
      'how-to:cannot-sign-in',
      'how-to:invite-link-does-not-work',
      'how-to:app-looks-out-of-date',
      'how-to:find-a-missing-task',
      'how-to:restore-from-the-trash',
    ],
  },
];

/** Entries that open well on their own, for the Learn home: chosen by hand. */
export const FIRST_READS = [
  'lesson:get-started/first-tasks', 'lesson:get-started/quick-add', 'lesson:get-started/a-today-you-can-finish',
  'lesson:home-and-family/recurring-chores', 'setup:ai-on-your-terms', 'idea:plant-watering-reminders',
];

/**
 * The part of a recorded screenshot a card shows, so its words can be read at card size:
 * left and top edge, and width, as shares of the picture. `name` picks another recorded shot
 * than the first. Entries without a line here show the top left.
 * @type {Record<string, { crop: [number, number, number], name?: string }>}
 */
export const CARD_SHOTS = {
  'lesson:get-started/first-tasks': { crop: [0.078, 0.156, 0.844] },
  'lesson:get-started/quick-add': { crop: [0, 0, 0.562] },
  'lesson:get-started/on-your-phone': { crop: [0, 0, 1] },
  'lesson:get-started/reminders': { crop: [0, 0, 0.562] },
  'lesson:get-started/find-anything': { crop: [0.054, 0.148, 0.586] },
  'lesson:home-and-family/recurring-chores': { crop: [0.207, 0, 0.488], name: 'chores' },
  'lesson:home-and-family/shared-household-list': { crop: [0.207, 0, 0.488], name: 'shared-list' },
  'lesson:home-and-family/shopping-list': { crop: [0, 0, 0.586], name: 'groceries' },
  'lesson:home-and-family/whose-turn': { crop: [0.091, 0.114, 0.909] },
  'lesson:home-and-family/home-maintenance': { crop: [0, 0, 0.586] },
  'lesson:home-and-family/family-project': { crop: [0, 0, 0.508], name: 'board' },
  'idea:school-week-board': { crop: [0, 0.042, 0.577] },
  'idea:plant-watering-reminders': { crop: [0, 0, 0.586] },
  'idea:packing-list-for-every-trip': { crop: [0, 0, 0.586] },
  'idea:babysitter-list': { crop: [0.015, 0.017, 0.967] },
  'idea:birthdays-with-time-to-buy-a-present': { crop: [0, 0, 0.586] },
  'idea:remind-me-at-the-shop': { crop: [0.488, 0.063, 0.512] },
  'idea:washing-machine-done': { crop: [0, 0, 0.593] },
  'idea:printed-shopping-list': { crop: [0, 0, 1] },
  'lesson:work-and-projects/inbox': { crop: [0, 0, 0.586] },
  'lesson:work-and-projects/project-at-a-glance': { crop: [0, 0.05, 0.493] },
  'lesson:work-and-projects/what-first': { crop: [0, 0.042, 0.54] },
  'lesson:work-and-projects/time-for-the-work': { crop: [0.164, 0.037, 0.586] },
  'lesson:work-and-projects/small-team': { crop: [0, 0, 0.586] },
  'lesson:work-and-projects/weekly-review': { crop: [0, 0, 0.781] },
  'idea:waiting-for-list': { crop: [0, 0, 0.585] },
  'idea:client-time-tracking': { crop: [0, 0, 0.998] },
  'idea:client-request-form': { crop: [0.273, 0.025, 0.453] },
  'idea:email-to-task': { crop: [0, 0, 0.587] },
  'idea:outlook-email-to-task': { crop: [0, 0, 0.587] },
  'lesson:get-started/a-today-you-can-finish': { crop: [0.039, 0, 0.463] },
  'lesson:go-further/filters': { crop: [0, 0, 0.635] },
  'lesson:go-further/views': { crop: [0, 0, 1] },
  'lesson:go-further/keyboard': { crop: [0.015, 0, 0.882] },
  'idea:low-energy-evenings': { crop: [0, 0, 0.585] },
  'idea:evening-reminder-to-close-the-day': { crop: [0, 0, 0.682] },
  'lesson:habits-and-goals/habits': { crop: [0.383, 0.037, 0.617] },
  'lesson:habits-and-goals/targets-and-amounts': { crop: [0.383, 0.037, 0.617] },
  'lesson:habits-and-goals/a-habits-page': { crop: [0.188, 0.037, 0.781] },
  'lesson:habits-and-goals/goals': { crop: [0.188, 0.037, 0.742] },
  'lesson:habits-and-goals/measured-goals': { crop: [0.188, 0.037, 0.742] },
  'lesson:habits-and-goals/practice-week': { crop: [0, 0, 0.586] },
  'idea:running-habit': { crop: [0, 0.047, 0.939] },
  'idea:quarterly-goals': { crop: [0, 0, 0.963] },
  'lesson:go-further/notes-and-tasks': { crop: [0, 0, 0.513] },
  'idea:daily-journal': { crop: [0.195, 0.037, 0.469] },
  'idea:scan-a-receipt': { crop: [0.203, 0.037, 0.488] },
  'idea:moving-day-diagram': { crop: [0.203, 0.037, 0.547] },
  'idea:plan-from-a-note': { crop: [0.195, 0.037, 0.508] },
  'idea:say-it-instead': { crop: [0.313, 0.3, 0.391] },
  'idea:quick-notes-tasks-later': { crop: [0.195, 0.037, 0.508] },
  'idea:notes-come-back': { crop: [0.195, 0.037, 0.508] },
  'idea:undo-a-bad-edit': { crop: [0.094, 0.237, 0.586] },
  'lesson:assistant/assistant-setup': { crop: [0.648, 0, 0.352] },
  'lesson:assistant/review-before-change': { crop: [0.038, 0, 0.656] },
  'lesson:assistant/ask-your-list': { crop: [0.648, 0.075, 0.352] },
  'lesson:assistant/claude-and-mcp': { crop: [0.375, 0.037, 0.586] },
  'lesson:assistant/agent-accounts': { crop: [0.195, 0.037, 0.508] },
  'lesson:go-further/automations': { crop: [0, 0, 0.659] },
  'lesson:go-further/connect': { crop: [0.04, 0, 0.573] },
  'idea:articles-to-read': { crop: [0, 0, 0.593] },
  'idea:save-a-page-from-your-browser': { crop: [0, 0, 0.75] },
};

export const needHref = (need) => need.href ?? `/learn/for/${need.slug}/`;

/** What is wrong between the table and the published entries: `published` holds keys like "idea:daily-journal". */
export function needProblems(published, needs = NEEDS) {
  const problems = [];
  const at = new Map();
  for (const n of needs) for (const e of n.entries) {
    if (at.has(e)) problems.push(`"${e}" is listed under both "${at.get(e)}" and "${n.slug}"`);
    at.set(e, n.slug);
  }
  const live = new Set(published);
  for (const e of live) if (!at.has(e)) problems.push(`"${e}" is published but under no need: add it to one in scripts/lib/learn-needs.mjs`);
  for (const [e, slug] of at) if (!live.has(e)) problems.push(`"${e}" is listed under "${slug}" but is not published`);
  return problems;
}
