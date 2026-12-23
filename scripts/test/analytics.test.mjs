// The website's own analytics (public/analytics.js): which errors it reports.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../../public/analytics.js', import.meta.url), 'utf8');

// The script in a page with nothing on it; returns what it sends as js-error.
function page() {
  const handlers = {};
  const sent = [];
  const anything = () => new Proxy(function () {}, {
    get: (_, key) => (key === Symbol.toPrimitive ? () => '' : key === Symbol.iterator ? [][Symbol.iterator] : anything()),
    apply: () => anything(),
    construct: () => anything(),
  });
  const window = {
    addEventListener: (type, fn) => { (handlers[type] ??= []).push(fn); },
    umami: { track: (name, data) => { if (name === 'js-error') sent.push(data.message); } },
  };
  const document = { querySelectorAll: () => [], querySelector: () => null, addEventListener() {}, documentElement: anything(), body: anything(), referrer: '', visibilityState: 'visible' };
  const context = vm.createContext(new Proxy({ window, document, addEventListener: window.addEventListener, setInterval: () => 0, setTimeout: () => 0, clearInterval() {}, performance: { now: () => 0 }, String, Math, Set, URL, console }, {
    has: () => true,
    get: (target, key) => (key in target ? target[key] : key in globalThis ? globalThis[key] : anything()),
  }));
  vm.runInContext(source, context);
  return {
    sent,
    error: (message) => handlers.error.forEach((fn) => fn({ message, filename: '', lineno: 1 })),
    rejection: (message) => handlers.unhandledrejection.forEach((fn) => fn({ reason: new Error(message) })),
  };
}

test('skipped page transitions and injected code are not reported as errors', () => {
  const p = page();
  p.rejection('Skipping view transition because skipTransition() was called.');
  p.rejection('Skipping view transition because viewport size changed.');
  p.rejection('Transition was aborted because of invalid state. ViewTransition opt-in disabled');
  p.rejection('Transition was skipped');
  p.rejection('Invalid call to runtime.sendMessage(). Tab not found.');
  p.error('Script error.');
  p.error("ReferenceError: Can't find variable: __gCrWeb");
  p.error("TypeError: undefined is not an object (evaluating 'window.ethereum.selectedAddress = undefined')");
  p.error("ReferenceError: Can't find variable: GM_addStyle");
  assert.deepEqual(p.sent, []);
});

test('errors of the site itself are still reported, three at most, whatever noise came first', () => {
  const p = page();
  for (let i = 0; i < 5; i++) p.rejection('Transition was skipped');
  p.error("TypeError: Cannot read properties of null (reading 'play')");
  p.rejection('Failed to fetch');
  p.error('one more');
  p.error('a fourth');
  assert.deepEqual(p.sent, ["TypeError: Cannot read properties of null (reading 'play')", 'Failed to fetch', 'one more']);
});
