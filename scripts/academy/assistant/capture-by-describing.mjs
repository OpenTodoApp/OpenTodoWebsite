// Work with an assistant, lesson 2: "Say what's on your mind". The owner's assistant is a small
// model on a compatible endpoint on the recording machine (Ollama, reached from the OpenTodo
// container through the Docker bridge, so the scene allows private endpoints, as the docs say for a
// local model), and Sam has accepted the disclosure. The clip opens the assistant on Today, picks
// the skill Turn this into tasks, types what is on Sam's mind and gets the proposed tasks; the wait
// for the model is cut. Applying them puts them in the Inbox, which the shot shows. Example data only.
import { execFileSync } from 'node:child_process';

// qwen2.5:3b with a 16k context window (an Ollama tag made from it with num_ctx 16384): with
// Ollama's default window the assistant's tool definitions push the request out of the prompt.
// ACADEMY_MODEL and ACADEMY_MODEL_URL record with another model or endpoint, e.g. a larger model in
// Ollama on a Mac where the server runs natively: ACADEMY_MODEL_URL=http://127.0.0.1:11434/v1.
const MODEL = process.env.ACADEMY_MODEL || 'qwen2.5:3b-16k';
// A small model needs plain words; with this phrasing it proposes one task per action.
const MESSAGE = 'Turn this into tasks: call the vet about Biscuit, renew the car insurance, and buy a birthday card for Alex.';

/** The address the OpenTodo container reaches this machine at: the Docker bridge gateway. */
function bridgeHost() {
  try {
    return execFileSync('docker', ['network', 'inspect', 'bridge', '-f', '{{(index .IPAM.Config 0).Gateway}}']).toString().trim() || '172.17.0.1';
  } catch {
    return '172.17.0.1';
  }
}

export async function seed(api, { day }) {
  // The owner turns the assistant on (assistant-setup, assistant-owner-options), then Sam accepts
  // the disclosure (assistant-privacy).
  await api('PUT', '/api/v1/settings/assistant', {
    enabled: true, default_provider: 'compatible', allow_private_endpoint: true,
    providers: { compatible: { enabled: true, model: MODEL, base_url: process.env.ACADEMY_MODEL_URL || `http://${bridgeHost()}:11434/v1` } },
  });
  const me = await api('GET', '/api/v1/me/assistant');
  await api('PUT', '/api/v1/me/assistant', { provider: me.provider, consent: true });

  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' });
  await api('POST', '/api/v1/tasks', { title: 'Book the car service', project_id: home, due: { date: day(0) } });
  await api('POST', '/api/v1/tasks', { title: 'Water the tomatoes', project_id: home, due: { date: day(1) } });
}

/** Sends the message and waits until the answer has finished with a proposal. */
async function send(p) {
  await p.keyboard.press('Enter');
  await p.getByText(/this month \d+% of your limit/).waitFor({ timeout: 200000 });
  const apply = p.getByRole('button', { name: /^Apply \d+ changes?$/ });
  // The proposal card follows the answer's text ("Preparing changes…").
  await apply.waitFor({ timeout: 90000 }).catch(() => {});
  if (!(await apply.isVisible())) throw new Error(`the model answered without a proposal:\n${(await p.locator('body').innerText()).slice(-800)}`);
  // Since 1.20 a proposal with dates opens on its calendar; the list reads better in the clip.
  const proposal = p.getByText('Proposed changes').last().locator('xpath=ancestor::*[.//button[starts-with(normalize-space(.), "Apply")]][1]');
  const list = proposal.getByRole('tab', { name: 'List' }).or(proposal.getByRole('radio', { name: 'List' })).or(proposal.getByRole('button', { name: 'List', exact: true }));
  if (await list.first().isVisible().catch(() => false)) { await list.first().click(); await p.waitForTimeout(300); }
  // Only a proposal with the three tasks and nothing else shows what the skill is for; a small model
  // sometimes drops one or invents a project, and then the recording is tried again.
  const card = await p.getByText('Proposed changes').last().locator('xpath=ancestor::*[.//button[starts-with(normalize-space(.), "Apply")]][1]').innerText();
  const items = card.match(/New task in [^:]+: .+/g) ?? [];
  // The recorder's clock is fixed in March but the model reads the server's real date, so a dated
  // proposal would show the tasks as late: only an undated one is kept.
  if (/\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/.test(card)) throw new Error(`the proposal dates the tasks:\n${card}`);
  if (items.length !== 3 || /New project/.test(card) || !/vet/i.test(card) || !/insurance/i.test(card) || !/birthday card/i.test(card)) throw new Error(`the proposal is not the three tasks:\n${card}`);
}

