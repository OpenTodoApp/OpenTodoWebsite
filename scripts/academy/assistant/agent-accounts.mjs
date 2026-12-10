// Work with an assistant, lesson 6: "An AI on the team, with its own account". No model runs here:
// the lesson is about the account an outside agent signs in with. The clip creates an agent account
// in Settings → AI → Agent accounts: a name, the project it works in, then its first token with the
// endpoint. Then the scene assigns a task to the agent and, with the agent's own token, writes the
// comment an agent would leave, through the REST API: no AI is involved. The shots: the task with
// the agent as its assignee and its comment, and the agent's panel. Example data only.
let home;
let salt;

export async function seed(api, { day }) {
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' }));
  ({ id: salt } = await api('POST', '/api/v1/tasks', { title: 'Order dishwasher salt', project_id: home, due: { date: day(1) } }));
  await api('POST', '/api/v1/tasks', { title: 'Book the boiler service', project_id: home, due: { date: day(3) } });
  await api('POST', '/api/v1/tasks', { title: 'Water the plants', project_id: home, due: { date: day(0) } });
  // An agent may comment only while the owner's AI may change tasks and Sam's own switch are on.
  await api('PUT', '/api/v1/settings/mcp', { enabled: true, writes_enabled: true });
  await api('PUT', '/api/v1/me/agent-access', { allow_writes: true });
}

export async function scenes({ page, shot, clip, base, api }) {
  // A fresh server greets its owner once in Settings; close it before the clip.
  await page.goto(`${base}/settings/ai`);
  await page.getByRole('link', { name: /^Agent accounts/ }).first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  await clip('new-agent', async ({ page: p, step }) => {
    await p.goto(`${base}/settings/ai`);
    await p.getByRole('link', { name: /^Agent accounts/ }).first().waitFor();
    await p.waitForTimeout(800);
    const again = p.getByRole('button', { name: 'Start using OpenTodo' });
    if (await again.isVisible()) await again.click();
    await step('In Settings → AI, open Agent accounts', async () => {
      await p.getByRole('link', { name: /^Agent accounts/ }).first().click();
      await p.getByRole('button', { name: 'New agent' }).first().waitFor();
    });
    await step('Select New agent and give it a name', async () => {
      await p.getByRole('button', { name: 'New agent' }).first().click();
      await p.getByLabel('Agent name').fill('Chore manager');
    });
    const d = p.getByRole('dialog');
    await step('Choose the projects it works in', async () => {
      await d.getByRole('button', { name: 'Continue' }).click();
      await d.getByRole('switch', { name: 'Chore manager works in Home' }).click();
    });
    await step('Its token is shown once, with the endpoint', async () => {
      await d.getByRole('button', { name: 'Continue' }).click();
      await d.getByText('Give your agent the endpoint and the token:').waitFor();
    });
    await step('Copy the configuration into your agent', async () => {
      await d.getByRole('button', { name: 'Copy configuration' }).scrollIntoViewIfNeeded();
      await d.getByRole('button', { name: 'Copy configuration' }).hover();
      await p.waitForTimeout(600);
    });
  }, { poster: 3 });

  // The agent at work, without an AI: a task assigned to it, and a comment written with its token.
  const { agents } = await api('GET', '/api/v1/agents');
  const agent = agents.find((a) => a.name === 'Chore manager');
  const { secret } = await api('POST', `/api/v1/agents/${agent.id}/tokens`, { name: 'Scheduler' });
  await api('PATCH', `/api/v1/tasks/${salt}`, { assignee_id: agent.id });
  const res = await fetch(`${base}/api/v1/tasks/${salt}/comments`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ body: 'Ordered two packs from the usual shop. They arrive on Thursday.' }),
  });
  if (!res.ok) throw new Error(`agent comment -> ${res.status} ${await res.text()}`);

  await page.goto(`${base}/task/${salt}`);
  await page.getByText('Ordered two packs from the usual shop').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(800);
  await shot('assigned', {
    alt: 'The task Order dishwasher salt in the Home project, assigned to Chore manager. Its Activity shows a comment by Chore manager: Ordered two packs from the usual shop. They arrive on Thursday.',
  });

  await page.goto(`${base}/settings/ai/agents`);
  await page.getByRole('button', { name: 'Manage' }).first().click();
  await page.getByText('Works in Home').first().waitFor().catch(() => {});
  await page.getByRole('heading', { name: 'Projects' }).first().waitFor().catch(() => {});
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1000);
  await shot('agent-panel', {
    alt: 'Settings, AI, Agent accounts, with the panel of Chore manager open: Projects, with Home switched on; API tokens, with the tokens Scheduler and Agent token, each with Revoke; What AI may do, Read and change your tasks, with Let AI apps and agents change my tasks on; Hand tasks to another service, folded and not connected; then Disable and Delete.',
  });
}
