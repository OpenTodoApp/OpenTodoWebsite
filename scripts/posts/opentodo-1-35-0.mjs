// The pictures of "OpenTodo 1.35": the calmer add row in a project with what it
// understood, Settings → Features with the Sharing switch, and the instructions an
// account gives every AI app. Example data only.
//
//   ./opentodo (1.35.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.35.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-35-0

let home;

export async function seed(api) {
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#22c55e' }));
  for (const title of ['Fix the bathroom tap', 'Book the boiler service', 'Hang the shelf in the hall']) {
    await api('POST', '/api/v1/tasks', { title, project_id: home });
  }
  // The owner turns AI apps on (docs/mcp.md), then the instructions show.
  await api('PUT', '/api/v1/settings/mcp', { enabled: true });
  // Instructions for AI apps (docs/mcp.md#your-own-instructions).
  await api('PUT', '/api/v1/me/agent-access', {
    instructions: 'Start task titles with a verb. Use only labels that already exist. Put errands in the Home project.',
  });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${home}`);
  await page.getByText('Hang the shelf in the hall').first().waitFor();
  const row = page.locator('[data-quick-add-row]').first();
  await row.waitFor();
  await row.locator('[contenteditable], textarea, input').first().click();
  await page.keyboard.type('Buy paint for the hall tomorrow', { delay: 20 });
  await page.waitForTimeout(1200);
  const main = await page.locator('main').boundingBox();
  await shot('add-row', {
    alt: 'The Home project with the add row at the top of the list: "Buy paint for the hall tomorrow" typed and Tomorrow understood, above Fix the bathroom tap, Book the boiler service and Hang the shelf in the hall.',
    clip: { x: main.x, y: main.y, width: main.width, height: 330 },
  });
  await page.keyboard.press('Escape');

  await page.goto(`${base}/settings/features/all`);
  const sharing = page.getByText('Sharing', { exact: true }).first();
  await sharing.waitFor();
  await sharing.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(800);
  const card = await sharing.locator('xpath=ancestor::*[self::section or self::ul or @role="list"][1]').boundingBox() ?? await page.locator('main').boundingBox();
  const at = await sharing.boundingBox();
  await shot('sharing-switch', {
    clip: { x: card.x, y: at.y - 150, width: card.width, height: 300 },
    alt: 'Settings, Features: Billing, Locations, Sharing with the line "Share projects, assign tasks and publish pages." and its switch on, and Desk.',
  });

  await page.goto(`${base}/settings/ai/apps`);
  const box = page.locator('[data-ai-instructions]').first();
  await box.waitFor();
  await box.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(800);
  const b = await box.boundingBox();
  const m = await page.locator('main').boundingBox();
  await shot('ai-instructions', {
    clip: { x: b.x - 40, y: b.y - 90, width: Math.min(b.width + 80, m.width), height: b.height + 160 },
    alt: 'Settings, AI, AI apps: Instructions for AI apps holds "Start task titles with a verb. Use only labels that already exist. Put errands in the Home project."',
  });
}
