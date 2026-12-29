// Work with an assistant, lesson 4: "Ask your list". Sam's tasks from the past week and the
// coming days, some of them things Sam said Alex could count on, a few already done. The owner's
// assistant is a small model on a compatible endpoint on the recording machine (Ollama, reached
// from the OpenTodo container through the Docker bridge, so the scene allows private endpoints, as
// the docs say for a local model). The clip opens the assistant on Today, asks about Alex and shows
// the answer; the wait for the model is cut. Example data only.
import { execFileSync } from 'node:child_process';

// qwen2.5:3b with a 16k context window (an Ollama tag made from it with num_ctx 16384): with
// Ollama's default window the assistant's tool definitions push the question out of the prompt.
const MODEL = 'qwen2.5:3b-16k';
// A small model needs a plain request; on 1.33 "Find my tasks about Alex" made qwen2.5:3b invent a workspace, this one searches.
const QUESTION = 'Search my tasks for Alex';

/** The address the OpenTodo container reaches this machine at: the Docker bridge gateway. */
function bridgeHost() {
  try {
    return execFileSync('docker', ['network', 'inspect', 'bridge', '-f', '{{(index .IPAM.Config 0).Gateway}}']).toString().trim() || '172.17.0.1';
  } catch {
    return '172.17.0.1';
  }
}

export async function seed(api, { day }) {
  // The owner turns the assistant on: a compatible endpoint with a local model (assistant-setup,
  // assistant-owner-options), then Sam accepts the disclosure (assistant-privacy).
  await api('PUT', '/api/v1/settings/assistant', {
    enabled: true, default_provider: 'compatible', allow_private_endpoint: true,
    allow_member_keys: false, cap_member_keys: false, monthly_token_cap_per_user: 500000,
    device: { enabled: false, origins: [], providers: [] }, keys: {},
    providers: { compatible: { enabled: true, model: MODEL, base_url: `http://${bridgeHost()}:11434/v1` } },
  });
  const me = await api('GET', '/api/v1/me/assistant');
  await api('PUT', '/api/v1/me/assistant', { provider: me.provider, consent: true });

  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' });
  const { id: friends } = await api('POST', '/api/v1/projects', { name: 'Friends', color: '#8b5cf6' });
  const add = async (title, project_id, due, more = {}) => (await api('POST', '/api/v1/tasks', { title, project_id, ...(due && { due: { date: due } }), ...more })).id;
  const done = async (id, offset, time) => api('PATCH', `/api/v1/tasks/${id}`, { completed_at: Date.parse(`${day(offset)}T${time}:00Z`) });

  await done(await add('Send Alex the photos from the walk', friends, day(-5), { description: 'Promised Alex on Tuesday.' }), -5, '19:10');
  await done(await add('Lend Alex the ladder', friends, day(-2), { description: 'Promised Alex for the weekend.' }), -2, '10:20');
  await add("Return Alex's cake tin", friends, day(1), { description: 'Promised Alex on Thursday.' });
  await add('Help Alex move the sofa', friends, day(5), { description: 'Promised Alex: Saturday at 10:00.' });
  await add("Book a table for Alex's birthday", friends, day(4));
  await add('Pay the gas bill', home, day(0));
  await add('Renew the car insurance', home, day(3));
  await add('Buy light bulbs', home, null);
}

/** Sends the question in the open assistant and waits until the answer has finished. */
async function ask(p) {
  await p.keyboard.press('Enter');
  await p.getByText(/this month \d+% of your limit/).waitFor({ timeout: 300000 });
  const answer = await p.locator('body').innerText();
  const titles = ["Return Alex's cake tin", "Book a table for Alex's birthday", 'Help Alex move the sofa'];
  if (!answer.includes('Looked at 3 tasks') || !titles.every((t) => answer.includes(t))) throw new Error(`the model answered without the tasks:\n${answer.slice(-800)}`);
}

export async function scenes({ page, shot, clip, base }) {
  await clip('ask-alex', async ({ page: p, step, cut }) => {
    await p.goto(`${base}/today`);
    await p.getByText('Pay the gas bill').first().waitFor();
    await p.waitForTimeout(800);
    await step('On Today, select Ask to open the assistant', async () => {
      await p.getByRole('button', { name: 'Ask', exact: true }).click();
      await p.getByPlaceholder('Ask about your tasks…').waitFor();
    });
    await step(`Ask in plain words: "${QUESTION}"`, async () => {
      await p.getByPlaceholder('Ask about your tasks…').pressSequentially(QUESTION, { delay: 45 });
    });
    await step('It searches your tasks and answers (waiting cut)', async () => {
      await cut(() => ask(p));
      await p.waitForTimeout(2500);
    });
    await step('Looked at 3 tasks shows exactly what it read', async () => {
      await p.getByText(/Looked at \d+ tasks?/).last().click();
      await p.waitForTimeout(400);
    });
  });

  await page.goto(`${base}/today`);
  await page.getByText('Pay the gas bill').first().waitFor();
  await page.getByRole('button', { name: 'Ask', exact: true }).click();
  // A small model sometimes goes astray; the picture may ask again in a new chat.
  for (let tries = 1; ; tries++) {
    await page.getByPlaceholder('Ask about your tasks…').fill(QUESTION);
    try { await ask(page); break; } catch (err) {
      if (tries === 3) throw err;
      await page.getByRole('button', { name: 'New chat' }).click();
    }
  }
  await page.getByText(/Looked at \d+ tasks?/).last().click();
  await page.waitForTimeout(800);
  await shot('answer', { alt: 'Today with the assistant open on the right. Under the question "Search my tasks for Alex", the answer: Looked at 3 tasks, opened to list Return Alex\'s cake tin, Book a table for Alex\'s birthday and Help Alex move the sofa; then the answer lists the same three tasks with their due dates; at the bottom the tokens used and the share of the monthly limit, and under the message box Model server with the model\'s name.' });
}
