// Work and projects, lesson 6: "Look back once a week". Sam's working week: tasks finished from
// Monday to Thursday in three projects, one left over, and next week's work ahead. The clip opens
// Review on Friday afternoon, looks back at the week, marks a project reviewed and finishes the
// review. Example data only.
let report, site, offsite;

/** The recorder's clock starts on Monday 3 March 2031; the clip moves it to Friday afternoon. */
export const FRIDAY = new Date('2031-03-07T15:30:00Z');

export async function seed(api, { day }) {
  ({ id: report } = await api('POST', '/api/v1/projects', { name: 'Quarterly report', color: '#7c3aed' }));
  ({ id: site } = await api('POST', '/api/v1/projects', { name: 'Client website', color: '#2563eb' }));
  ({ id: offsite } = await api('POST', '/api/v1/projects', { name: 'Team day out', color: '#16a34a' }));
  const task = (title, project_id, offset) => api('POST', '/api/v1/tasks', { title, project_id, ...(offset !== null && { due: { date: day(offset) } }) });
  const done = async (title, project_id, offset, time) => {
    const t = await task(title, project_id, offset);
    await api('PATCH', `/api/v1/tasks/${t.id}`, { completed_at: Date.parse(`${day(offset)}T${time}:00Z`) });
  };
  // This week, Monday to Thursday.
  await done('Collect the sales figures', report, 0, '11:10');
  await done('Fix the contact form on mobile', site, 0, '15:40');
  await done('Draft the summary', report, 1, '16:05');
  await done('Book the room for the team day', offsite, 2, '10:20');
  await done('Send the draft to the client', site, 3, '14:30');
  await done('Make the charts', report, 3, '17:15');
  // Left over from the week, and the weeks ahead.
  await task('Write the copy for the pricing page', site, 2);
  await task('Ask the finance team to check the numbers', report, 7);
  await task('Send the report to the board', report, 10);
  await task('Check the site on a small screen', site, 8);
  await task('Choose a place for lunch', offsite, null);
}

export async function scenes({ page, shot, clip, base }) {
  // The week in numbers: Statistics, This week, on Friday afternoon.
  await page.clock.setSystemTime(FRIDAY);
  await page.goto(`${base}/stats`);
  await page.getByText('Where does my time go?').first().waitFor();
  await page.locator('text=Team day out >> visible=true').first().waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(1000);
  await shot('this-week', {
    alt: 'Statistics for This week on Friday: Done 6, up 6 on last week; On time 100 % of 6 tasks with a due date; a streak of 4 days; nothing tracked. Below, a chart of tasks completed per day this week, and completed tasks per project: Quarterly report 3, Client website 2, Team day out 1.',
    clip: { x: 256, y: 0, width: 1024, height: 590 },
  });

  await clip('friday-review', async ({ page: p, step }) => {
    await p.clock.setSystemTime(FRIDAY);
    await p.goto(`${base}/upcoming`);
    await p.getByText('Team day out').first().waitFor();
    await p.waitForTimeout(600);
    await step('Friday afternoon: press g, then r, for Review', async () => {
      await p.keyboard.press('g');
      await p.keyboard.press('r');
      await p.getByText(/You completed 6 tasks this week/).waitFor();
    });
    await step('Look back: six done this week, one left over', async () => {
      await p.waitForTimeout(1600);
    });
    await step('Press ] to move on, step by step', async () => {
      await p.keyboard.press(']');
      await p.waitForTimeout(700);
      await p.keyboard.press(']');
      await p.getByText('Quarterly report', { exact: true }).last().waitFor();
    });
    await step('One project at a time: r marks it reviewed', async () => {
      for (const next of ['Client website', 'Team day out']) {
        await p.waitForTimeout(700);
        await p.keyboard.press('r');
        await p.getByRole('heading', { name: next }).or(p.getByText(next, { exact: true }).last()).first().waitFor();
      }
      await p.waitForTimeout(700);
      await p.keyboard.press('r');
      await p.getByText('Every project walked').waitFor();
    });
    await step('Look ahead: what is due in the next days', async () => {
      await p.keyboard.press(']');
      await p.getByText('Send the report to the board').waitFor();
      await p.waitForTimeout(600);
    });
    await step('Finish review records the time', async () => {
      // 1.15: Finish review is the last step's action.
      const finish = p.getByRole('button', { name: 'Finish review' }).first();
      for (let i = 0; i < 6 && !(await finish.isVisible()); i++) { await p.keyboard.press(']'); await p.waitForTimeout(500); }
      await finish.click();
      await p.getByText('Review done. See you next week.').waitFor();
      await p.mouse.move(900, 400);
    });
  }, { poster: 2 });
}
