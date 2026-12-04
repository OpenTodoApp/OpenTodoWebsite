import assert from 'node:assert/strict';
import { test } from 'node:test';
import { currentNotice } from '../lib/notices.mjs';

const two = [{ id: 'survey', end: '2026-12-11' }, { id: 'launch', end: '2026-12-20' }];

test('only one notice shows: the one that ends first', () => {
  assert.equal(currentNotice(new Date('2026-12-05T12:00:00Z'), two).id, 'survey');
  assert.equal(currentNotice(new Date('2026-12-12T12:00:00Z'), two).id, 'launch');
  assert.equal(currentNotice(new Date('2026-12-21T12:00:00Z'), two), null);
});
