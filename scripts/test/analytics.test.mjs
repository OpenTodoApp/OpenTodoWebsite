// The website's own analytics (public/analytics.js): which errors it reports, and what it counts for a link.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../../public/analytics.js', import.meta.url), 'utf8');

// The script in a page with nothing on it; returns what it sends as js-error, and what for a click on a link.
function page() {
  const handlers = {};
  const sent = [];
  const events = [];
  class Element {}
  const anything = () => new Proxy(function () {}, {
    get: (_, key) => (key === Symbol.toPrimitive ? () => '' : key === Symbol.iterator ? [][Symbol.iterator] : anything()),
    apply: () => anything(),
    construct: () => anything(),
  });
  const window = {
    addEventListener: (type, fn) => { (handlers[type] ??= []).push(fn); },
    umami: { track: (name, data) => { events.push([name, data]); if (name === 'js-error') sent.push(data.message); } },
  };
  const document = { querySelectorAll: () => [], querySelector: () => null, addEventListener: window.addEventListener, documentElement: anything(), body: anything(), referrer: '', visibilityState: 'visible' };
  const context = vm.createContext(new Proxy({ window, document, addEventListener: window.addEventListener, setInterval: () => 0, setTimeout: () => 0, clearInterval() {}, performance: { now: () => 0 }, String, Math, Set, URL, Element, location: new URL('https://open-todo.app/'), console }, {
    has: () => true,
    get: (target, key) => (key in target ? target[key] : key in globalThis ? globalThis[key] : anything()),
  }));
  vm.runInContext(source, context);
  return {
    sent,
    events,
    handlers,
    click: (href) => {
      events.length = 0;
      const a = Object.assign(new Element(), { href, textContent: 'Link', getAttribute: (name) => (name === 'href' ? href : null), hasAttribute: () => false });
      a.closest = (selector) => (selector === 'a[href]' ? a : null);
      handlers.click.forEach((fn) => fn({ target: a }));
      return JSON.parse(JSON.stringify(events));
    },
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

test('a demo is counted with the app it shows, and a visit to a sister website as a switch', () => {
  const p = page();
  const demo = (href) => { const [[name, data]] = p.click(href); return [name, data.app]; };
  assert.deepEqual(demo('https://demo.open-todo.app/'), ['cta-demo', 'opentodo']);
  assert.deepEqual(demo('https://demo-family.open-todo.app'), ['cta-demo', 'family']);
  assert.deepEqual(demo('https://demo-read.open-todo.app'), ['cta-demo', 'read']);
  assert.deepEqual(demo('https://demo-wall.open-todo.app'), ['cta-demo', 'wall']);
  assert.deepEqual(p.click('https://wall.open-todo.app/'), [['app-switch', { to: 'wall', section: 'page' }]]);
  assert.deepEqual(p.click('https://read.open-todo.app/'), [['app-switch', { to: 'read', section: 'page' }]]);
  assert.deepEqual(p.click('https://family.open-todo.app/'), [['app-switch', { to: 'family', section: 'page' }]]);
  assert.equal(p.click('https://github.com/OpenTodoApp/OpenTodo')[0][0], 'cta-github');
});

test('nothing is sent by itself: no event on opening, scrolling, reading or leaving a page', () => {
  const p = page();
  assert.deepEqual(p.events, []);
  assert.deepEqual(Object.keys(p.handlers).sort(), ['click', 'error', 'unhandledrejection']);
  assert.deepEqual(p.click('#install'), []);
});

test('the only events are the links that lead somewhere, the install commands and errors', () => {
  const names = [...source.matchAll(/send\("([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(names)].sort(), ['app-switch', 'cta-coffee', 'cta-demo', 'cta-docs', 'cta-github', 'cta-star', 'install-copy', 'install-tab', 'js-error', 'outbound']);
});
