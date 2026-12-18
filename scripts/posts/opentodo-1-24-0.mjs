// The pictures of "OpenTodo 1.24": Today with a background picture of your own behind its title
// (Header), and a desk's request form with its own look. Example data only (Studio Verdi).
//
//   docker run --rm -p 8080:8080 ghcr.io/opentodoapp/opentodo:1.24.0   (a fresh volume)
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-24-0
let form;

const day = (offset) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);

export async function seed(api) {
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  const { id: work } = await api('POST', '/api/v1/projects', { name: 'Studio', color: '#c2410c' });
  for (const [title, project, extra] of [
    ['Call the printer technician', work, { due: { date: day(0), time: '10:00' } }],
    ['Send the quote to Rossi & Co.', work, { priority: 1 }],
    ['Water the balcony plants', home, {}],
    ['Pick up the dry cleaning', home, { due: { date: day(0), time: '18:30' } }],
    ['Book the dentist', home, {}],
  ]) await api('POST', '/api/v1/tasks', { title, project_id: project, due: { date: day(0) }, ...extra });

  // A desk with a form that has a look: logo (uploaded in the scene), name, introduction, colour.
  await api('PUT', '/api/v1/settings/desks', { enabled: true });
  const { id: desk } = await api('POST', '/api/v1/projects', { name: 'Printer support', color: '#c2410c' });
  await api('PATCH', `/api/v1/projects/${desk}`, { desk: true });
  form = `form-${Date.now()}`;
  const ts = Date.now();
  const fields = [
    { key: 'subject', target: 'title', label: 'Subject', required: true },
    { key: 'details', target: 'description', label: 'Details', help: 'What happened, and since when' },
  ];
  const values = [['project_id', desk], ['name', 'Printer support'], ['fields', fields], ['created_at', ts], ['brand', 'Studio Verdi'],
    ['intro', 'Write to us here for faults and requests. We answer within one working day, Monday to Friday.'],
    ['accent', { input: '#c2410c', light: '#c2410c', dark: '#f2a272', on: '#ffffff' }]];
  await api('POST', '/api/v1/sync', { device: 'post-desk', cursor: 0,
    ops: values.map(([field, value], i) => ({ id: `${form}-${i}`, entity: 'form', entityId: form, field, value, ts: ts + i, device: 'post-desk' })) });
}

/** A PNG drawn on a canvas in the page, as bytes. */
async function draw(page, fn) {
  return Buffer.from(await page.evaluate(async (src) => {
    const c = document.createElement('canvas');
    // eslint-disable-next-line no-new-func
    new Function('c', src)(c);
    const b = await new Promise((done) => c.toBlob(done, 'image/png'));
    return [...new Uint8Array(await b.arrayBuffer())];
  }, fn));
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/today`);
  await page.getByText('Call the printer technician').first().waitFor();

  // A picture of your own: an evening sky with hills, behind Today's title.
  const sky = await draw(page, `
    c.width = 1600; c.height = 900; const g = c.getContext('2d');
    const s = g.createLinearGradient(0, 0, 0, 900); s.addColorStop(0, '#1e3a8a'); s.addColorStop(0.55, '#f59e0b'); s.addColorStop(1, '#fde68a');
    g.fillStyle = s; g.fillRect(0, 0, 1600, 900);
    g.fillStyle = '#fef3c7'; g.beginPath(); g.arc(1150, 560, 70, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#7c2d12'; g.beginPath(); g.moveTo(0, 900); g.bezierCurveTo(300, 560, 650, 760, 900, 640); g.bezierCurveTo(1150, 540, 1400, 700, 1600, 620); g.lineTo(1600, 900); g.fill();
    g.fillStyle = '#431407'; g.beginPath(); g.moveTo(0, 900); g.bezierCurveTo(400, 720, 800, 860, 1600, 760); g.lineTo(1600, 900); g.fill();`);
  await page.goto(`${base}/settings/appearance`);
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Choose picture' }).click();
  await (await chooser).setFiles({ name: 'evening.png', mimeType: 'image/png', buffer: sky });
  await page.getByTestId('appearance-background-picture').getByRole('radio', { name: 'Header' }).click();
  await page.goto(`${base}/today`);
  await page.getByText('Call the printer technician').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('background-header', {
    alt: 'Today with a picture of an evening sky behind its title, and below it the day\'s tasks: Call the printer technician at 10:00, Pick up the dry cleaning at 18:30, Send the quote to Rossi & Co., Water the balcony plants and Book the dentist.',
  });

  // The request form as a client sees it.
  const logo = await draw(page, `
    c.width = 256; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#c2410c'; g.beginPath(); g.roundRect(0, 0, 256, 256, 64); g.fill();
    g.fillStyle = '#ffffff'; g.font = 'bold 110px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SV', 128, 136);`);
  const send = async (method, url, data, type = 'application/json') => {
    const r = await page.request.fetch(`${base}${url}`, { method, headers: { Origin: base, 'Content-Type': type }, data });
    if (!r.ok()) throw new Error(`${method} ${url} → ${r.status()} ${await r.text()}`);
    return r.json().catch(() => null);
  };
  await send('PUT', `/api/v1/forms/${form}/logo`, logo, 'image/png');
  const { link } = await send('POST', `/api/v1/forms/${form}/link`, '{}');
  // The link names the server's public address; open it on the address the recorder uses.
  const url = new URL(link);
  // The app's service worker would answer the form's address with the app itself: a visitor has none.
  await page.evaluate(async () => { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); });
  await page.goto(`${base}${url.pathname}${url.search}`);
  await page.getByRole('heading', { level: 1, name: 'Printer support' }).waitFor();
  await page.locator('[data-form-logo]').waitFor();
  await page.waitForTimeout(800);
  await shot('request-form-look', {
    alt: 'A request form as a client sees it: the logo and the name Studio Verdi, the form Printer support, an introduction, the fields Subject and Details, the requester\'s name and email, and a Send button in the studio\'s orange.',
  });
}
