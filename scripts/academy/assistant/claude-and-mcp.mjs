// Work with an assistant, lesson 5: "Your own AI tool, with your list". No model runs here: the
// lesson is about connecting an outside assistant over MCP. The clip turns on the endpoint in
// Settings → Integrations → AI assistants (MCP), creates a read-only token and shows the entry to
// paste into the assistant. Then the scene lets assistants make changes (the owner's switch and
// Sam's own), creates an agent token named "Test script" and calls the MCP endpoint itself with
// plain JSON-RPC (tools/list and schedule_tasks), as the docs' "Try it by hand" does: no AI is
// involved. The shots: the page with both switches on and the two token choices, and the
// rescheduled task's history naming the token. Example data only.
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

const MCP_PAGE = 'AI assistants (MCP)';

export async function scenes({ page, shot, clip, base, api, day }) {
  // A fresh server greets its owner once in Settings; close it before the clip.
  await page.goto(`${base}/settings/integrations`);
  await page.getByRole('link', { name: MCP_PAGE }).first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  await clip('connect-token', async ({ page: p, step }) => {
    await p.goto(`${base}/settings/integrations`);
    await p.getByRole('link', { name: MCP_PAGE }).first().waitFor();
    await p.waitForTimeout(800);
    const again = p.getByRole('button', { name: 'Start using OpenTodo' });
    if (await again.isVisible()) await again.click();
    await step('In Settings → Integrations, open AI assistants (MCP)', async () => {
      await p.getByRole('link', { name: MCP_PAGE }).first().click();
      await p.getByRole('switch', { name: /Allow AI assistants/ }).first().waitFor();
    });
    await step('The server owner turns on Allow AI assistants', async () => {
      await p.getByRole('switch', { name: /Allow AI assistants/ }).first().click();
      await p.getByRole('button', { name: 'Create token' }).waitFor();
    });
    await step('Keep Read only and select Create token', async () => {
      await p.getByRole('button', { name: 'Create token' }).click();
      await p.getByText(/Copy this read-only token now/).waitFor();
    });
    await step('Copy the token now: it is shown only once', async () => {
      await p.getByText(/Copy this read-only token now/).hover();
    });
    await step('Step 3 has the entry to paste into your assistant, token included', async () => {
      await p.getByRole('button', { name: 'Copy configuration' }).scrollIntoViewIfNeeded();
      await p.getByRole('button', { name: 'Copy configuration' }).hover();
      await p.waitForTimeout(600);
    });
  }, { poster: 2 });

  // An assistant that may make changes: the owner's switch, Sam's own switch, and an agent token.
  await api('PUT', '/api/v1/settings/mcp', { enabled: true, writes_enabled: true });
  await api('PUT', '/api/v1/me/agent-access', { allow_writes: true });

  await page.goto(`${base}/settings/integrations/mcp`);
  await page.getByRole('switch', { name: /Allow AI assistants/ }).first().waitFor();
  await page.getByText('Can make changes').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(800);
  await shot('changes-allowed', {
    alt: 'Settings, AI assistants (MCP): Allow AI assistants and Assistants may make changes are on for this server, Changes to my tasks is on for this account; under 1 Endpoint the server\'s /mcp address with Copy URL; under 2 Token the two choices Read only and Can make changes, and Create token.',
    clip: { x: 497, y: 60, width: 783, height: 620 },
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
  await page.getByRole('tab', { name: /History/ }).click();
  await page.getByText('Rescheduled').first().click();
  await page.getByText(/AI assistant \(Test script\)/).first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(800);
  await shot('history', {
    alt: 'The task Water the tomatoes, now due Friday, with its History tab open: the newest version, Rescheduled, made by You through AI assistant (Test script), opened to show Due date 3 Mar struck through, then 7 Mar, with Restore this value and Restore this version; below it the version Created, through the API.',
  });
}
