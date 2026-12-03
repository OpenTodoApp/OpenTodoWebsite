// Notices above the header (site-hubs "One notice at a time"): every time-limited strip is listed
// here with its end date, and a page shows at most one, the one that ends first.
import { SURVEY } from './../../src/lib/survey.mjs';

/** @type {{ id: string, end: string }[]} */
export const NOTICES = [{ id: 'survey', end: SURVEY.end }];

/** The notice to show on a build on `date` (UTC), or null: the due one that ends first. */
export function currentNotice(date = new Date(), notices = NOTICES) {
  const today = date.toISOString().slice(0, 10);
  return [...notices].filter((n) => today <= n.end).sort((a, b) => a.end.localeCompare(b.end))[0] ?? null;
}
