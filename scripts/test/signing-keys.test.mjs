import test from 'node:test';
import assert from 'node:assert/strict';
import { keysFromHtml, matchFingerprint, shortFingerprint } from '../lib/signing-keys.mjs';

const R = 'd463e1ee47f9f29bd7a8f052de415ff3c4f042c6a334b6d624f2f72af2c8e043';
const C = 'ed22d7780eefdc4f054f419d58cbdeb95a8557eb25bd9636d258a00730244967';
const html = `<table><tbody><tr> <td>Release</td> <td><code>${R}</code></td> </tr> <tr> <td>Recovery</td> <td><code>${C}</code></td> </tr></tbody></table>`;

test('reads the release and recovery keys from the docs table', () => {
  assert.deepEqual(keysFromHtml(html), [
    { role: 'release', fingerprint: R, short: 'D463 E1EE 47F9 F29B' },
    { role: 'recovery', fingerprint: C, short: 'ED22 D778 0EEF DC4F' },
  ]);
  assert.deepEqual(keysFromHtml('<p>no table</p>'), []);
});

test('the short form is the app\'s', () => {
  assert.equal(shortFingerprint(R), 'D463 E1EE 47F9 F29B');
});

test('matches a full or short fingerprint, ignoring case and spaces', () => {
  const keys = keysFromHtml(html);
  assert.equal(matchFingerprint(R, keys).key.role, 'release');
  assert.equal(matchFingerprint(R.toUpperCase(), keys).match, 'full');
  assert.equal(matchFingerprint('ED22 D778 0EEF DC4F', keys).match, 'short');
  assert.equal(matchFingerprint('ED22 D778 0EEF DC4F', keys).key.role, 'recovery');
  assert.equal(matchFingerprint('0'.repeat(64), keys).match, 'none');
  assert.equal(matchFingerprint('', keys).match, 'none');
  assert.equal(matchFingerprint('<script>', keys).match, 'none');
});
