// The ecosystem bar (ecosystem-bar): every built page opens with one line naming OpenTodo, Family,
// Read and Wall, OpenTodo marked as the current one, before the header. Runs over dist/ after a build;
// skipped when there is no build.
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from '../checks/lib.mjs';

const dist = path.resolve('dist');
const built = fs.existsSync(path.join(dist, 'index.html'));
const skip = !built && 'no dist/ (run npm run build first)';

test('the bar names the apps before the header, OpenTodo current', { skip }, () => {
  for (const [page, home, family, label] of [
    ['index.html', '/', 'https://family.open-todo.app', 'The OpenTodo ecosystem'],
    ['de/index.html', '/de/', 'https://family.open-todo.app', 'Das OpenTodo-Ökosystem'],
    ['about/index.html', '/', 'https://family.open-todo.app', 'The OpenTodo ecosystem'],
  ]) {
    const root = load(path.join(dist, page));
    const bar = root.querySelector('nav.eco-bar');
    assert.ok(bar, `${page}: has the ecosystem bar`);
    assert.equal(bar.getAttribute('aria-label'), label, `${page}: the bar is labelled in the page's language`);
    const header = root.querySelector('header.site-header');
    assert.ok(root.innerHTML.indexOf('class="eco-bar"') < root.innerHTML.indexOf('class="site-header"'), `${page}: the bar comes before the header`);
    assert.ok(header, `${page}: still has the header`);
    const links = bar.querySelectorAll('li a');
    assert.deepEqual(links.map((a) => a.text.trim()), ['OpenTodo', 'Family', 'Read', 'Wall'], `${page}: the apps in order`);
    assert.equal(links[0].getAttribute('href'), home, `${page}: OpenTodo leads home`);
    assert.equal(links[1].getAttribute('href'), family, `${page}: Family leads to its site`);
    assert.equal(links[2].getAttribute('href'), 'https://read.open-todo.app', `${page}: Read leads to its site`);
    assert.equal(links[3].getAttribute('href'), 'https://wall.open-todo.app', `${page}: Wall leads to its site`);
    assert.deepEqual(links.map((a) => a.getAttribute('aria-current') ?? null), ['page', null, null, null], `${page}: OpenTodo is current`);
    assert.equal(bar.querySelector('.eco-bar-more')?.getAttribute('href'), '/ecosystem/', `${page}: links how they fit`);
  }
});
