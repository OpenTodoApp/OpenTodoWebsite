// Work and projects, lesson 1: "One place for everything that comes in". Sam's Inbox holds four
// things from a working day: an email (written through the API as the server writes one, since the
// recorder's server has no mailbox), a follow-up from a meeting, an idea and an errand. The clip
// processes them one key per decision until Inbox zero. Example data only.
import { CLOCK } from '../../lib/recorder.mjs';

let work;
// When each thing came in, counted back from the recorder's clock (Monday 09:30).
const ago = (hours) => CLOCK.getTime() - hours * 3600 * 1000;

export async function seed(api) {
  ({ id: work } = await api('POST', '/api/v1/projects', { name: 'Work', color: '#2563eb' }));
  await api('POST', '/api/v1/projects', { name: 'Website', color: '#7c3aed' });
  await api('POST', '/api/v1/tasks', { title: 'Review the budget draft', project_id: work });
  await api('POST', '/api/v1/tasks', {
    title: 'Venue for the team day: two dates to choose from',
    description: 'Hi Sam,\n\nThe garden room is free on **Thursday 20 March** and **Tuesday 25 March**, for up to 30 people. Could you let me know which date suits you by Friday?\n\nJo, Riverside Rooms',
    origin: { kind: 'email', id: '<venue-0303@riverside.example>' },
    created_at: ago(64),
  });
  await api('POST', '/api/v1/tasks', { title: 'Send Priya the slides from the planning meeting', created_at: ago(66) });
  await api('POST', '/api/v1/tasks', { title: 'Idea: a FAQ page for the new prices', created_at: ago(40) });
  await api('POST', '/api/v1/tasks', { title: 'Renew the conference ticket', created_at: ago(1) });
}

/** Opens the Inbox; a start guide, if one shows, is closed for good. */
async function inbox(p, base) {
  await p.goto(`${base}/inbox`);
  await p.getByText('Renew the conference ticket').first().waitFor();
  await p.waitForTimeout(800);
  const skip = p.getByRole('button', { name: 'Skip all' });
  if (await skip.isVisible()) await skip.click();
}

export async function scenes({ page, shot, clip, base }) {
  await inbox(page, base);
  await page.mouse.move(640, 790);
  await shot('inbox', {
    alt: 'The Inbox, "4 to sort", with a green Process button and its key P in the header. The first task, Venue for the team day: two dates to choose from, reads From email · 3 d ago under its title; the other three read Added and their age: Send Priya the slides from the planning meeting (3 d ago), Idea: a FAQ page for the new prices (2 d ago), Renew the conference ticket (1 h ago).',
    clip: { x: 256, y: 0, width: 1024, height: 380 },
  });

  await page.keyboard.press('p');
  await page.getByText('Riverside Rooms').waitFor();
  await page.waitForTimeout(600);
  await shot('process', {
    alt: 'Process the Inbox, 1 of 4: the email Venue for the team day with its message underneath. Below it the decisions, each with its key: Today T, Schedule S, Move M, Delegate A, Labels L, Someday Y, Complete C, Trash Del, then Skip J, Back K and Open Enter.',
    clip: { x: 256, y: 0, width: 1024, height: 420 },
  });
  await page.keyboard.press('Escape');

  await clip('process-the-inbox', async ({ page: p, step }) => {
    await inbox(p, base);
    await step('Four things to sort. Press P to process them', async () => {
      await p.keyboard.press('p');
      await p.getByText('Riverside Rooms').waitFor();
    });
    await step('T: the reply to the venue is due today', async () => {
      await p.keyboard.press('t');
      await p.getByText('2 of 4', { exact: true }).waitFor();
    });
    await step('M: the slides go to the Work project', async () => {
      await p.keyboard.press('m');
      await p.waitForTimeout(400);
      await p.keyboard.press('Enter');
      await p.getByPlaceholder(/Find a project/).waitFor();
      await p.keyboard.type('Work', { delay: 90 });
      await p.waitForTimeout(400);
      await p.keyboard.press('Enter');
      await p.getByText('3 of 4', { exact: true }).waitFor();
    });
    await step('Y: the idea waits in Someday', async () => {
      await p.keyboard.press('y');
      await p.getByText('4 of 4', { exact: true }).waitFor();
    });
    await step('S: the ticket is for Friday', async () => {
      await p.keyboard.press('s');
      const field = p.getByRole('dialog').getByRole('textbox').first();
      await field.waitFor();
      await field.click();
      await p.keyboard.type('fri', { delay: 120 });
      await p.waitForTimeout(500);
      await p.keyboard.press('Enter');
    });
    await step('Inbox zero: every task has a place', async () => {
      await p.getByText(/Inbox zero/).waitFor();
    });
  }, { poster: 1 });
}
