// Idea "Let clients send requests through a form with your logo": a desk project with a form that
// has a look (logo, name, introduction, colour), shown as a client opens its link. Example data only.
let form;
let project;

export async function seed(api) {
  await api('PUT', '/api/v1/settings/desks', { enabled: true });
  ({ id: project } = await api('POST', '/api/v1/projects', { name: 'Printer support', color: '#c2410c' }));
  await api('PATCH', `/api/v1/projects/${project}`, { desk: true });
  form = `form-${Date.now()}`;
  const ts = Date.now();
  const fields = [
    { key: 'subject', target: 'title', label: 'Subject', required: true },
    { key: 'details', target: 'description', label: 'Details', help: 'What happened, and since when' },
  ];
  const values = [['project_id', project], ['name', 'Printer support'], ['fields', fields], ['created_at', ts], ['brand', 'Studio Verdi'],
    ['intro', 'Write to us here for faults and requests. We answer within one working day, Monday to Friday.'],
    ['accent', { input: '#c2410c', light: '#c2410c', dark: '#f2a272', on: '#ffffff' }]];
  await api('POST', '/api/v1/sync', { device: 'academy-desk', cursor: 0,
    ops: values.map(([field, value], i) => ({ id: `${form}-${i}`, entity: 'form', entityId: form, field, value, ts: ts + i, device: 'academy-desk' })) });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/inbox`);
  // The logo: a monogram drawn on a canvas, uploaded as a PNG.
  const png = await page.evaluate(async () => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d'); g.fillStyle = '#c2410c'; g.beginPath(); g.roundRect(0, 0, 256, 256, 64); g.fill();
    g.fillStyle = '#ffffff'; g.font = 'bold 110px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SV', 128, 136);
    const b = await new Promise((done) => c.toBlob(done, 'image/png'));
    return [...new Uint8Array(await b.arrayBuffer())];
  });
  const send = async (method, url, data, type = 'application/json') => {
    const r = await page.request.fetch(`${base}${url}`, { method, headers: { Origin: base, 'Content-Type': type }, data });
    if (!r.ok()) throw new Error(`${method} ${url} → ${r.status()} ${await r.text()}`);
    return r.json().catch(() => null);
  };
  await send('PUT', `/api/v1/forms/${form}/logo`, Buffer.from(png), 'image/png');
  const { link } = await send('POST', `/api/v1/forms/${form}/link`, '{}');
  // The link names the server's public address, and the app's service worker would answer it
  // with the app itself: a visitor has neither.
  const url = new URL(link);
  await page.evaluate(async () => { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); });
  await page.goto(`${base}${url.pathname}${url.search}`);
  await page.getByRole('heading', { level: 1, name: 'Printer support' }).waitFor();
  await page.locator('[data-form-logo]').waitFor();
  await page.waitForTimeout(800);
  await shot('client-request-form', {
    alt: 'A request form as a client sees it: the logo and the name Studio Verdi, the form Printer support, an introduction, the fields Subject and Details, the requester\'s name and email, and a Send button in the studio\'s orange.',
  });
}
