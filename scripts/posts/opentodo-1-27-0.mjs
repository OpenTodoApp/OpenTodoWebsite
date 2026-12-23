// The pictures of "OpenTodo 1.27": labels with icons, and the issue import that reads more
// services. Example data only.
//
//   ./opentodo (1.27.0) on a fresh data folder, or docker run --rm -p 8080:8080 ghcr.io/opentodoapp/opentodo:1.27.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-27-0

export async function seed(api) {
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  const { id: work } = await api('POST', '/api/v1/projects', { name: 'Studio', color: '#c2410c' });
  const label = async (name, color, icon) => (await api('POST', '/api/v1/labels', { name, color, icon })).id;
  const errand = await label('errand', '#16a34a', 'shopping-cart');
  const call = await label('call', '#2563eb', 'phone');
  const waiting = await label('waiting', '#d97706', 'hourglass');
  const car = await label('car', '#64748b', 'car');
  for (const [title, project, labels] of [
    ['Buy stamps', home, [errand]],
    ['Call the plumber about the boiler', home, [call]],
    ['Quote from Rossi & Co.', work, [waiting]],
    ['Ask the printer for new proofs', work, [call, waiting]],
    ['Book the MOT', home, [car]],
    ['Pick up the dry cleaning', home, [errand, car]],
  ]) await api('POST', '/api/v1/tasks', { title, project_id: project, labels });
  // The owner turns issue import on for the server.
  await api('PUT', '/api/v1/settings/issues', { enabled: true });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/anytime`);
  await page.getByText('Call the plumber about the boiler').first().waitFor();
  const labels = page.getByRole('button', { name: /^Labels/ }).first();
  if (await labels.getAttribute('aria-expanded') === 'false') await labels.click();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1000);
  await shot('label-icons', {
    alt: 'Anytime with six tasks; their label chips start with an icon: a cart for errand, a phone for call, an hourglass for waiting and a car for car. The same icons stand beside the labels in the sidebar.',
  });

  await page.goto(`${base}/settings/integrations/issues`);
  await page.getByRole('button', { name: 'Connect issues' }).click();
  await page.getByTestId('issue-editor').waitFor();
  const service = page.getByTestId('issue-editor').getByLabel('Service');
  const jira = (await service.locator('option').allTextContents()).find((o) => o.startsWith('Jira'));
  await service.selectOption({ label: jira });
  await page.getByTestId('issue-editor').getByLabel('Host').fill('https://acme.atlassian.net');
  await page.waitForTimeout(800);
  await shot('issue-import', {
    alt: 'Settings, Integrations, Issues with the Connect issues panel open and Jira chosen as the service: the site address, the token, the project the tasks go to and which issues to import.',
  });
}
