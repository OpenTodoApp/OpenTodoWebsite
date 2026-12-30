// The picture cache a deploy starts from (openspec faster-deploys D1).
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchCache, packCache } from '../image-cache.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'image-cache-test-'));
const archive = path.join(tmp, 'a.tar');
let server, base;

before(async () => {
  const cache = path.join(tmp, 'cache'), built = path.join(tmp, 'built');
  for (const d of [cache, built]) fs.mkdirSync(d);
  for (const n of ['a.webp', 'b.avif', 'gone.webp']) fs.writeFileSync(path.join(cache, n), `picture ${n}`);
  for (const n of ['a.webp', 'b.avif', 'page.css']) fs.writeFileSync(path.join(built, n), 'x');
  assert.equal(packCache(archive, { cache, built }), 2);
  const first = fs.readFileSync(archive);
  fs.utimesSync(path.join(cache, 'a.webp'), 1, 1);
  packCache(archive, { cache, built });
  assert.deepEqual(fs.readFileSync(archive), first, 'the same pictures give the same archive');
  server = http.createServer((req, res) => {
    const body = fs.readFileSync(archive);
    if (req.url === '/ok') return res.end(body);
    if (req.url === '/cut') return res.end(body.subarray(0, 700));
    res.statusCode = 404; res.end();
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => { server.close(); fs.rmSync(tmp, { recursive: true, force: true }); });

test('a build starts from the pictures the last one used', async () => {
  const out = path.join(tmp, 'out');
  await fetchCache({ url: `${base}/ok`, out });
  assert.deepEqual(fs.readdirSync(out).sort(), ['a.webp', 'b.avif']);
  assert.equal(fs.readFileSync(path.join(out, 'a.webp'), 'utf8'), 'picture a.webp');
});

test('pictures already there are kept, and nothing is downloaded', async () => {
  const out = path.join(tmp, 'have');
  fs.mkdirSync(out);
  fs.writeFileSync(path.join(out, 'mine.webp'), 'mine');
  await fetchCache({ url: `${base}/missing`, out });
  assert.deepEqual(fs.readdirSync(out), ['mine.webp']);
});

test('a missing or cut-off archive leaves the cache empty', async () => {
  for (const u of ['missing', 'cut']) {
    const out = path.join(tmp, u);
    await assert.rejects(fetchCache({ url: `${base}/${u}`, out }));
    assert.equal(fs.existsSync(out), false);
  }
});
