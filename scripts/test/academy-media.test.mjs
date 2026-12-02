// The Academy's media (academy D6, D7): every recorded file is within its budget, recorded on
// the pinned release, with alt text, a poster and captions; and the recorder's caption rules.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BUDGETS, checkManifest, manifests, totalBytes } from '../lib/academy-media.mjs';
import { cuesFrom, day, pinnedRelease, transcriptOf, webvtt, wrapCue } from '../lib/recorder.mjs';

test('every Academy manifest names the pinned release and stays within the budgets', () => {
  const pin = pinnedRelease();
  const problems = manifests().flatMap((m) => checkManifest(m, { pin }));
  assert.deepEqual(problems, []);
  assert.ok(totalBytes() <= BUDGETS.total, `all Academy media is at most ${BUDGETS.total / 1024 / 1024} MB`);
});

function fixture(files, manifest) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'academy-'));
  for (const [p, bytes] of Object.entries(files)) {
    const f = path.join(root, p);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, Buffer.alloc(bytes));
  }
  return { root, entry: { id: 'get-started/first-tasks', manifest } };
}

test('a clip over budget, an old release, a missing alt, poster and captions are named', () => {
  const { root, entry } = fixture({
    'public/media/academy/get-started/first-tasks/big.mp4': 2 * 1024 * 1024,
    'src/assets/academy/get-started/first-tasks/list-light.webp': 1000,
  }, {
    release: '1.12.0',
    files: [
      { name: 'big.mp4', kind: 'clip', duration: 12, cues: [], transcript: '' },
      { name: 'list-light.webp', kind: 'screenshot' },
      { name: 'gone-dark.webp', kind: 'screenshot', alt: 'x' },
    ],
  });
  const problems = checkManifest(entry, { pin: '1.13.3', root });
  const has = (s) => assert.ok(problems.some((p) => p.includes(s)), `${s}\n${problems.join('\n')}`);
  has('recorded on OpenTodo 1.12.0, but bundle.json pins 1.13.3');
  has('big.mp4 is 2048 KB, over the 1536 KB budget');
  has('big.mp4 has no poster');
  has('big.mp4 has no English captions');
  has('big.mp4 has no caption cues or transcript');
  has('list-light.webp has no alt text');
  has('gone-dark.webp is in the manifest but not on disk');
});

test('captions: two lines of 42 characters at most, each cue at least 1.2 s, as WebVTT', () => {
  assert.deepEqual(wrapCue('Press Enter: the rule and first date are set'), ['Press Enter: the rule and first date are', 'set']);
  assert.equal(wrapCue('x'.repeat(30) + ' ' + 'y'.repeat(30) + ' ' + 'z'.repeat(30)), null);
  const cues = cuesFrom([{ text: 'Type the chore', start: 0.4 }, { text: 'Press Enter', start: 2.5 }], 5);
  assert.deepEqual(cues.map((c) => [c.start, c.end]), [[0.4, 2.5], [2.5, 5]]);
  assert.equal(webvtt(cues), 'WEBVTT\n\n1\n00:00:00.400 --> 00:00:02.500\nType the chore\n\n2\n00:00:02.500 --> 00:00:05.000\nPress Enter\n');
  assert.equal(transcriptOf(cues), 'Type the chore. Press Enter.');
  assert.throws(() => cuesFrom([{ text: 'a', start: 0 }, { text: 'b', start: 0.5 }], 3), /"a" is shown for 0.50 s/);
  assert.throws(() => cuesFrom([{ text: 'w '.repeat(60), start: 0 }], 3), /does not fit 2 lines of 42/);
});

test('dates count from the fixed clock', () => {
  assert.equal(day(0), '2031-03-03');
  assert.equal(day(1), '2031-03-04');
  assert.equal(day(-3), '2031-02-28');
});
