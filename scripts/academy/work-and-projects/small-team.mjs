// Work and projects, lesson 5: "Work with a small team". Sam and Alex share the Client website
// project; the tasks are split between them and one already has a comment thread. The clip
// assigns a task to Alex and leaves a comment with a mention. Example data only (Sam and Alex).
import { OWNER as SAM } from '../../lib/recorder.mjs';

export let site;
const ALEX = { name: 'Alex', email: 'alex@example.com', password: 'another long example passphrase' };

export async function seed(api, { day }) {
  // Alex gets an account through Sam's invitation; then Sam shares the project as editor.
  const { link } = await api('POST', '/api/v1/invitations', { email: ALEX.email });
  const { user: alex } = await api('POST', '/api/v1/auth/register', { ...ALEX, invitation: link.split('/').pop() });
  const { user: sam } = await api('POST', '/api/v1/auth/login', SAM);
  ({ id: site } = await api('POST', '/api/v1/projects', { name: 'Client website', color: '#2563eb' }));
  await api('POST', `/api/v1/projects/${site}/members`, { email: ALEX.email, role: 'editor' });
  await api('POST', '/api/v1/auth/login', ALEX);
  const { invitations } = await api('GET', '/api/v1/me/member-invitations');
  for (const inv of invitations) await api('POST', `/api/v1/me/member-invitations/${inv.id}/accept`);
  await api('POST', '/api/v1/auth/login', SAM);

  const task = (title, offset, who) => api('POST', '/api/v1/tasks', { title, project_id: site, ...(offset !== null && { due: { date: day(offset) } }), ...(who && { assignee_id: who }) });
  await task('Write the copy for the pricing page', 2, null);
  await task('Choose the photos for the home page', 1, alex.id);
  const form = await task('Fix the contact form on mobile', 0, sam.id);
  await task('Send the draft to the client', 4, sam.id);
  await task('Set up the staging site', null, alex.id);
  await task('Check the site on a small screen', 3, alex.id);
  // Alex's question on the contact form, so the thread has a start.
  await api('POST', '/api/v1/auth/login', ALEX);
  await api('POST', `/api/v1/tasks/${form.id}/comments`, { body: 'It only fails on the iPhone. Could it be the date field?' });
  await api('POST', '/api/v1/auth/login', SAM);
}

export async function scenes({ page, shot, clip, base }) {
  // Who does what: the shared project's list with an avatar on every assigned row.
  await page.goto(`${base}/project/${site}`);
  await page.getByText('Check the site on a small screen').waitFor();
  await page.mouse.move(640, 760);
  await page.waitForTimeout(800);
  await shot('who-does-what', {
    alt: 'The shared Client website project with Sam and Alex in its header and six tasks; each row shows its date and who it is assigned to, You or Alex, and Fix the contact form on mobile has one comment. Write the copy for the pricing page has no one yet.',
    clip: { x: 256, y: 0, width: 1024, height: 420 },
  });

  // Roles: the Share dialog with Alex as editor.
  await page.getByRole('button', { name: 'Share', exact: true }).click();
  await page.getByText('Make owner').waitFor();
  await page.waitForTimeout(600);
  await shot('roles', {
    alt: 'The Share dialog of Client website: an email box with the role editor and a Share button, Invite with a link, Share with a public link, and at the bottom the members, Sam (you) as owner and Alex as editor, with Remove and Make owner.',
    clip: { x: 404, y: 0, width: 472, height: 800 },
  });
  await page.keyboard.press('Escape');

  await clip('assign-and-comment', async ({ page: p, step }) => {
    await p.goto(`${base}/project/${site}`);
    await p.getByText('Check the site on a small screen').waitFor();
    await p.waitForTimeout(600);
    await step('The pricing copy has no one yet. Select it', async () => {
      await p.getByText('Write the copy for the pricing page').click();
    });
    await step('Press Shift+A and type a name', async () => {
      await p.keyboard.press('Shift+A');
      await p.getByRole('listbox', { name: 'Assignee' }).waitFor();
      await p.keyboard.type('Alex', { delay: 120 });
    });
    await step('Enter assigns it, and Alex gets a notification', async () => {
      await p.keyboard.press('Enter');
      await p.getByText('Assigned to Alex').first().waitFor();
      // Since 1.31 a task can have several people, so the picker stays open after a pick.
      if (await p.getByRole('listbox', { name: 'Assignee' }).isVisible()) await p.keyboard.press('Escape');
    });
    await step('Open the task to leave a comment', async () => {
      await p.keyboard.press('Enter');
      await p.getByRole('button', { name: /Write a comment/ }).click();
    });
    await step('Type @ to mention Alex, then the message', async () => {
      await p.keyboard.type('@Al', { delay: 120 });
      await p.getByRole('option', { name: /Alex/ }).waitFor();
      await p.keyboard.press('Enter');
      await p.keyboard.type(' the prices are in the brief, page 3.', { delay: 45 });
    });
    await step('Ctrl+Enter posts it in the task\'s thread', async () => {
      await p.keyboard.press('Control+Enter');
      await p.getByText('just now').first().waitFor();
      await p.mouse.move(900, 300);
    });
  }, { poster: 6 });
}
