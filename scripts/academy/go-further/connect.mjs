// Go further, lesson 6: "Connect it to the rest". The clip adds a webhook for completed tasks in
// Settings → Integrations → Webhooks and sends a test. The receiver is real: a small HTTP server
// this scene starts on the recording machine, reached from the OpenTodo container through the
// Docker bridge (a private address, so the clip switches on Allow private network targets). It
// answers each delivery with one line naming the event and the task. The shots: a task completed
// in Today, as the delivery log shows it with the receiver's answer, and the New API token dialog
// that Home Assistant, n8n and scripts start from. Example data only.
import http from 'node:http';
import { execFileSync } from 'node:child_process';

const PORT = 8765;
let home;

export async function seed(api, { day }) {
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#0d9488' }));
  await api('POST', '/api/v1/tasks', { title: 'Hang the laundry', project_id: home, due: { date: day(0) }, priority: 2 });
  await api('POST', '/api/v1/tasks', { title: 'Put the bins out', project_id: home, due: { date: day(1) } });
}

/** The address the OpenTodo container reaches this machine at: the Docker bridge, or loopback. */
function receiverHost(base) {
  if (!/^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(base)) return '127.0.0.1';
  try {
    return execFileSync('docker', ['network', 'inspect', 'bridge', '-f', '{{(index .IPAM.Config 0).Gateway}}']).toString().trim() || '127.0.0.1';
  } catch {
    return '127.0.0.1';
  }
}

/** A receiver that answers every delivery with one line: the event and, for a task, its title. */
function startReceiver() {
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      let line = 'Received';
      try {
        const msg = JSON.parse(body);
        line = `Received ${msg.event}${msg.data?.task ? `: ${msg.data.task.title}` : ''}`;
      } catch { /* not JSON */ }
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end(line);
    });
  });
  return new Promise((resolve) => server.listen(PORT, '0.0.0.0', () => resolve(server)));
}

export async function scenes({ page, shot, clip, base }) {
  const receiver = await startReceiver();
  const target = `http://${receiverHost(base)}:${PORT}/opentodo`;
  try {
    // A fresh server greets its owner once in Settings; close it before the clip.
    await page.goto(`${base}/settings/integrations`);
    await page.getByRole('link', { name: 'Webhooks', exact: true }).waitFor();
    await page.waitForTimeout(1500);
    const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
    if (await thanks.isVisible()) await thanks.click();

    await clip('webhook', async ({ page: p, step }) => {
      await p.goto(`${base}/settings/integrations`);
      await p.getByRole('link', { name: /^Webhooks/ }).last().waitFor();
      await p.waitForTimeout(800);
      const again = p.getByRole('button', { name: 'Start using OpenTodo' });
      if (await again.isVisible()) await again.click();
      await step('In Settings → Integrations, open Webhooks', async () => {
        await p.getByRole('link', { name: /^Webhooks/ }).last().click();
        await p.getByRole('switch', { name: /Allow private network targets/ }).waitFor();
      });
      await step('The receiver is on your own network: allow private targets', async () => {
        await p.getByRole('switch', { name: /Allow private network targets/ }).click();
        await p.waitForTimeout(400);
      });
      await step("Add webhook: the receiver's address, and Task completed", async () => {
        await p.getByRole('button', { name: 'Add webhook' }).first().click();
        await p.getByLabel('Target URL').fill(target);
        await p.getByLabel(/Task completed/).check();
      });
      await step('Create it, and copy the signing secret: it shows once', async () => {
        await p.getByRole('button', { name: 'Create webhook' }).click();
        await p.getByText(/Copy this signing secret now/).waitFor();
      });
      await step('Send test: the receiver answers HTTP 200', async () => {
        await p.getByRole('button', { name: 'Done' }).click();
        await p.getByRole('button', { name: /Actions for webhook/ }).click();
        await p.getByRole('menuitem', { name: /Send test/ }).click();
        await p.getByText(/Ping delivered: HTTP 200/).waitFor();
      });
    }, { poster: 5 });

    // A task completed in Today reaches the receiver; the delivery log shows its answer.
    await page.goto(`${base}/today`);
    await page.getByRole('button', { name: 'Complete Hang the laundry' }).first().click();
    await page.waitForTimeout(2500);
    await page.goto(`${base}/settings/integrations/webhooks`);
    await page.getByRole('button', { name: /Actions for webhook/ }).click();
    await page.getByRole('menuitem', { name: /Delivery log/ }).click();
    await page.getByText('task.completed', { exact: true }).last().waitFor();
    await page.getByText('Response').first().click();
    await page.getByText('Received task.completed: Hang the laundry').waitFor();
    await page.mouse.move(1200, 790);
    await page.waitForTimeout(600);
    await shot('delivery-log', {
      alt: 'The webhook to the receiver, for task.completed in all projects, Active. Its delivery log lists two deliveries, both delivered at the first attempt with HTTP 200: task.completed, whose response reads "Received task.completed: Hang the laundry", and the test ping below it.',
      clip: { x: 505, y: 260, width: 750, height: 270 },
    });

    // The token every other tool starts from.
    await page.goto(`${base}/settings/integrations`);
    await page.getByRole('link', { name: 'API tokens', exact: true }).click();
    await page.getByRole('button', { name: /New token/ }).first().click();
    await page.getByLabel('Name').fill('Home Assistant');
    await page.getByText('Full access').first().waitFor();
    await page.mouse.move(1200, 790);
    await page.waitForTimeout(600);
    await shot('new-token', {
      alt: 'The New API token dialog with the name Home Assistant and four kinds of access: Full access, selected, then Read only, Assistant and Admin, each with one line saying what it allows; Cancel and Create token at the bottom.',
      clip: { x: 416, y: 106, width: 448, height: 590 },
    });
  } finally {
    receiver.close();
  }
}
