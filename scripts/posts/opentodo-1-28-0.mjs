// The pictures of "OpenTodo 1.28": a small Obsidian vault synced whole with `ot vault`, so its
// folders are projects and its task lines are tasks. Example data only.
//
//   ./opentodo (1.28.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.28.0
//   OT_BIN=/path/to/ot OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-28-0
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const notes = {
  'Inbox.md': '# Inbox\n\n- [ ] Renew the library card\n',
  'Home/Kitchen.md': '# Kitchen\n\nThe tap still drips.\n\n- [ ] Call the plumber about the tap\n- [ ] Buy descaler\n- [x] Fix the drawer handle\n',
  'Home/Garden.md': '# Garden\n\n- [ ] Order bulbs for spring\n- [ ] Cut back the roses\n',
  'Work/Acme/Kick-off.md': '# Kick-off with Acme\n\nNotes from the call.\n\n- [ ] Send the proposal to Giulia ⏫\n- [ ] Share the timeline\n- [ ] Book the review meeting\n',
  'Work/Acme/Research.md': '# Research\n\n- [ ] Read the brand guide\n',
  'Work/Writing/Talk.md': '# Talk for March\n\n- [ ] Outline the talk\n- [ ] Ask for a 30-minute slot\n',
};

export async function seed(api) {
  const { secret: token } = await api('POST', '/api/v1/tokens', { name: 'vault' });
  const vault = mkdtempSync(join(tmpdir(), 'vault-'));
  mkdirSync(join(vault, '.obsidian'));
  for (const [path, text] of Object.entries(notes)) {
    mkdirSync(join(vault, path, '..'), { recursive: true });
    writeFileSync(join(vault, path), text);
  }
  const env = { ...process.env, OPENTODO_TOKEN: token };
  const ot = process.env.OT_BIN ?? 'ot';
  execFileSync(ot, ['vault', 'init', vault, '--whole'], { env, stdio: 'inherit' });
  execFileSync(ot, ['vault', 'sync', vault], { env, stdio: 'inherit' });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/today`);
  await page.getByRole('button', { name: 'Expand Work' }).click();
  await page.getByText('Acme', { exact: true }).first().click();
  await page.getByText('Send the proposal to Giulia').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1000);
  await shot('vault-projects', {
    alt: 'The project Acme inside Work, with the four tasks of the notes Kick-off and Research. The sidebar lists the projects Home, Work, Acme and Writing, one for each folder of the vault.',
  });
}
