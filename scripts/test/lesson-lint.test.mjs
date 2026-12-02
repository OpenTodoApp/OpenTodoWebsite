// The Academy's lesson rules (academy D3): length, and no run of steps copied from a how-to.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copiedRun, lintLesson, steps, wordCount } from '../lib/lesson-lint.mjs';
import { academyHidden, academyPaths } from '../lib/academy-paths.mjs';

const body = (n) => `---\ntitle: t\n---\n<!-- no-claim -->\n${'word '.repeat(n)}\n`;

test('a lesson is 300 to 700 words, front matter and comments left out', () => {
  assert.equal(wordCount(body(320)), 320);
  assert.deepEqual(lintLesson(body(320), { file: 'l.md' }), []);
  assert.match(lintLesson(body(120), { file: 'l.md' })[0], /l\.md: 120 words; a lesson is 300 to 700/);
  assert.match(lintLesson(body(800), { file: 'l.md' })[0], /800 words/);
});

test('three steps repeated from a how-to are named; two are fine', () => {
  const howto = '1. Open the task.\n2. Select **Repeat**.\n3. Type `every tuesday`. [Docs](/docs/x/)\n4. Save.\n';
  assert.deepEqual(steps(howto), ['open the task.', 'select repeat.', 'type every tuesday. docs', 'save.']);
  const lesson = (s) => body(320) + s;
  const copied = lesson('1. Open the task.\n2. Select **Repeat**.\n3. Type `every tuesday`. [Docs](/docs/x/)\n');
  assert.deepEqual(copiedRun(steps(copied), steps(howto)), { from: 1, length: 3 });
  assert.match(lintLesson(copied, { file: 'l.md', howtos: [{ slug: 'make-a-task-repeat', source: howto }] }).join(), /steps 1 to 3 repeat the how-to "make-a-task-repeat"/);
  assert.deepEqual(lintLesson(lesson('1. Open the task.\n2. Select **Repeat**.\n'), { file: 'l.md', howtos: [{ slug: 'x', source: howto }] }), []);
});

test('the published Academy paths agree with their lesson files', () => {
  for (const p of academyPaths()) {
    if (p.live) for (const l of p.lessons) assert.ok(!academyHidden().has(`/academy/${p.path}/${l}/`));
  }
});