/**
 * Sends the same turn once through the API before the clip, so the model server has read the
 * assistant's long prompt when the clip asks: on a CPU the first reading can take longer than the
 * server waits. Nothing is applied; the answer is discarded.
 */
async function warmUp(page, base) {
  for (let i = 0; i < 4; i++) {
    const res = await page.request.post(`${base}/api/v1/assistant/turn`, {
      headers: { Origin: new URL(base).origin },
      data: { messages: [{ role: 'user', text: MESSAGE }], timezone: 'Europe/London', view: 'today', selected: [], skill: 'capture' },
      timeout: 300000,
    });
    if (res.ok() && !/provider_error|could not be reached/.test(await res.text())) return;
  }
}

export async function scenes({ page, shot, clip, base }) {
  await page.goto(`${base}/today`);
  await warmUp(page, base);

  await clip('paragraph-to-tasks', async ({ page: p, step, cut }) => {
    await p.goto(`${base}/today`);
    await p.getByText('Book the car service').first().waitFor();
    await p.waitForTimeout(800);
    await step('On Today, select Ask', async () => {
      await p.getByRole('button', { name: 'Ask', exact: true }).click();
      await p.getByPlaceholder('Ask about your tasks…').waitFor();
    });
    await step('Skills → Turn this into tasks', async () => {
      await p.getByRole('button', { name: /Skills/ }).click();
      await p.getByText('Turn this into tasks').first().click();
    });
    await step('Write it the way it comes to you', async () => {
      await p.locator('textarea').last().pressSequentially(MESSAGE, { delay: 18 });
    });
    await step('It proposes the tasks (waiting cut)', async () => {
      await cut(() => send(p));
      await p.getByText('Proposed changes').last().scrollIntoViewIfNeeded();
      await p.waitForTimeout(1500);
    });
    await step('Nothing exists until you apply', async () => {
      await p.getByText('Nothing changes until you apply').last().hover();
    });
    await step('Apply, and the tasks are added', async () => {
      await p.getByRole('button', { name: /^Apply \d+ changes?$/ }).click();
      await p.getByRole('button', { name: 'Undo' }).first().waitFor();
    });
  });

  // Where the applied tasks went (the model chooses the project: the Inbox unless the words name one).
  const seeded = ['Book the car service', 'Water the tomatoes'];
  const { tasks } = await (await page.request.get(`${base}/api/v1/tasks`)).json();
  const added = tasks.filter((t) => !seeded.includes(t.title));
  if (!added.length) throw new Error('no task was added');
  const { projects } = await (await page.request.get(`${base}/api/v1/projects`)).json();
  const project = projects.find((pr) => pr.id === added[0].project_id);
  const inbox = !project || project.is_inbox || project.inbox || project.name === 'Inbox';
  let where = inbox ? 'The Inbox' : `The project ${project.name}`;
  await page.goto(inbox ? `${base}/inbox` : `${base}/project/${project.id}`);
  // A task the model dated today shows on Today rather than in the Inbox list.
  if (!(await page.getByText(added[0].title).first().waitFor({ timeout: 15000 }).then(() => true, () => false))) {
    await page.goto(`${base}/today`);
    await page.getByText(added[0].title).first().waitFor();
    where = 'Today';
  }
  for (const name of [/Close the guide/i, /^Close$/, /Dismiss/, /Hide guide/i]) {
    const b = page.getByRole('button', { name }).first();
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); break; }
  }
  await page.mouse.move(640, 760);
  await page.waitForTimeout(800);
  const list = added.map((t) => t.title).join(', ');
  await shot('applied-tasks', { alt: `${where} with the tasks the assistant proposed and Sam applied: ${list}, each marked Added by an AI assistant.`, clip: { x: 256, y: 0, width: 1024, height: 420 } });
  console.log(`  added to ${inbox ? 'Inbox' : project.name}: ${JSON.stringify(added.map((t) => ({ title: t.title, priority: t.priority, due: t.due })))}`);
}
