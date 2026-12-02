// Go further, lesson 2: "Lists that answer a question". Sam's Home and Work projects with home,
// errand and waiting labels; the clip builds "@home & (due = this week | no date) & !@waiting" term
// by term on the New view page and saves it; the shots show the builder and a dashboard of views.
// Example data only.
let morning;

export async function seed(api, { day }) {
  const project = async (name, color) => (await api('POST', '/api/v1/projects', { name, color })).id;
  const home = await project('Home', '#16a34a');
  const work = await project('Work', '#2563eb');
  const label = async (name) => (await api('POST', '/api/v1/labels', { name })).id;
  const atHome = await label('home');
  const errand = await label('errand');
  const waiting = await label('waiting');
  const task = (title, project_id, labels, offset) => api('POST', '/api/v1/tasks', { title, project_id, labels, ...(offset !== null && { due: { date: day(offset) } }) });
  await task('Fix the bathroom light', home, [atHome], 1);
  await task('Renew the car insurance online', home, [atHome], 3);
  await task('Sort the photos from the summer', home, [atHome], null);
  await task('Paint the garden fence', home, [atHome], 12);
  await task('Council: date for the new bins', home, [atHome, waiting], 2);
  await task('Buy light bulbs', home, [errand], 1);
  await task('Pick up the dry cleaning', home, [errand], 2);
  await task('Write up the meeting notes', work, [atHome], 2);
  await task('Prepare the slides for Thursday', work, [], 3);
  await task('Priya: signed contract', work, [waiting], 1);
  const view = async (name, query) => (await api('POST', '/api/v1/views', { name, query, pinned: false })).id;
  const errands = await view('Errands', '@errand & due <= 7 days');
  const waitingFor = await view('Waiting for', '@waiting');
  const thisWeek = await view('Due this week', 'due = this week & !@waiting');
  ({ id: morning } = await api('POST', '/api/v1/views', { name: 'Morning', kind: 'dashboard', panels: [thisWeek, errands, waitingFor], pinned: true }));
}

const QUERY = '@home & (due = this week | no date) & !@waiting';

/** Opens Upcoming with the pointer out of the way. */
async function start(p, base) {
  await p.goto(`${base}/upcoming`);
  await p.getByText('Fix the bathroom light').first().waitFor();
  await p.mouse.move(900, 760);
  await p.waitForTimeout(600);
}

export async function scenes({ page, shot, clip, base }) {
  // The New view page with the whole query: the builder reads it back as conditions.
  await start(page, base);
  await page.keyboard.press('g');
  await page.keyboard.press('f');
  await page.getByRole('textbox', { name: 'Filter query' }).waitFor();
  await page.keyboard.type(QUERY, { delay: 10 });
  await page.getByText('4 tasks match').waitFor();
  await page.waitForTimeout(600);
  await shot('builder', {
    alt: 'The New view page with the query @home & (due = this week | no date) & !@waiting. The builder above it reads All of these: Label is home; a group Any of these: Due this week, No due date; and Not Label is waiting. 4 tasks match: Fix the bathroom light, Renew the car insurance online and Sort the photos from the summer in Home, and Write up the meeting notes in Work.',
    clip: { x: 256, y: 0, width: 1024, height: 796 },
  });

  // A dashboard of three saved views side by side.
  await page.goto(`${base}/views/${morning}`);
  await page.getByText('Council: date for the new bins').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(600);
  await shot('dashboard', {
    alt: 'The dashboard Morning, 3 of 6 panels, with three saved views side by side: Due this week with six tasks from Home and Work, Errands with Buy light bulbs and Pick up the dry cleaning, and Waiting for with Council: date for the new bins and Priya: signed contract.',
    clip: { x: 256, y: 0, width: 1024, height: 700 },
  });

  await clip('build-a-filter', async ({ page: p, step }) => {
    await start(p, base);
    const input = p.getByRole('textbox', { name: 'Filter query' });
    await step('G then F opens a new view', async () => {
      await p.keyboard.press('g');
      await p.keyboard.press('f');
      await input.waitFor();
    });
    await step('Start with one term: the label @home', async () => {
      await p.keyboard.type('@home', { delay: 70 });
      await p.getByText('6 tasks match').waitFor();
    });
    await step('& adds a condition; ( | ) offers a choice', async () => {
      await p.keyboard.type(' & (due = this week | no date)', { delay: 45 });
      await p.getByText('5 tasks match').waitFor();
    });
    await step('! leaves out what you are waiting on', async () => {
      await p.keyboard.type(' & !@waiting', { delay: 60 });
      await p.getByText('4 tasks match').waitFor();
    });
    await step('Enter goes to the results; S saves them', async () => {
      await p.keyboard.press('Enter');
      await p.waitForTimeout(300);
      await p.keyboard.press('s');
      await p.getByPlaceholder('Name this view').waitFor();
    });
    await step('Name it: the view is pinned in the sidebar', async () => {
      await p.keyboard.type('From home this week', { delay: 50 });
      await p.keyboard.press('Enter');
      await p.waitForURL(/\/views\/(?!new)/);
      await p.getByText('From home this week').first().waitFor();
    });
  }, { poster: 4 });
}
