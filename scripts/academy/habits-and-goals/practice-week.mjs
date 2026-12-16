// Habits and goals, lesson 6: "A week of practice, ticked off day by day". Sam and Mia share a
// project called Practice. The first clip pastes the list from Monday's piano lesson into it, one
// exercise per line, each repeating every day until Sunday and assigned to Mia. The second clip,
// on a phone signed in as Mia, ticks two exercises in Today; they come back tomorrow. The shot is
// a task's Completed days, which is how anyone in the project sees how the week went.
// Example data only.
import { OWNER as SAM } from '../../lib/recorder.mjs';

let practice;
const MIA = { name: 'Mia', email: 'mia@example.com', password: 'a long example passphrase for mia' };
const LIST = [
  'Piano: Piece 1 every day until sun &mia',
  'Piano: Piece 2 every day until sun &mia',
  'Piano: Piece 3, bars 1–8, ten times every day until sun &mia',
  'Piano: 25 finger exercises every day until sun &mia',
].join('\n');

export async function seed(api, { day }) {
  // Mia gets an account and accepts Practice as an editor; the api helper then signs Sam back in.
  const { link } = await api('POST', '/api/v1/invitations', { email: MIA.email });
  await api('POST', '/api/v1/auth/register', { ...MIA, invitation: link.split('/').pop() });
  await api('POST', '/api/v1/auth/login', SAM);
  ({ id: practice } = await api('POST', '/api/v1/projects', { name: 'Practice', color: '#8b5cf6' }));
  await api('POST', `/api/v1/projects/${practice}/members`, { email: MIA.email, role: 'editor' });
  await api('POST', '/api/v1/auth/login', MIA);
  const { invitations } = await api('GET', '/api/v1/me/member-invitations');
  for (const inv of invitations) await api('POST', `/api/v1/me/member-invitations/${inv.id}/accept`);
  const me = await api('GET', '/api/v1/me');
  const mia = me.user?.id ?? me.id;
  await api('POST', '/api/v1/auth/login', SAM);

  // The clock starts on Monday 3 March 2031, the day of the piano lesson. Football was on Saturday.
  const task = async (title, recurrence, offset = 0) => {
    const { id } = await api('POST', '/api/v1/tasks', { title, project_id: practice, due: { date: day(offset) }, recurrence });
    await api('PATCH', `/api/v1/tasks/${id}`, { assignee_id: mia });
  };
  await task('Football: 30 keepy-ups', 'every mon, wed, fri until 2031-03-07');
  await task('Feed the cat', 'every day');
  await task('Tidy your room', 'every saturday', 5);
}

const openPractice = async (p, base) => {
  await p.goto(`${base}/project/${practice}`);
  await p.getByText('Feed the cat').first().waitFor();
  await p.mouse.move(900, 720);
  await p.waitForTimeout(600);
};

const tick = (p, title) => p.getByRole('listitem').filter({ hasText: title }).getByRole('button', { name: 'Complete task' }).first().click();

export async function scenes({ page, shot, clip, base }) {
  await clip('paste-the-lesson', async ({ page: p, step }) => {
    await openPractice(p, base);
    await step('After the lesson, paste what the teacher set, one exercise per line', async () => {
      await p.getByPlaceholder(/Add a task to Practice/).click();
      await p.evaluate((text) => {
        const dt = new DataTransfer();
        dt.setData('text/plain', text);
        document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
      }, LIST);
      await p.getByRole('button', { name: /Add 4 tasks/ }).waitFor();
    });
    await step('Each line says: every day until Sunday, for Mia', async () => {
      await p.getByRole('button', { name: /Add 4 tasks/ }).hover();
      await p.waitForTimeout(1200);
    });
    await step('Add 4 tasks: the week of piano is planned', async () => {
      await p.keyboard.press('Enter');
      await p.getByText('Piano: 25 finger exercises').first().waitFor();
      await p.keyboard.press('Escape');
      await p.mouse.move(900, 720);
    });
  }, { poster: 3 });

  await clip('mia-ticks-them', async ({ page: p, step }) => {
    // Mia's own phone: sign in as her before the first step.
    await p.request.post(`${base}/api/v1/auth/login`, { data: MIA });
    await p.goto(`${base}/today`);
    await p.getByText('Piano: Piece 1').first().waitFor();
    await p.waitForTimeout(600);
    await step('On her phone, Mia sees today’s practice and her chores', async () => {
      await p.waitForTimeout(1500);
    });
    await step('She ticks what she has played', async () => {
      await tick(p, 'Piano: Piece 1');
      await p.waitForTimeout(700);
      await tick(p, 'Piano: 25 finger exercises');
      await p.waitForTimeout(900);
    });
    await step('They are done for today, and back tomorrow, until Sunday', async () => {
      await p.waitForTimeout(1500);
    });
  }, { phone: true, poster: 2 });

  // Back on Sam's laptop: a task's Completed days show how the week is going.
  await openPractice(page, base);
  await page.getByText('Piano: Piece 1').first().hover();
  await page.getByRole('listitem').filter({ hasText: 'Piano: Piece 1' }).getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Open details' }).click();
  await page.getByText(/^Completed/).first().waitFor();
  await page.waitForTimeout(800);
  await shot('completed-days', { alt: 'Piano: Piece 1 open on Sam\'s laptop: due tomorrow, repeating every day until 9 Mar, assigned to Mia, in Practice, and under Completed one day so far, Mon 3 Mar.', clip: { x: 256, y: 0, width: 1024, height: 400 } });
}
