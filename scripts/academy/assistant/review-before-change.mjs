// Work with an assistant, lesson 3: "Changes you approve". The owner's assistant is a small model on
// a compatible endpoint on the recording machine (Ollama, reached from the OpenTodo container
// through the Docker bridge, so the scene allows private endpoints, as the docs say for a local
// model), and Sam has accepted the disclosure. The clip asks for three tasks for Alex's birthday,
// then shapes the proposal: one item unchecked, one edited with the pencil, Apply, and one Undo
// that takes it all back. The wait for the model is cut. The shot: the switch Small changes without
// review in Sam's assistant settings, off by default. Example data only.
import { execFileSync } from 'node:child_process';

// qwen2.5:3b with a 16k context window (an Ollama tag made from it with num_ctx 16384): with
// Ollama's default window the assistant's tool definitions push the request out of the prompt.
const MODEL = 'qwen2.5:3b-16k';
// A small model needs plain words; with this phrasing it proposes one task per action.
const MESSAGE = 'Turn this into tasks: book the restaurant, order the cake, and buy a present for Alex.';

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
    providers: { compatible: { enabled: true, model: MODEL, base_url: `http://${bridgeHost()}:11434/v1` } },
  });
  const me = await api('GET', '/api/v1/me/assistant');
  await api('PUT', '/api/v1/me/assistant', { provider: me.provider, consent: true });

  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' });
  await api('POST', '/api/v1/tasks', { title: 'Book the car service', project_id: home, due: { date: day(0) } });
  await api('POST', '/api/v1/tasks', { title: 'Water the tomatoes', project_id: home, due: { date: day(1) } });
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

/** Sends the message and waits until the answer has finished with a proposal of the three tasks. */
async function send(p) {
  await p.keyboard.press('Enter');
  await p.getByText(/this month \d+% of your limit/).waitFor({ timeout: 200000 });
  const apply = p.getByRole('button', { name: /^Apply \d+ changes?$/ });
  // The proposal card follows the answer's text ("Preparing changes…").
  await apply.waitFor({ timeout: 30000 }).catch(() => {});
  if (!(await apply.isVisible())) throw new Error(`the model answered without a proposal:\n${(await p.locator('body').innerText()).slice(-800)}`);
  // A small model sometimes drops an item or invents a project; then the recording is tried again.
  const items = p.getByRole('checkbox', { name: /^New task in / });
  const card = await p.getByText('Proposed changes').last().locator('xpath=ancestor::*[.//button[starts-with(normalize-space(.), "Apply")]][1]').innerText();
  if ((await items.count()) !== 3 || /New project/.test(card) || !/restaurant/i.test(card) || !/cake/i.test(card) || !/present/i.test(card)) throw new Error(`the proposal is not the three tasks:\n${card}`);
}

export async function scenes({ page, shot, clip, base }) {
  await page.goto(`${base}/today`);
  await warmUp(page, base);

  await clip('approve-and-undo', async ({ page: p, step, cut }) => {
    await p.goto(`${base}/today`);
    await p.getByText('Book the car service').first().waitFor();
    await p.waitForTimeout(800);
    await p.getByRole('button', { name: 'Ask', exact: true }).click();
    await p.getByRole('button', { name: /Skills/ }).click();
    await p.getByText('Turn this into tasks').first().click();
    await p.locator('textarea').last().fill(MESSAGE);
    await p.waitForTimeout(600);
    await step('Ask for three tasks (waiting cut)', async () => {
      await cut(() => send(p));
      await p.getByText('Nothing changes until you apply').last().scrollIntoViewIfNeeded();
    });
    await step('Nothing changes until you apply', async () => {
      await p.getByText('Nothing changes until you apply').last().hover();
    });
    const items = p.getByRole('checkbox', { name: /^New task in / });
    await step('Uncheck what you don\'t want', async () => {
      await items.nth(2).uncheck();
    });
    await step('The pencil changes an item: its priority', async () => {
      await p.getByRole('button', { name: /^Edit New task in / }).first().click();
      await p.locator('select').filter({ hasText: 'Priority 1' }).last().selectOption({ label: 'Priority 1' });
      await p.getByRole('button', { name: 'Done', exact: true }).click();
    });
    await step('Apply the ones you kept', async () => {
      await p.getByRole('button', { name: /^Apply \d+ changes?$/ }).click();
      await p.getByRole('button', { name: 'Undo' }).first().waitFor();
    });
    await step('Undo takes it all back', async () => {
      // The panel's Undo (the notice at the bottom of the screen has one too).
      const undos = p.getByRole('button', { name: 'Undo', exact: true });
      for (let i = 0; i < (await undos.count()); i++) {
        const box = await undos.nth(i).boundingBox();
        if (box && box.x > 840 && box.y < 650) { await undos.nth(i).click({ force: true }); break; }
      }
      await p.waitForTimeout(600);
    });
  }, { poster: 4 });

  // The one switch that lets small proposals skip the review: off by default.
  await page.goto(`${base}/settings/integrations/assistant`);
  const row = page.getByText('Small changes without review', { exact: true }).first();
  await row.waitFor();
  await row.scrollIntoViewIfNeeded();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(800);
  const box = await row.boundingBox();
  await shot('small-changes', {
    alt: 'Part of Sam\'s assistant settings: this month\'s usage, and the switch Small changes without review, off, described as this device: up to 3 existing tasks, done, dates, priority or labels, Undo appears. Below it Suggest after adding, also off, and Clear conversations on this device.',
    clip: { x: 500, y: Math.min(480, Math.max(0, Math.round(box.y) - 120)), width: 780, height: 320 },
  });
}
