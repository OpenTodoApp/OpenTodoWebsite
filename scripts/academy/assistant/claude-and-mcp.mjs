// Work with an assistant, lesson 5: "Your own AI tool, with your list". No model runs here: the
// lesson is about connecting an outside assistant over MCP. The clip opens Settings → AI → AI apps,
// turns on AI apps may connect, and connects an app with a read-only token, ending at the entry to
// paste into the assistant. Then the scene lets AI change tasks (the owner's switch and Sam's own),
// creates an agent token named "Test script" and calls the MCP endpoint itself with plain JSON-RPC
// (tools/list and schedule_tasks), as the docs' "Try it by hand" does: no AI is involved. The shots:
// the AI apps page with What AI may do at Read and change your tasks, and the rescheduled task's
// Version history naming the token. Example data only.
let tomatoes;

export async function seed(api, { day }) {
  const { id: garden } = await api('POST', '/api/v1/projects', { name: 'Garden', color: '#16a34a' });
  ({ id: tomatoes } = await api('POST', '/api/v1/tasks', { title: 'Water the tomatoes', project_id: garden, due: { date: day(0) } }));
  await api('POST', '/api/v1/tasks', { title: 'Order seed potatoes', project_id: garden, due: { date: day(2) } });
  await api('POST', '/api/v1/tasks', { title: 'Fix the shed door', project_id: garden });
}

/** One JSON-RPC call to the server's MCP endpoint with a bearer token. */
async function mcp(base, secret, method, params = {}) {
  const res = await fetch(`${base}/mcp`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  if (!res.ok) throw new Error(`MCP ${method} -> ${res.status} ${await res.text()}`);
  const msg = await res.json();
  if (msg.error || msg.result?.isError) throw new Error(`MCP ${method}: ${JSON.stringify(msg.error ?? msg.result)}`);
  return msg.result;
}

export async function scenes({ page, shot, clip, base, api, day }) {
  // A fresh server greets its owner once in Settings; close it before the clip.
  await page.goto(`${base}/settings/ai`);
  await page.getByRole('link', { name: /^AI apps/ }).first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  await clip('connect-token', async ({ page: p, step }) => {
    await p.goto(`${base}/settings/ai`);
    await p.getByRole('link', { name: /^AI apps/ }).first().waitFor();
    await p.waitForTimeout(800);
    const again = p.getByRole('button', { name: 'Start using OpenTodo' });
    if (await again.isVisible()) await again.click();
    await step('In Settings → AI, open AI apps', async () => {
      await p.getByRole('link', { name: /^AI apps/ }).first().click();
      await p.getByRole('switch', { name: /AI apps may connect/ }).first().waitFor();
    });
    await step('The server owner turns on AI apps may connect', async () => {
      const sw = p.getByRole('switch', { name: /AI apps may connect/ }).first();
      await sw.scrollIntoViewIfNeeded();
      await sw.click();
      await p.getByRole('button', { name: 'Connect an app…' }).waitFor();
    });
    await step('Select Connect an app', async () => {
      await p.getByRole('button', { name: 'Connect an app…' }).scrollIntoViewIfNeeded();
      await p.getByRole('button', { name: 'Connect an app…' }).click();
      await p.getByRole('dialog', { name: 'Connect an AI app' }).waitFor();
    });
    const d = p.getByRole('dialog', { name: 'Connect an AI app' });
    await step('Keep Read only and select Create token', async () => {
      await d.getByRole('button', { name: 'Create token' }).click();
      await d.getByText(/Copy this read-only token now/).waitFor();
    });
    await step('Copy the token now: it is shown only once', async () => {
      await d.getByText(/Copy this read-only token now/).hover();
    });
    await step('Then paste the entry into your app, token included', async () => {
      await d.getByRole('button', { name: 'Copy configuration' }).scrollIntoViewIfNeeded();
      await d.getByRole('button', { name: 'Copy configuration' }).hover();
      await p.waitForTimeout(600);
    });
  }, { poster: 3 });

  // An assistant that may make changes: the owner's switch, Sam's own switch, and an agent token.
  await api('PUT', '/api/v1/settings/mcp', { enabled: true, writes_enabled: true });
  await api('PUT', '/api/v1/me/agent-access', { allow_writes: true });

  await page.goto(`${base}/settings/ai/apps`);
  await page.getByText('Read and change your tasks').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(800);
  await shot('changes-allowed', {
    alt: 'Settings, AI, AI apps: What AI may do reads Read and change your tasks, with the switch Let AI apps and agents change my tasks on, and Connect an app below it. Under For everyone on this server, the owner\'s switches AI apps may connect and AI may change tasks are both on.',
  });

// No AI here: a few lines of JSON-RPC with an agent token, as the docs' "Try it by hand" does.
  const read = await api('POST', '/api/v1/tokens', { name: 'Read check', scope: 'read' });
  const readTools = (await mcp(base, read.secret, 'tools/list')).tools.length;
  const agent = await api('POST', '/api/v1/tokens', { name: 'Test script', scope: 'agent' });
  const agentTools = (await mcp(base, agent.secret, 'tools/list')).tools.length;
  console.log(`  tools/list: ${readTools} tools with a read-only token, ${agentTools} with an agent token`);
  const moved = await mcp(base, agent.secret, 'tools/call', { name: 'schedule_tasks', arguments: { ids: [tomatoes], due: { date: day(4) } } });
  console.log(`  schedule_tasks: ${JSON.stringify(moved.structuredContent?.results)}`);

  await page.goto(`${base}/task/${tomatoes}`);
  await page.getByRole('button', { name: 'Task actions' }).first().click();
  await page.getByRole('menuitem', { name: /^Version history/ }).click();
  const versions = page.getByRole('dialog', { name: 'Version history' });
  await versions.getByText('Rescheduled').first().click();
  await versions.getByText(/AI assistant \(Test script\)/).first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(800);
  await shot('history', {
    alt: 'The task Water the tomatoes, now due Friday, with Version history open from its ⋯ menu: the newest version, Rescheduled, made by You through AI assistant (Test script), opened to show Due date 3 Mar struck through, then 7 Mar, with Restore this value and Restore this version; below it the version Created, through the API.',
  });
}
