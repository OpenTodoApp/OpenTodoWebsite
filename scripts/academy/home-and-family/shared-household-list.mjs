// Home and family, lesson 1: "One list for the whole household". Sam has a Home project with the
// household's jobs; Alex, who lives with Sam, has an account on the same server. The clip shares
// Home with Alex as an editor, then switches to Alex, who accepts the invitation from the bell and
// finds Home in the sidebar. The shots: the Share dialog with both members, and the shared list.
// Example data only (Sam and Alex).
import { OWNER as SAM } from '../../lib/recorder.mjs';

let home;
const ALEX = { name: 'Alex', email: 'alex@example.com', password: 'another long example passphrase' };

export async function seed(api, { day }) {
  // Alex gets an account through a server invitation; the api helper then signs Sam back in.
  const { link } = await api('POST', '/api/v1/invitations', { email: ALEX.email });
  await api('POST', '/api/v1/auth/register', { ...ALEX, invitation: link.split('/').pop() });
  await api('POST', '/api/v1/auth/login', SAM);
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' }));
  const task = (title, extra = {}) => api('POST', '/api/v1/tasks', { title, project_id: home, ...extra });
  await task('Book the boiler service', { due: { date: day(3) } });
  await task('Fix the dripping bathroom tap');
  await task('Buy a new shower curtain');
  await task('Renew the home insurance', { due: { date: day(10) } });
  await task('Take the old sofa to the tip');
}

/** Signs the page's context in as someone else, through the same login the app uses. */
async function signInAs(p, base, who) {
  const res = await fetch(`${base}/api/v1/auth/login`, { method: 'POST', headers: { Origin: new URL(base).origin, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: who.email, password: who.password }) });
  if (!res.ok) throw new Error(`sign-in as ${who.name} failed: ${res.status}`);
  const [name, value] = res.headers.getSetCookie().find((c) => c.startsWith('opentodo_session=')).split(';')[0].split('=');
  await p.context().clearCookies();
  await p.context().addCookies([{ name, value, domain: new URL(base).hostname, path: '/' }]);
}

export async function scenes({ page, shot, clip, base }) {
  await clip('share-home', async ({ page: p, step }) => {
    await p.goto(`${base}/project/${home}`);
    await p.getByText('Take the old sofa to the tip').waitFor();
    await p.waitForTimeout(600);
    await step('In the Home project, select Share', async () => {
      await p.getByRole('button', { name: 'Share', exact: true }).click();
      await p.getByRole('textbox', { name: 'Email' }).waitFor();
    });
    await step("Type Alex's email and keep the role editor", async () => {
      await p.getByRole('textbox', { name: 'Email' }).click();
      await p.keyboard.type(ALEX.email, { delay: 60 });
    });
    await step('Share: Alex gets an invitation to accept', async () => {
      await p.getByRole('dialog').getByRole('button', { name: 'Share', exact: true }).click();
      await p.getByText(/they get an\s+invitation to accept/).waitFor();
    });
    await step("Alex signs in: a dot on the bell", async () => {
      await signInAs(p, base, ALEX);
      await p.goto(`${base}/upcoming`);
      await p.getByText('Nothing scheduled yet.').waitFor();
    });
    await step('Alex opens the bell and selects Accept', async () => {
      await p.getByRole('button', { name: 'Notifications' }).click();
      await p.getByRole('button', { name: 'Accept' }).waitFor();
      await p.waitForTimeout(900);
      await p.getByRole('button', { name: 'Accept' }).click();
      await p.getByRole('button', { name: /^Home\b.*open tasks/ }).waitFor();
    });
    await step('Home is now on both lists, with the same tasks', async () => {
      await p.keyboard.press('Escape');
      await p.getByRole('button', { name: /^Home\b.*open tasks/ }).click();
      await p.getByText('Take the old sofa to the tip').waitFor();
      await p.mouse.move(900, 700);
    });
  }, { poster: 6 });

  // Sam's Share dialog, now with Alex as an editor.
  await page.goto(`${base}/project/${home}`);
  await page.getByText('Take the old sofa to the tip').waitFor();
  await page.getByRole('button', { name: 'Share', exact: true }).click();
  const members = page.getByRole('list', { name: 'Members' });
  await members.getByText('Alex', { exact: true }).waitFor();
  await members.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const box = await members.boundingBox();
  await shot('members', { alt: 'The members of the shared Home project in the Share dialog: Sam (you), the owner, and Alex, an editor, with Remove and Make owner next to Alex\'s role.', clip: { x: box.x - 24, y: box.y - 16, width: box.width + 48, height: box.height + 32 } });
  await page.keyboard.press('Escape');

  // The shared list from Sam's side.
  await page.goto(`${base}/project/${home}`);
  await page.getByText('Take the old sofa to the tip').waitFor();
  await page.mouse.move(900, 700);
  await page.waitForTimeout(800);
  await shot('shared-list', { alt: 'The Home project with five household jobs, from Book the boiler service on Thursday to Take the old sofa to the tip; in the sidebar Home has the people icon of a shared project.', clip: { x: 0, y: 0, width: 1280, height: 420 } });
}
