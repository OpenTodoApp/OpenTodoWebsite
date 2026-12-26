// Idea "Keep a habit together with someone": Sam and Mia both stretch every evening. The shot is
// the page they share, both done today, with a sealed note of Mia's. Example data only.
//
// The server works out a partner's days on its own clock, so this scene keeps the real one.
import { OWNER as SAM } from '../../lib/recorder.mjs';

export const realClock = true;

const MIA = { name: 'Mia', email: 'mia@example.com', password: 'a long example passphrase for mia' };
const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
let stretch;
let partnership;

export async function seed(api) {
  const { link } = await api('POST', '/api/v1/invitations', { email: MIA.email });

  const habit = async (title, color, kept) => {
    const h = await api('POST', '/api/v1/tasks', { title, due: { date: day(-6) }, recurrence: 'every day', habit: true, habit_color: color });
    for (const n of kept) {
      // Today counts on an occurrence due today, so the due date moves there first.
      if (n === 0) await api('PATCH', `/api/v1/tasks/${h.id}`, { due: { date: day(0) } });
      await api('POST', `/api/v1/habits/${h.id}/log`, { state: 'done', date: day(n) });
    }
    return h.id;
  };
  stretch = await habit('Evening stretch', '#0d9488', [-6, -5, -4, -2, -1, 0]);

  await api('POST', '/api/v1/auth/register', { ...MIA, invitation: link.split('/').pop() });
  await api('POST', '/api/v1/auth/login', SAM);
  await api('POST', `/api/v1/habits/${stretch}/partners`, { email: MIA.email, mode: 'together' });
  await api('POST', '/api/v1/auth/login', MIA);
  const mine = await habit('Evening stretch', '#0d9488', [-6, -5, -3, -2, -1, 0]);
  const { partners } = await api('GET', '/api/v1/habit-partners');
  partnership = partners.find((p) => p.status === 'received').id;
  await api('POST', `/api/v1/habit-partners/${partnership}/accept`, { habit_id: mine });
  await api('POST', `/api/v1/habit-partners/${partnership}/cheers`, { text: 'Touched my toes today. Your turn!' });
  await api('POST', `/api/v1/habit-partners/${partnership}/cheers`, { kind: 'sealed', text: 'Dinner is on me', after_days: 3 });
  await api('POST', '/api/v1/auth/login', SAM);
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/habits/with/${partnership}`);
  await page.locator('[data-two-rings="joined"]').waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1200);
  await shot('partner-page', {
    alt: 'Evening stretch, with Mia: two rings joined with a check, 1 day together, both done today; the last seven days of Sam and of Mia, with each day both kept drawn as one shape; five emoji and a field to write to her; a note from Mia that opens after 3 more days; and her message, Touched my toes today.',
    clip: { x: 256, y: 0, width: 760, height: 760 },
  });
}
