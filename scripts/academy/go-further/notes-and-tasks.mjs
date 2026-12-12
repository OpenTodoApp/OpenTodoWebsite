// Go further, lesson 5: "Notes next to the work". Sam's Spring launch project carries the notes of
// this morning's launch meeting as its project note, above one task. The clip opens the note,
// writes the follow-ups as a checklist, and turns the lines into tasks with Ctrl+Shift+Enter: they
// appear in the project, dated as quick add reads them, and each line becomes a link. The shot: one
// of those tasks, whose Linked references lead back to the project. Example data only.
let launch;

const NOTE = [
  '**Launch meeting, Monday 3 March.** With Priya and Jo.',
  '',
  '## Decisions',
  '- The new prices go live on 1 April.',
  '- The FAQ page goes up a week before.',
  '',
  '## Follow-ups',
  '',
].join('\n');

export async function seed(api, { day }) {
  ({ id: launch } = await api('POST', '/api/v1/projects', { name: 'Spring launch', color: '#2563eb', description: NOTE }));
  await api('POST', '/api/v1/tasks', { title: 'Update the pricing page', project_id: launch, due: { date: day(2) } });
}

const LINES = ['Send Priya the slides friday', 'Draft the FAQ page tomorrow p2', 'Ask Jo for the venue quote'];

export async function scenes({ page, shot, clip, base, api }) {
  await clip('meeting-to-tasks', async ({ page: p, step }) => {
    await p.goto(`${base}/project/${launch}`);
    await p.getByText('Update the pricing page').waitFor();
    await p.getByText('The new prices go live on 1 April.').waitFor();
    await p.waitForTimeout(600);
    const editor = p.locator('.ProseMirror');
    await step('Shift+P opens the meeting notes at the top of the project', async () => {
      await p.keyboard.press('Shift+P');
      await editor.waitFor();
    });
    await step('Under Follow-ups, write each action as a checklist line', async () => {
      await editor.locator('h2', { hasText: 'Follow-ups' }).click();
      await p.keyboard.press('End');
      await p.keyboard.press('Enter');
      await p.keyboard.type(`- [ ] ${LINES[0]}`, { delay: 18 });
      for (const line of LINES.slice(1)) {
        await p.keyboard.press('Enter');
        await p.keyboard.type(line, { delay: 18 });
      }
    });
    await step('Select the lines and press Ctrl+Shift+Enter', async () => {
      await p.keyboard.down('Shift');
      await p.keyboard.press('ArrowUp');
      await p.keyboard.press('ArrowUp');
      await p.keyboard.press('Home');
      await p.keyboard.up('Shift');
      await p.waitForTimeout(500);
      await p.keyboard.press('Control+Shift+Enter');
      await editor.locator('a.note-ref', { hasText: 'Ask Jo for the venue quote' }).waitFor();
    });
    await step('Each line is now a task, dated, and a link to it', async () => {
      await p.getByRole('button', { name: 'Complete Send Priya the slides' }).last().waitFor();
    });
    await step('Done: the notes on top, the tasks right under them', async () => {
      await p.getByRole('button', { name: 'Done', exact: true }).click();
      await editor.waitFor({ state: 'hidden' });
      await p.mouse.move(760, 700);
    });
  });

  // The task the first line became: its Linked references lead back to the project's note.
  const { tasks } = await api('GET', '/api/v1/tasks');
  const slides = tasks.find((t) => t.title === 'Send Priya the slides');
  await page.goto(`${base}/task/${slides.id}`);
  await page.getByText('Linked references').waitFor();
  await page.mouse.move(1200, 790);
  await page.waitForTimeout(800);
  await shot('linked-back', {
    alt: 'The task Send Priya the slides, in Spring launch, due Friday. Under its empty notes, Linked references 1 lists the Spring launch project, whose note links to the task.',
    clip: { x: 256, y: 0, width: 1024, height: 330 },
  });
}
