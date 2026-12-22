// Idea "What you want to read, among your tasks": the tasks OpenTodo Read makes of articles put off
// for later. The recorder runs OpenTodo alone, so the tasks are written through the same API with
// exactly what Read 0.4.0 sends (checked against the real app on 2026-12-22): the article's title,
// its source and a link as the note, an origin, and the day it was put off to. Example data only;
// the articles are the made-up ones of Read's website.
const READ = 'https://read.example.com';
let reading;

export async function seed(api, { day }) {
  ({ id: reading } = await api('POST', '/api/v1/projects', { name: 'Reading', color: '#7c3aed' }));
  const article = (id, title, source, offset) => {
    const url = `${READ}/?item=${id}`;
    return api('POST', '/api/v1/tasks', {
      title,
      description: `${source}\n\n[${title}](${url})`,
      project_id: reading,
      origin: { kind: 'url', provider: 'opentodo-read', url, title },
      ...(offset !== undefined && { due: { date: day(offset) } }),
    });
  };
  await article(12, 'Council publishes the plan for Harbour Street', 'The Harbour Post', 0);
  await article(17, 'What we learned from a year without alerts at night', 'On Call Notes', 1);
  await article(10, 'A loaf that waits for you', 'Slow Kitchen', 5);
  await article(8, 'Three winters with a heat pump in a house from 1931', 'The Warm House', 5);
  await article(14, 'The database that fits in one file', 'Plain Systems');
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${reading}`);
  await page.getByText('The database that fits in one file').first().waitFor();
  await page.waitForTimeout(600);
  await shot('reading', {
    alt: 'The Reading project in OpenTodo with five articles as tasks: one due today, one tomorrow, A loaf that waits for you and Three winters with a heat pump due on Saturday, and one without a date.',
    clip: { x: 268, y: 0, width: 1012, height: 460 },
  });
}
