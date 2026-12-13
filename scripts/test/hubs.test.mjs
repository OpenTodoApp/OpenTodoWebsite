// site-hubs D1: which header item a page marks current.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { currentHub, englishPath, HUBS } from '../lib/hubs.mjs';

const hub = (p) => currentHub(p)?.id ?? null;

test('every page under a hub marks that hub', () => {
  assert.equal(hub('/learn/library/how-tos/add-a-passkey/'), 'learn');
  assert.equal(hub('/de/get/android/'), 'get');
  // hosting-in-header: Hosting owns /get/run/ inside Get OpenTodo, by the longer prefix.
  assert.equal(hub('/get/run/'), 'hosting');
  assert.equal(hub('/get/run/self-host/'), 'hosting');
  assert.equal(hub('/de/get/run/self-host/'), 'hosting');
  assert.equal(hub('/get/apps/'), 'get');
  // community-directory: Community owns /get/community/ and its project pages the same way.
  assert.equal(hub('/get/community/'), 'community');
  assert.equal(hub('/get/community/dayline/'), 'community');
  assert.equal(hub('/changelog/v1-6-0/'), 'blog');
  assert.equal(hub('/developers/api/routines/'), 'docs');
  assert.equal(hub('/themes/fern/'), 'features');
  assert.equal(hub('/features/templates/weekly-review/'), 'features');
});

test('pages outside the hubs mark none', () => {
  for (const p of ['/', '/about/', '/support/', '/de/', '/it/', '/privacy/']) assert.equal(hub(p), null, p);
});

test('a language prefix is not a path of its own', () => {
  assert.equal(englishPath('/de/learn'), '/learn/');
  assert.equal(englishPath('/defaults/'), '/defaults/');
  assert.equal(englishPath('/themes/fern/fern-light.json'), '/themes/fern/fern-light.json');
});

test('seven destinations, each with a page of its own', () => {
  assert.deepEqual(HUBS.map((h) => h.label), ['Features', 'Learn', 'Get OpenTodo', 'Hosting', 'Community', 'Blog', 'Docs']);
  for (const h of HUBS) assert.ok(h.prefixes.some((p) => h.href.startsWith(p)), h.id);
});
