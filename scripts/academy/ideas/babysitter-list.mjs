// Idea "A read-only list for the babysitter": a project for Friday evening, published with a
// view-only public link. The shot is the public page, as the babysitter sees it without an
// account. Example data only.
let link;

export async function seed(api, { day }) {
  const { id: project } = await api('POST', '/api/v1/projects', { name: 'Friday with Mia and Leo', color: '#7c3aed' });
  const section = async (name) => (await api('POST', '/api/v1/sections', { project_id: project, name })).id;
  const evening = await section('The evening');
  const know = await section('Good to know');
  const task = (title, section_id, extra = {}) => api('POST', '/api/v1/tasks', { title, project_id: project, section_id, ...extra });
  await task('Tea for Mia and Leo: pasta in the fridge', evening, { due: { date: day(4), time: '17:30' } });
  await task('Bath, then pyjamas', evening, { due: { date: day(4), time: '18:30' } });
  await task('One story each, lights out', evening, { due: { date: day(4), time: '19:30' } });
  await task('Mia is allergic to nuts', know, { priority: 1 });
  await task('Leo’s inhaler is in the kitchen drawer', know, { priority: 2 });
  await task('Wi-Fi password is on the fridge', know);
  await task('We are back by 23:00', know);
  ({ link } = await api('POST', `/api/v1/projects/${project}/public-links`, { rights: 'view', name: 'Babysitter', layout: 'list' }));
}

export async function scenes({ page, shot, base }) {
  // The answer's link is the full address on this server, /public/babysitter-otl_….
  await page.goto(`${base}${new URL(link).pathname}`);
  await page.getByText('Mia is allergic to nuts').waitFor();
  await page.waitForTimeout(800);
  await shot('babysitter', { alt: 'The public page of Friday with Mia and Leo, opened without an account. A banner says the list is public and read-only. Under The evening: tea at 17:30, bath at 18:30, stories and lights out at 19:30 on 7 March. Under Good to know: Mia is allergic to nuts (P1), Leo’s inhaler is in the kitchen drawer (P2), the Wi-Fi password is on the fridge, and we are back by 23:00. The footer says notes, labels and names are not shown.', clip: { x: 304, y: 0, width: 672, height: 580 } });
}
