// Idea "The school week on one board": a shared School week project with a column per day,
// each task assigned to the parent who handles it. Example data only (Sam and Alex).
import { OWNER as SAM } from '../../lib/recorder.mjs';

let board;
const ALEX = { name: 'Alex', email: 'alex@example.com', password: 'another long example passphrase' };

export async function seed(api, { day }) {
  // Alex, the other parent, gets an account through Sam's invitation; the api helper then signs Sam back in.
  const { link } = await api('POST', '/api/v1/invitations', { email: ALEX.email });
  const { user: alex } = await api('POST', '/api/v1/auth/register', { ...ALEX, invitation: link.split('/').pop() });
  const { user: sam } = await api('POST', '/api/v1/auth/login', SAM);
  ({ id: board } = await api('POST', '/api/v1/projects', { name: 'School week', color: '#f59e0b' }));
  await api('POST', `/api/v1/projects/${board}/members`, { email: ALEX.email, role: 'editor' });
  await api('POST', '/api/v1/auth/login', ALEX);
  const { invitations } = await api('GET', '/api/v1/me/member-invitations');
  for (const inv of invitations) await api('POST', `/api/v1/me/member-invitations/${inv.id}/accept`);
  await api('POST', '/api/v1/auth/login', SAM);
  const alexId = alex.id;

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const sections = {};
  for (const name of days) sections[name] = (await api('POST', '/api/v1/sections', { name, project_id: board })).id;
  const task = (dayName, title, who) => api('POST', '/api/v1/tasks', { title, project_id: board, section_id: sections[dayName], due: { date: day(days.indexOf(dayName)) }, assignee_id: who });
  await task('Monday', 'Mia: swimming bag', sam.id);
  await task('Monday', 'Leo: reading book back', alexId);
  await task('Tuesday', 'Leo: football boots', sam.id);
  await task('Tuesday', 'Sign the museum trip form', alexId);
  await task('Wednesday', 'Mia: recorder lesson', alexId);
  await task('Wednesday', 'Pick up at 15:00, early finish', sam.id);
  await task('Thursday', 'Mia: spelling test', sam.id);
  await task('Thursday', 'Leo: PE kit', alexId);
  await task('Friday', 'Bake sale: bring a cake', sam.id);
  await task('Friday', 'Leo: library books', alexId);
  await task('Monday', 'Pay for school lunches', alexId);
  await task('Wednesday', 'Mia: costume for the play', sam.id);
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${board}`);
  await page.getByText('Leo: library books').waitFor();
  await page.getByRole('button', { name: 'Hide sidebar' }).click();
  await page.getByRole('button', { name: /^Display options/ }).click();
  await page.getByRole('radio', { name: 'Board' }).click();
  await page.keyboard.press('Escape');
  await page.getByText('Thursday', { exact: true }).first().waitFor();
  await page.mouse.move(640, 700);
  await page.waitForTimeout(800);
  await shot('board', {
    alt: 'The School week project as a board with a column per day, Monday to Thursday in view. Each card names the child and the thing, such as Mia: swimming bag, with its date and who handles it, You or Alex.',
    clip: { x: 66, y: 0, width: 1214, height: 480 },
  });
}
