// Work with an assistant, lesson 1: "What the assistant can and cannot do". Sam owns the server
// and turns the assistant on in Settings → Integrations → Assistant → Configure, with a small model
// on the local network (a compatible endpoint, Ollama on the Docker host). The shots: the panel's
// "Before you start" disclosure, which names the model and what may be sent before anything goes
// out, and what Alex, a member, sees in their own assistant settings. Example data only.
import { OWNER as SAM } from '../../lib/recorder.mjs';

const ALEX = { name: 'Alex', email: 'alex@example.com', password: 'another long example passphrase' };
// The recorder's local model: Ollama on the Docker host, reachable from the OpenTodo container;
// qwen2.5:3b with a 16k context window (an Ollama tag made from it with num_ctx 16384).
const MODEL = { name: 'qwen2.5:3b-16k', url: 'http://172.17.0.1:11434/v1' };

export async function seed(api, { day }) {
  // Alex gets an account through Sam's invitation; the api helper then signs Sam back in.
  const { link } = await api('POST', '/api/v1/invitations', { email: ALEX.email });
  await api('POST', '/api/v1/auth/register', { ...ALEX, invitation: link.split('/').pop() });
  await api('POST', '/api/v1/auth/login', SAM);
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' });
  await api('POST', '/api/v1/tasks', { title: 'Book the car service', project_id: home, due: { date: day(0) } });
  await api('POST', '/api/v1/tasks', { title: 'Renew the car insurance', project_id: home, due: { date: day(4) } });
  await api('POST', '/api/v1/tasks', { title: 'Call the vet about the jab', project_id: home, due: { date: day(0) } });
}

export async function scenes({ page, shot, clip, base }) {
  await clip('turn-on', async ({ page: p, step }) => {
    await p.goto(`${base}/settings/integrations/assistant`);
    await p.getByText('No one sees the assistant').waitFor();
    await p.waitForTimeout(600);
    await step('As the owner, select Configure', async () => {
      await p.getByRole('button', { name: /Configure/ }).first().click();
    });
    const d = p.getByRole('dialog');
    await step('Turn on the assistant for this server', async () => {
      await d.getByLabel('Turn on the assistant for this server').check();
    });
    await step('Provider: a compatible endpoint', async () => {
      await d.getByLabel('Provider everyone uses').selectOption({ label: 'Compatible endpoint' });
    });
    const compatible = d.locator('fieldset').filter({ hasText: 'Compatible endpoint' });
    await step('Allow it; enter the model and its address', async () => {
      await compatible.getByLabel('Allow this provider').check();
      await compatible.getByLabel('Model', { exact: true }).fill(MODEL.name);
      await compatible.getByLabel('Base URL').fill(MODEL.url);
      await compatible.getByLabel('Base URL').scrollIntoViewIfNeeded();
    });
    await step('Tick Allow private endpoints', async () => {
      await d.getByLabel('Allow private endpoints').scrollIntoViewIfNeeded();
      await d.getByLabel('Allow private endpoints').check();
    });
    await step('Save: on for everyone', async () => {
      await d.getByRole('button', { name: 'Save assistant settings' }).click();
      await p.getByText('On for everyone').waitFor();
    });
  }, { poster: 5 });

  // The first time Sam opens the panel: what is sent, to which model, before anything goes out.
  await page.goto(`${base}/today`);
  await page.getByText('Book the car service').waitFor();
  await page.keyboard.press('Shift+I');
  await page.getByText('Before you start').waitFor();
  await page.mouse.move(640, 700);
  await page.waitForTimeout(800);
  await shot('before-you-start', { alt: 'Today with the assistant panel open on the right under the heading Before you start: the assistant sends what you type and the task data it needs to the model server your server owner set up (model qwen2.5:3b-16k), and nothing is sent before you accept. Below, What may be sent lists task titles and descriptions, dates, comments, attachment names (never the files), notes, project and label names, names of members of shared projects, your memory items, the messages you type and photos you add.' });

  // Alex, a member, in their own assistant settings: no owner options, only their part.
  const res = await fetch(`${base}/api/v1/auth/login`, { method: 'POST', headers: { Origin: new URL(base).origin, 'Content-Type': 'application/json' }, body: JSON.stringify(ALEX) });
  const [name, value] = res.headers.getSetCookie().find((c) => c.startsWith('opentodo_session=')).split(';')[0].split('=');
  await page.context().clearCookies();
  await page.context().addCookies([{ name, value, domain: new URL(base).hostname, path: '/' }]);
  await page.goto(`${base}/settings/integrations/assistant`);
  await page.getByText('Not accepted yet').first().waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(800);
  await shot('member-settings', { alt: 'Settings, Integrations, Assistant as Alex, a member: On for everyone; under For you, the provider is the model server your server owner set up, marked Not accepted yet, the assistant asks before your first message. Below, this month\'s usage at 0 tokens of a 500,000-token limit, the switches Small changes without review and Suggest after adding, both off, and Clear conversations on this device, stored only on this device.', clip: { x: 500, y: 0, width: 780, height: 680 } });
}
