// The promo video of "OpenTodo Family": a phone and the kitchen tablet of one made-up home, then the
// same chores in OpenTodo, recorded from a real OpenTodo server and a real OpenTodo Family.
//
//   FAMILY_DIR=<checkout of OpenTodo Family, with web/node_modules> \
//   OTF_TEST_OPENTODO=<OpenTodo binary of the pinned release> \
//   node scripts/record-post.mjs opentodofamily
//
// The checkout's own test harness (web/e2e-live/house.ts) starts both servers on a throwaway folder.
// SHEET=<folder> writes one still a second instead of the video; MASTER=<file> keeps the 1080p one.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { createPromo } from '../lib/promo.mjs';

const ICON = '<svg viewBox="0 0 1932 1932"><rect width="1932" height="1932" fill="#f8fafc"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M645 362h763a162 162 0 0 1 162 162v762" stroke="#0f7a5f" stroke-width="161"/><path d="M362 645v763a162 162 0 0 0 162 162h762" stroke="#0f172a" stroke-width="161"/><path d="m641 948 194 194 415-415" stroke="#12b886" stroke-width="145"/></g></svg>';

export async function record({ media }) {
  const family = process.env.FAMILY_DIR;
  if (!family) throw new Error('set FAMILY_DIR to a checkout of OpenTodo Family');
  const from = (file) => import(pathToFileURL(path.join(path.resolve(family), 'web/e2e-live', file)).href);
  const { startHouse, password } = await from('house.ts');
  const { share } = await from('share.ts');
  // Playwright refuses to be loaded twice, so this takes the harness's own.
  const { chromium } = createRequire(path.resolve(family, 'web/package.json'))('@playwright/test');

  // Not 127.0.0.1: there the harness gives OpenTodo another address, and its own app would not open.
  const house = await startHouse({ host: '127.0.0.2' });
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const promo = createPromo({ browser, font: path.resolve('public/fonts/InterVariable-latin.woff2'), accent: '#0f7a5f' });
  try {
    await house.setUp();
    const open = async (width, height, deviceScaleFactor) => {
      const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor, locale: 'en-GB', colorScheme: 'light', reducedMotion: 'reduce' });
      return context.newPage();
    };
    const enter = async (person, ...size) => {
      const page = await open(...size);
      await page.goto(house.url);
      await page.getByLabel('Email').fill(person.email);
      await page.getByLabel('Password').fill(password);
      await page.getByRole('button', { name: 'Sign in', exact: true }).click();
      await page.getByRole('heading', { level: 1, name: 'Today' }).waitFor();
      return page;
    };
    const sam = await enter(house.sam, 390, 844, 3);
    const kitchen = await enter(house.ari, 1180, 820, 2);

    // The home: Ari and Sam with an account, Bo without one.
    const home = () => kitchen.evaluate(() => fetch('/api/household').then((r) => r.json()));
    let n = 0;
    const act = async (action) => {
      const problem = await kitchen.evaluate(async (body) => {
        const r = await fetch('/api/actions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        return r.ok ? '' : r.text();
      }, { id: `recording-${n++}`, ...action });
      if (problem) throw new Error(`${action.type}: ${problem}`);
    };
    const day = await kitchen.evaluate(() => new Date().toLocaleDateString('sv'));
    await act({ type: 'addPerson', name: 'Bo', icon: 'turtle', hue: 'teal' });
    const { people, mealtimes } = await home();
    const id = (name) => people.find((p) => p.name === name).id;
    await act({ type: 'changePerson', person: id('Ari'), name: 'Ari', icon: 'cat', hue: 'orange' });
    for (const [title, holder] of [['Feed the cat', 'Bo'], ['Water the plants', 'Ari'], ['Hang the washing', 'Sam'], ['Take the bins out', null], ['Empty the dishwasher', null]]) {
      await act({ type: 'addChore', input: { title, day, holderId: holder && id(holder), repeat: { days: 1, from: 'fixed' }, doneMeans: '', areaId: '' } });
    }
    await act({ type: 'addRecipe', name: 'Baked pasta', ingredients: ['400 g pasta', '700 g passata', '2 mozzarella'], text: 'Bake at 200° for 25 minutes.' });
    await act({ type: 'setMeal', day, mealtime: mealtimes.find((m) => m.name === 'Lunch').id, dish: 'Sandwiches', person: null });
    await share(kitchen);
    await sam.reload(); // the suggestions for an empty home are gone now
    const take = sam.getByRole('button', { name: 'I’ll take it: Take the bins out' });
    await take.waitFor();
    await kitchen.waitForTimeout(1000);

    const devices = {
      phone: { page: sam, width: 390, height: 844, frame: 'phone' },
      tablet: { page: kitchen, width: 1180, height: 820, frame: 'tablet' },
    };
    const pair = { phone: { x: 235, y: 262, scale: 0.88 }, tablet: { x: 690, y: 278, scale: 0.86 } };
    const sheet = sam.getByRole('dialog');
    /** Messages of the scene before leave the screen first. */
    const quiet = async () => {
      for (const page of [sam, kitchen]) {
        await page.mouse.move(2, 2);
        await page.getByRole('button', { name: 'Undo' }).first().waitFor({ state: 'detached' });
      }
    };
    const eventually = (check) => async () => {
      for (let i = 0; i < 300; i++) {
        if (await check()) return;
        await kitchen.waitForTimeout(100);
      }
      throw new Error('the other device did not show it');
    };
    const dinner = (page) => page.getByRole('button', { name: /^Dinner/ });

    promo.card(2.9, `${ICON}<h1>OpenTodo Family</h1><p>The home belongs to everyone. So does remembering it.</p>`);

    await promo.scene({ head: 'Chores are taken, not handed out.', devices, place: pair }, async ({ look, tap, wait }) => {
      await look('phone', [60, 440], 1.45);
      await tap('phone', take, { hold: 1.3, until: eventually(async () => !(await kitchen.getByRole('button', { name: /Take the bins out/ }).count()) || (await kitchen.getByRole('button', { name: 'Done: Take the bins out' }).count())) });
      await look('tablet', [590, 420], 1.1);
      await wait(1.8);
    });

    await quiet();
    await promo.scene({ head: 'What’s for dinner, and who cooks.', devices, place: pair }, async ({ look, tap, wait }) => {
      await look('phone', [195, 480], 1.45);
      await tap('phone', dinner(sam), { hold: 0.8 });
      await tap('phone', sheet.getByRole('button', { name: 'Baked pasta' }), { hold: 0.7 });
      await tap('phone', sheet.getByRole('button', { name: 'Sam' }), { hold: 0.7 });
      await tap('phone', sheet.getByRole('button', { name: 'Put on the shopping list' }), { hold: 0.9 });
      await tap('phone', sheet.getByRole('button', { name: 'Put on the shopping list' }), { hold: 1 });
      if (await sheet.count()) await tap('phone', sheet.getByRole('button', { name: 'Close' }), { hold: 0.6, until: eventually(async () => /Baked pasta/.test(await dinner(kitchen).innerText())) });
      await look('tablet', [590, 300], 1.2);
      await wait(1.6);
    });

    await quiet();
    await sam.getByRole('link', { name: 'Lists' }).click();
    const field = sam.getByLabel('What do we need?');
    await field.waitFor();
    await sam.waitForTimeout(600);
    await promo.scene({ head: 'Write it once. It finds its aisle.', devices, place: { phone: { x: 775, y: 250, scale: 0.95 } } }, async ({ look, tap, type, press, wait }) => {
      await look('phone', [195, 620], 1.7);
      await tap('phone', field, { hold: 0.2 });
      await type('phone', field, 'milk, 6 eggs and bread');
      await press('phone', 'Enter', { hold: 0.2, until: () => sam.getByRole('checkbox', { name: /milk/ }).waitFor() });
      await look('phone', [195, 320], 1.7, 1.1);
      await wait(2);
    });

    await quiet();
    const cat = kitchen.getByRole('button', { name: 'Done: Feed the cat' });
    await promo.scene({ head: 'No phone? There’s the kitchen.', devices, chip: 'right', place: { tablet: { x: 400, y: 236, scale: 0.95 } } }, async ({ look, tap, wait }) => {
      await look('tablet', [690, 400], 1.3);
      await tap('tablet', cat, { hold: 1.8 });
      await wait(0.4);
    });

    // The same chores in OpenTodo's own app, signed in as Sam, beside two tasks of Sam's own.
    for (const title of ['Call the dentist', 'Send the invoice']) await house.sam.call('POST', '/tasks', { title, due: { date: day } });
    const desk = await open(1280, 800, 2);
    const signedIn = await desk.request.post(`${house.openTodo}/api/v1/auth/login`, { headers: { Origin: house.openTodo }, data: { email: house.sam.email, password } });
    if (!signedIn.ok()) throw new Error(`OpenTodo: ${signedIn.status()}`);
    await desk.goto(`${house.openTodo}/today`);
    await desk.getByRole('button', { name: /Personal/ }).first().click();
    await desk.getByText('All workspaces', { exact: true }).click();
    const bins = desk.getByText('Take the bins out').first();
    await bins.waitFor();
    await desk.waitForTimeout(1500);
    const laptop = { laptop: { page: desk, width: 1280, height: 800, frame: 'laptop' } };
    await promo.scene({ head: 'And it’s all in your OpenTodo.', devices: laptop, place: { laptop: { x: 380, y: 232, scale: 0.906 } } }, async ({ look, wait }) => {
      await look('laptop', [640, 290], 1.36);
      await wait(2.2);
    });

    promo.card(4, `${ICON}<h1>OpenTodo Family</h1><p>Free, open source, on your own server.</p><p class="link">demo-family.open-todo.app</p>`);

    fs.mkdirSync(media, { recursive: true });
    const web = path.join(media, 'family.mp4');
    const seconds = await promo.render({
      master: process.env.MASTER ?? path.join(media, '.master.mp4'),
      web,
      poster: path.join(media, 'family-poster.jpg'),
      posterAt: () => 2,
      sheet: process.env.SHEET,
    });
    if (!process.env.MASTER) fs.rmSync(path.join(media, '.master.mp4'), { force: true });
    console.log(`  ${seconds.toFixed(1)} s${process.env.SHEET ? '' : `, ${Math.round(fs.statSync(web).size / 1024)} KB`}`);
  } finally {
    promo.done();
    await browser.close();
    await house.stop();
  }
}
