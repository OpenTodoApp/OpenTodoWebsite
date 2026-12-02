// Keep work under control, lesson 4: "Give the work a place in the day". Sam's Work project with
// the quarterly report due today, estimated at 2 hours and without a time. The clip drags it from
// the Unscheduled lane of the Day calendar onto 14:00, makes it half an hour longer by its bottom
// edge and opens it. The shot: the day with its blocks and the planned total. Focus is not shown:
// under the recorder's fixed clock a new session shows as done at once. Example data only.
let work;

export async function seed(api, { day }) {
  ({ id: work } = await api('POST', '/api/v1/projects', { name: 'Work', color: '#2563eb' }));
  const task = (title, due, estimate_minutes, priority = 4) =>
    api('POST', '/api/v1/tasks', { title, project_id: work, priority, due, ...(estimate_minutes && { estimate_minutes }) });
  await task('Finish the quarterly report', { date: day(0) }, 120, 1);
  await task('Call Priya about the contract', { date: day(0), time: '10:00' }, 30, 2);
  await task('Review the slides for Thursday', { date: day(0), time: '11:00' }, 45);
  await task('Answer the office survey', { date: day(0) }, 15);
  await task('Prepare the team meeting', { date: day(1), time: '09:30' }, 30);
}

/** Drags a task from the Unscheduled lane onto the grid at the given hour. */
async function dragTo(p, name, hour) {
  const src = await p.getByRole('button', { name }).boundingBox();
  await p.mouse.move(src.x + 80, src.y + src.height / 2, { steps: 4 });
  await p.mouse.down();
  await p.mouse.move(src.x + 100, src.y + 40, { steps: 6 });
  const hourLabel = p.locator('[data-hour-label]').getByText(hour, { exact: true }).or(p.locator('[data-hour-label]', { hasText: hour })).first();
  let label = await hourLabel.boundingBox();
  await p.mouse.move(620, label.y + label.height / 2 - 4, { steps: 25 });
  await p.waitForTimeout(300);
  // The lane above the grid shrinks while the task is lifted out of it: aim again.
  label = await hourLabel.boundingBox();
  await p.mouse.move(620, label.y + label.height / 2 - 4, { steps: 4 });
  await p.waitForTimeout(400);
  await p.mouse.up();
}

export async function scenes({ page, shot, clip, base }) {
  await clip('time-block', async ({ page: p, step }) => {
    await p.goto(`${base}/calendar`);
    await p.getByRole('button', { name: 'Finish the quarterly report 2h' }).waitFor();
    await p.waitForTimeout(600);
    await step('The report has a 2h estimate, but no time yet', async () => {
      await p.getByRole('button', { name: 'Finish the quarterly report 2h' }).hover();
    });
    await step('Drag it from Unscheduled onto 14:00', async () => {
      await dragTo(p, 'Finish the quarterly report 2h', '14:00');
      await p.getByRole('button', { name: /Finish the quarterly report, 14:00 for 2h/ }).waitFor();
    });
    await step('It is a block as long as its estimate: 14:00–16:00', async () => {
      await p.mouse.move(900, 740, { steps: 8 });
      await p.waitForTimeout(300);
    });
    await step('Need longer? Drag its bottom edge to 16:30', async () => {
      const b = await p.getByRole('button', { name: /Finish the quarterly report, 14:00/ }).boundingBox();
      await p.mouse.move(700, b.y + b.height - 3, { steps: 8 });
      await p.mouse.down();
      const end = await p.locator('[data-hour-label]', { hasText: '17:00' }).first().boundingBox();
      await p.mouse.move(700, end.y + end.height / 2 - 24, { steps: 15 });
      await p.waitForTimeout(300);
      await p.mouse.up();
      await p.getByRole('button', { name: /Finish the quarterly report, 14:00 for 2h 30m/ }).waitFor();
      await p.mouse.move(900, 740, { steps: 6 });
    });
    await step('Open it: Do now reads Today 14:00–16:30', async () => {
      await p.getByRole('button', { name: /Finish the quarterly report, 14:00/ }).dblclick();
      await p.getByText('Today 14:00–16:30').waitFor();
      await p.mouse.move(1150, 130, { steps: 8 });
    });
  });

  // The day with its blocks, the report among them, and the planned total in the header.
  await page.goto(`${base}/calendar`);
  await page.getByRole('button', { name: /Finish the quarterly report, 14:00/ }).waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(600);
  await shot('day-plan', {
    alt: 'The Day calendar for Monday 3 March: Answer the office survey waits in the Unscheduled lane; Call Priya about the contract at 10:00, Review the slides for Thursday at 11:00 and Finish the quarterly report as a block from 14:00 to 16:30; the header reads 4h / 8h, the planned time against an 8-hour day.',
  });
}
