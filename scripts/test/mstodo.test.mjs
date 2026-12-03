import assert from 'node:assert/strict';
import { test } from 'node:test';
import { msTodoActive } from '../lib/mstodo.mjs';

test('the Microsoft To Do notice ends after 30 June 2027 (UTC)', () => {
  assert.equal(msTodoActive(new Date('2027-06-30T23:59:59Z')), true);
  assert.equal(msTodoActive(new Date('2027-07-01T00:00:00Z')), false);
});
