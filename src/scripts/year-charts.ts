// Draws the charts of the year in numbers over the tables the post already holds.
import raw from '../content/blog/opentodo-2026-in-numbers/data.json';

type Key = 'prs' | 'bugs' | 'stars' | 'people' | 'releases';
/** app, issue number, title, day of the report counted from 10 October, hours open, reported by a user */
type Bug = [number, number, string, number, number, number];
const data = raw as unknown as { weeks: string[]; series: Record<Key, number[][]>; starDays: number[][]; bugs: Bug[] };

const APPS = ['OpenTodo', 'Family', 'Read'];
const REPOS = ['OpenTodo', 'OpenTodoFamily', 'OpenTodoRead'];
const START = '2026-10-10';
const LAST = 81;
const TICKS: [number, string][] = [[0, '10 Oct'], [22, '1 Nov'], [52, '1 Dec']];
/** Where the scroll stands, 0 to 1, and whether the part is held on the screen while it runs. */
type Reveal = (p: number, held: boolean) => void;
const HOLD = 0.9; // a held part is done after nine tenths; the last one is for touching the finished chart
const LEAD = 0.4; // and starts a little before it is held, so that no chart arrives empty
const isHeld = (pin: Element | null) => !!pin && !!pin.closest('.moves') && !pin.classList.contains('loose') && getComputedStyle(pin).getPropertyValue('--pins').trim() === '1';
const run = (pin: Element) => (pin.getBoundingClientRect().height - innerHeight) * HOLD + innerHeight * LEAD;
/** Scrolls to where a held part stands at `p`: the part does not move, only what it shows. */
const goTo = (pin: Element, p: number) => scrollTo({ top: scrollY + pin.getBoundingClientRect().top - innerHeight * LEAD + p * run(pin), behavior: 'instant' });
const figure = (name: string) => document.querySelector<HTMLElement>(`[data-yc="${name}"]`);
const fmt = (n: number) => n.toLocaleString('en-GB');
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const day = (iso: string, plus = 0, long = false) =>
  new Date(Date.parse(iso) + plus * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: long ? 'long' : 'short', timeZone: 'UTC' });
const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n));

function el<T extends keyof HTMLElementTagNameMap>(tag: T, props: Record<string, unknown> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[T] {
  const e = document.createElement(tag);
  Object.assign(e, props);
  e.append(...kids);
  return e;
}
function svg(tag: string, attrs: Record<string, string | number>, text?: string) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  return e;
}
function reading() {
  const value = el('b');
  const words = el('span');
  const box = el('p', { className: 'yc-read' }, value, words);
  return { box, set(v: string, w: string) { value.textContent = v; words.textContent = w; } };
}
/** The chart goes first; the table stays, closed, for whoever prefers it. */
function mount(fig: HTMLElement, ...kids: Node[]) {
  fig.querySelector('details')?.removeAttribute('open');
  fig.prepend(...kids);
}
function button(text: string, onclick: () => void) {
  return el('button', { type: 'button', className: 'yc-btn', textContent: text, onclick });
}
function legend(...notes: string[]) {
  return el('ul', { className: 'yc-legend' }, ...APPS.map((a, i) => {
    const dot = el('i');
    dot.style.background = `var(--c${i})`;
    return el('li', {}, dot, a);
  }), ...notes.map((n) => el('li', {}, n)));
}

function weeks(fig: HTMLElement) {
  const names: Record<Key, [string, string, string]> = {
    prs: ['Pull requests', 'pull requests merged', 'pull request merged'],
    bugs: ['Bugs fixed', 'reported bugs fixed', 'reported bug fixed'],
    stars: ['Stars', 'GitHub stars', 'GitHub star'],
    people: ['New contributors', 'people with a first merged pull request', 'person with a first merged pull request'],
    releases: ['Releases', 'releases', 'release'],
  };
  const KEYS = Object.keys(names) as Key[];
  const ENDS = [0.36, 0.52, 0.68, 0.84, 1]; // how far the scroll is when each count is done
  let key: Key = 'prs';
  let pinned: number | null = null;
  let shown = 13; // weeks drawn so far, while the page scrolls
  const total = (w: number) => sum(data.series[key].map((s) => s[w]));
  const name = (w: number) => (w === 0 ? '10 to 11 Oct' : w === 12 ? '28 to 30 Dec' : `${day(data.weeks[w])} to ${day(data.weeks[w], 6)}`);
  const out = reading();
  const tabs = el('div', { className: 'yc-tabs' });
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', 'What to count');
  const bars = el('div', { className: 'yc-bars' });
  bars.setAttribute('role', 'group');
  bars.setAttribute('aria-label', 'Week by week');
  const axis = el('div', { className: 'yc-axis' }, ...data.weeks.map((w, i) => el('span', {}, day(w, i ? 0 : 5))));
  axis.setAttribute('aria-hidden', 'true');
  const cols = data.weeks.map((_, w) => {
    const b = el('button', { type: 'button', className: 'yc-bar' }, el('span'), el('span'), el('span'));
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(w); });
    b.addEventListener('focus', () => show(w));
    b.addEventListener('click', () => { pinned = pinned === w ? null : w; show(pinned); });
    bars.append(b);
    return b;
  });
  bars.addEventListener('pointerleave', () => show(pinned));
  function show(w: number | null) {
    cols.forEach((b, i) => b.classList.toggle('on', i === w));
    const parts = data.series[key].map((s, a) => [APPS[a], w === null ? Math.round(s.reduce((t, v, i) => t + v * clamp(shown - i, 1), 0)) : s[w]] as const).filter(([, n]) => n);
    const n = sum(parts.map(([, v]) => v));
    out.set(fmt(n), names[key][n === 1 ? 2 : 1] + (w === null ? '' : `, ${name(w)}`) + (parts.length > 1 ? ` (${parts.map(([a, v]) => `${a} ${fmt(v)}`).join(', ')})` : ''));
  }
  function draw() {
    const max = Math.max(...cols.map((_, w) => total(w)));
    cols.forEach((b, w) => {
      let top = true;
      [2, 1, 0].forEach((app, i) => {
        const v = data.series[key][app][w];
        const s = b.children[i] as HTMLElement;
        s.style.cssText = `height:${(v / max) * 94 * clamp(shown - w, 1)}%;background:var(--c${app});${v ? '' : 'display:none'}`;
        s.className = v && top ? 'top' : '';
        if (v) top = false;
      });
      b.setAttribute('aria-label', `${name(w)}: ${total(w)} ${names[key][1]}`);
    });
    buttons.forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === key)));
    pinned = null;
    show(null);
  }
  const buttons = KEYS.map((k) => [k, button(names[k][0], () => {
    const pin = fig.closest('.yr-pin');
    if (pin && isHeld(pin)) goTo(pin, ENDS[KEYS.indexOf(k)] - 0.02);
    else { key = k; shown = 13; draw(); }
  })] as const);
  tabs.append(...buttons.map(([, b]) => b));
  mount(fig, tabs, out.box, bars, axis, legend());
  draw();
  const moment = fig.querySelector<HTMLElement>('.yc-moment');
  const MOMENTS: [number, string][] = [[0, '10 October: the first commit'], [3, 'Late October: a release every day or two'], [4.8, '7 November: OpenTodo 1.0'], [7, 'Late November: phone screens of their own'], [9.9, '14 December: Family'], [10.9, '21 December: Read'], [12.6, 'Today']];
  // The scroll goes from one count to the next; each grows week by week, then waits to be read.
  return (p: number, held: boolean) => {
    const k = held ? Math.max(0, ENDS.findIndex((end) => p <= end)) : 0;
    const from = held && k ? ENDS[k - 1] : 0, to = held ? ENDS[k] : 1;
    key = KEYS[k];
    shown = clamp((p - from) / (to - from) / (held ? 0.7 : 1), 1) * 13;
    draw();
    if (!moment) return;
    const totals = data.weeks.map((_, w) => total(w));
    moment.textContent = k === 0 ? [...MOMENTS].reverse().find(([w]) => shown >= w)?.[1] ?? '' : shown < 13 ? '' : `The most in one week: ${fmt(Math.max(...totals))}, ${name(totals.indexOf(Math.max(...totals)))}`;
  };
}

function stars(fig: HTMLElement) {
  let at = LAST;
  const total = (i: number) => sum(data.starDays.map((s) => s[i]));
  const out = reading();
  const chart = svg('svg', { height: 320, tabindex: 0, role: 'slider', 'aria-label': 'Stars, day by day', 'aria-valuemin': 0, 'aria-valuemax': LAST });
  const L = 44, H = 320;
  function draw() {
    const W = chart.clientWidth;
    const x = (i: number) => L + ((W - L - 8) * i) / LAST;
    const y = (v: number) => H - 28 - ((H - 58) * v) / 2400;
    chart.replaceChildren();
    for (const v of [0, 800, 1600, 2400]) chart.append(svg('line', { x1: L, x2: W, y1: y(v), y2: y(v), stroke: 'var(--border)' }), svg('text', { x: L - 8, y: y(v) + 4, 'text-anchor': 'end' }, fmt(v)));
    for (const [i, t] of TICKS) chart.append(svg('text', { x: x(i), y: H - 6 }, t));
    const line = Array.from({ length: at + 1 }, (_, i) => `${x(i)},${y(total(i))}`).join(' ');
    chart.append(svg('polygon', { points: `${x(0)},${y(0)} ${line} ${x(at)},${y(0)}`, fill: 'var(--c0)', opacity: 0.1 }), svg('polyline', { points: line, fill: 'none', stroke: 'var(--c0)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
    for (const [i, t, up] of [[28, 'OpenTodo 1.0', 46], [65, 'Family', 66], [72, 'Read', 34]] as const) {
      if (i > at) continue;
      const v = y(total(i));
      chart.append(svg('line', { x1: x(i), x2: x(i), y1: v - 6, y2: v - up, stroke: 'var(--muted)' }), svg('circle', { cx: x(i), cy: v, r: 4, fill: 'var(--bg)', stroke: 'var(--c0)', 'stroke-width': 2 }), svg('text', { x: x(i) - 5, y: v - up + 4, 'text-anchor': 'end', style: 'fill:var(--strong);font-weight:560' }, t));
    }
    chart.append(svg('line', { x1: x(at), x2: x(at), y1: 20, y2: H - 28, stroke: 'var(--strong)' }), svg('circle', { cx: x(at), cy: y(total(at)), r: 6, fill: 'var(--c0)', stroke: 'var(--bg)', 'stroke-width': 2 }));
    const fresh = total(at) - (at ? total(at - 1) : 0);
    out.set(fmt(total(at)), `stars on ${day(START, at, true)}, ${fresh} of them new that day`);
    window.dispatchEvent(new CustomEvent('year:stars', { detail: total(at) }));
    chart.setAttribute('aria-valuenow', String(at));
    chart.setAttribute('aria-valuetext', `${day(START, at, true)}: ${total(at)} stars`);
  }
  const point = (e: Event) => {
    const box = chart.getBoundingClientRect();
    at = clamp(Math.round((((e as PointerEvent).clientX - box.left - L) / (box.width - L - 8)) * LAST), LAST);
    draw();
  };
  chart.addEventListener('pointermove', point);
  chart.addEventListener('pointerdown', point);
  chart.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -7, PageUp: 7 }[(e as KeyboardEvent).key];
    if (by) { e.preventDefault(); at = clamp(at + by, LAST); draw(); }
  });
  mount(fig, out.box, chart, el('figcaption', {}, 'Slide along the line to read any day.'));
  new ResizeObserver(draw).observe(fig);
  return (p: number) => { at = Math.round(p * LAST); draw(); };
}

function bugs(fig: HTMLElement) {
  const list = data.bugs;
  const lo = Math.log(0.05), hi = Math.log(1500), L = 58;
  let current = Math.max(0, list.findIndex((b) => b[0] === 0 && b[1] === 3482));
  let spots: [number, number][] = [];
  // While the page scrolls, the dots fall into place in the order they were reported.
  const order = list.map((_, i) => i).sort((a, b) => list[a][3] - list[b][3]);
  const rank = list.map(() => 0);
  order.forEach((i, n) => { rank[i] = n; });
  const FALL = 30; // dots in the air at a time
  let landed = list.length + FALL;
  const span = (h: number) => (h < 1 ? `${Math.max(1, Math.round(h * 60))} minutes` : h < 48 ? `${+h.toFixed(h < 10 ? 1 : 0)} hours` : `${+(h / 24).toFixed(1)} days`);
  const out = reading();
  const range = el('input', { type: 'range', min: '0', max: '100', step: 'any' });
  range.value = String(((Math.log(24) - lo) / (hi - lo)) * 100);
  range.setAttribute('aria-label', 'Fixed within');
  const chart = svg('svg', { height: 370, tabindex: 0, role: 'group', 'aria-label': 'Fixed bugs. The left and right arrow keys go from one to the next.' });
  const detail = el('div', { className: 'yc-detail' });
  detail.setAttribute('aria-live', 'polite');
  function draw() {
    const W = chart.clientWidth, H = chart.clientHeight;
    const falling = landed < list.length + FALL;
    const x = (d: number) => L + 6 + ((W - L - 14) * d) / 82;
    const y = (h: number) => H - 30 - ((H - 44) * (Math.log(Math.max(h, 0.05)) - lo)) / (hi - lo);
    const limit = Math.exp(lo + ((hi - lo) * Number(range.value)) / 100);
    chart.replaceChildren();
    for (const [h, t] of [[1 / 6, '10 min'], [1, '1 hour'], [6, '6 hours'], [24, '1 day'], [168, '1 week'], [720, '1 month']] as const) chart.append(svg('line', { x1: L, x2: W, y1: y(h), y2: y(h), stroke: 'var(--border)' }), svg('text', { x: L - 8, y: y(h) + 4, 'text-anchor': 'end' }, t));
    for (const [i, t] of TICKS) chart.append(svg('text', { x: x(i), y: H - 6 }, t));
    spots = list.map((b) => [x(b[3]), y(b[4])]);
    const r = W < 600 ? 3.5 : 4.5;
    list.forEach((b, i) => {
      const k = clamp((landed - rank[i]) / FALL, 1);
      if (!k) return;
      const [cx, cy] = spots[i];
      chart.append(svg('circle', { cx, cy: cy * k * k, r: r + (1 - k) * 3, fill: `var(--c${b[0]})`, opacity: falling || b[4] <= limit ? 0.85 : 0.2 }));
    });
    if (falling) {
      const n = Math.round(clamp(landed, list.length));
      out.set(fmt(n), n ? `${n === 1 ? 'bug' : 'bugs'} reported by ${day(START, Math.floor(list[order[n - 1]][3]), true)}, and fixed` : 'bugs');
      return;
    }
    chart.append(svg('line', { x1: L, x2: W, y1: y(limit), y2: y(limit), stroke: 'var(--strong)', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }), svg('circle', { cx: spots[current][0], cy: spots[current][1], r: r + 4, fill: 'none', stroke: 'var(--strong)', 'stroke-width': 2 }));
    const n = list.filter((b) => b[4] <= limit).length;
    out.set(`${Math.round((n / list.length) * 100)}%`, `fixed within ${span(limit)}: ${n} of ${list.length}. Move the slider to change the time.`);
    range.setAttribute('aria-valuetext', span(limit));
  }
  function pick(i: number) {
    current = i;
    const b = list[i];
    detail.replaceChildren(
      el('a', { href: `https://github.com/OpenTodoApp/${REPOS[b[0]]}/issues/${b[1]}`, textContent: b[2] }),
      el('p', { textContent: `${APPS[b[0]]} #${b[1]}, reported ${day(START, Math.floor(b[3]), true)} by ${b[5] ? 'someone who uses it' : 'me or a bot'}, fixed after ${span(b[4])}` }),
    );
    draw();
  }
  const point = (e: Event) => {
    const box = chart.getBoundingClientRect();
    const px = (e as PointerEvent).clientX - box.left, py = (e as PointerEvent).clientY - box.top;
    let best = -1, near = 900;
    spots.forEach(([sx, sy], i) => { const d = (sx - px) ** 2 + (sy - py) ** 2; if (d < near) { near = d; best = i; } });
    if (best >= 0 && best !== current) pick(best);
  };
  chart.addEventListener('pointermove', point);
  chart.addEventListener('pointerdown', point);
  chart.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[(e as KeyboardEvent).key];
    if (by) { e.preventDefault(); pick((current + by + list.length) % list.length); }
  });
  range.addEventListener('input', () => { landed = list.length + FALL; draw(); });
  mount(fig, out.box, range, chart, legend('Left to right, the day it was reported. Bottom to top, how long it stayed open. Touch a dot to see which bug it was.'), detail);
  pick(current);
  new ResizeObserver(draw).observe(fig);
  // First every bug, then the time it took: the line climbs from ten minutes to a day.
  const at = (h: number) => ((Math.log(h) - lo) / (hi - lo)) * 100;
  return (p: number) => {
    landed = clamp(p / 0.6, 1) * (list.length + FALL);
    range.value = String(at(1 / 6) + (at(24) - at(1 / 6)) * clamp((p - 0.6) / 0.4, 1));
    draw();
  };
}

function people(fig: HTMLElement) {
  const names = [...fig.querySelectorAll<HTMLAnchorElement>('[data-first]')];
  const out = reading();
  const range = el('input', { type: 'range', min: '0', max: String(LAST), value: String(LAST) });
  range.setAttribute('aria-label', 'Contributors up to the day');
  const days = names.map((a) => Math.round((Date.parse(a.dataset.first ?? START) - Date.parse(START)) / 864e5));
  let timer = 0;
  function draw() {
    const d = Number(range.value);
    names.forEach((a, i) => a.classList.toggle('off', days[i] > d));
    const n = days.filter((x) => x <= d).length;
    const until = day(START, d, true);
    out.set(String(n), `${n === 1 ? 'contributor' : 'contributors'} by ${until}`);
    range.setAttribute('aria-valuetext', `${until}: ${n}`);
  }
  const play = button('Replay', () => {
    clearInterval(timer);
    range.value = '0';
    draw();
    timer = window.setInterval(() => {
      range.value = String(Number(range.value) + 1);
      draw();
      if (Number(range.value) >= LAST) clearInterval(timer);
    }, 80);
  });
  range.addEventListener('input', () => { clearInterval(timer); draw(); });
  mount(fig, el('div', { className: 'yc-play' }, play, range), out.box);
  draw();
  // One name after the other, however many came on the same day of the calendar.
  return (p: number) => {
    clearInterval(timer);
    const n = Math.round(p * names.length);
    range.value = String(p >= 1 ? LAST : n ? days[n - 1] : 0);
    draw();
  };
}

/** "Today" in one language after the other, large, over the list that holds them all. */
function languages(box: HTMLElement): Reveal {
  const list = [...document.querySelectorAll<HTMLElement>('.yr-lang li')].map((li) => [...li.children] as HTMLElement[]);
  const word = el('b'), what = el('p');
  const said = el('p', { className: 'yr-said' }, ...list.map(([w]) => { const s = el('span', {}, w.textContent ?? ''); s.lang = w.lang; return s; }));
  box.append(word, what, said);
  let shown = -1;
  return (p) => {
    const i = clamp(Math.floor(p * list.length), list.length - 1);
    if (i === shown) return;
    const up = i > shown ? 1 : -1;
    shown = i;
    const [w, name, date] = list[i];
    word.textContent = w.textContent;
    word.lang = w.lang;
    what.replaceChildren(el('bdi', {}, name.textContent ?? ''), `, ${date.textContent}`);
    word.animate([{ opacity: 0, transform: `translateY(${up * 0.35}em) scale(0.9)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' });
    [...said.children].forEach((s, n) => s.classList.toggle('on', n <= i));
  };
}

// ---------------------------------------------------------------- the scroll tells the story
// Off for people who ask for less motion, and pinning off on windows too low for a chart.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.querySelector<HTMLElement>('.yr');
interface Part { box: Element; pin: Element | null; reveal: Reveal; last: number }
const parts: Part[] = [];

for (const [name, chart] of Object.entries({ weeks, stars, bugs, people })) {
  const fig = figure(name);
  const reveal = fig && chart(fig);
  if (!fig || !reveal || calm) continue;
  parts.push({ box: fig, pin: fig.closest('.yr-pin'), reveal, last: -1 });
}
const word = document.querySelector<HTMLElement>('.yr-word');
if (word && !calm) parts.push({ box: word, pin: word.closest('.yr-pin'), reveal: languages(word), last: -1 });

/** The night sky: one point for each star on GitHub, in three depths, lit up to the day being read. */
function sky(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const count = sum(data.starDays.map((s) => s[LAST]));
  let seed = 82;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const list = Array.from({ length: count }, () => {
    const depth = rnd() ** 2;
    return { x: rnd(), y: rnd(), depth, r: 0.45 + depth * 1.25, light: 0.35 + rnd() * 0.6, green: rnd() < 0.08 };
  });
  let lit = count, day = count, W = 0, H = 0;
  const chart = document.querySelector('.yr-stars');
  const css = getComputedStyle(canvas);
  const white = css.getPropertyValue('--ot-text').trim() || '#fff', green = css.getPropertyValue('--ot-accent-text').trim() || '#4fd6a2';
  function draw() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    if (canvas.clientWidth !== W || canvas.clientHeight !== H) {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * ratio; canvas.height = H * ratio;
    }
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx!.clearRect(0, 0, W, H);
    const top = calm || !root ? 0 : -root.getBoundingClientRect().top;
    // The whole sky over the title, none where the story starts, then one by one with the chart.
    const ahead = chart ? chart.getBoundingClientRect().top : 0;
    const before = !calm && ahead > H * LEAD;
    lit = before ? Math.round(count * clamp(1 - top / (H * 1.1), 1)) : day;
    // Quieter behind long texts.
    const dim = before || !chart || chart.getBoundingClientRect().bottom > H * 0.4 ? 1 : 0.5;
    list.forEach((s, i) => {
      if (i >= lit) return;
      const y = (((s.y * H - top * (0.03 + s.depth * 0.22)) % H) + H) % H;
      const fresh = !before && lit < count && i > lit - 60;
      ctx!.globalAlpha = fresh ? 1 : s.light * dim;
      ctx!.fillStyle = fresh || s.green ? green : white;
      ctx!.beginPath();
      ctx!.arc(s.x * W, y, fresh ? s.r + 1 : s.r, 0, 7);
      ctx!.fill();
    });
  }
  window.addEventListener('year:stars', (e) => { day = (e as CustomEvent<number>).detail; draw(); });
  window.addEventListener('resize', draw);
  draw();
  return draw;
}
const canvas = document.querySelector<HTMLCanvasElement>('.yr-sky');
const drawSky = canvas ? sky(canvas) : () => {};

if (root && !calm) {
  root.classList.add('moves');
  // The opening words light up one by one.
  const story = root.querySelector<HTMLElement>('.yr-story p');
  if (story) {
    const words = (story.textContent ?? '').split(/\s+/).filter(Boolean).map((w) => el('span', {}, `${w} `));
    story.replaceChildren(...words);
    parts.push({ box: story, pin: null, last: -1, reveal: (p) => words.forEach((w, i) => w.classList.toggle('on', i < p * words.length)) });
  }
  // The community apps go sideways while the page goes down; a swipe or the keyboard still moves them.
  const rail = root.querySelector<HTMLElement>('.yr-rail');
  if (rail) parts.push({ box: rail, pin: rail.closest('.yr-pin'), last: -1, reveal: (p, held) => { if (held) rail.scrollLeft = p * (rail.scrollWidth - rail.clientWidth); } });
  const layers = [...root.querySelectorAll<HTMLElement>('[data-depth]')];
  const progress = root.querySelector<HTMLElement>('.yr-progress');
  let waiting = false;
  const frame = () => {
    waiting = false;
    const vh = innerHeight;
    for (const part of parts) {
      const held = isHeld(part.pin);
      // A chart that is not held draws itself once and then stays as the reader leaves it.
      if (!held && part.pin && part.last >= 1) continue;
      const box = (held && part.pin ? part.pin : part.box).getBoundingClientRect();
      const start = vh * 0.85, end = Math.min(vh * 0.25, vh * 0.9 - box.height);
      const p = clamp(held && part.pin ? (vh * LEAD - box.top) / run(part.pin) : (start - box.top) / (start - end), 1);
      if (p === part.last) continue;
      part.last = p;
      part.reveal(p, held);
    }
    for (const l of layers) {
      const box = (l.parentElement ?? l).getBoundingClientRect();
      if (box.bottom > -200 && box.top < vh + 200) l.style.transform = `translate3d(0, ${(l.dataset.from === 'end' ? Math.max(0, box.bottom - vh) : box.top) * -Number(l.dataset.depth)}px, 0)`;
    }
    const all = root.getBoundingClientRect();
    if (progress) progress.style.transform = `scaleX(${clamp(-all.top / (all.height - vh), 1)})`;
    if (all.bottom > 0) drawSky();
  };
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', ask, { passive: true });
  // A part taller than the window is not held: it would hide its own end.
  const fit = () => {
    root.querySelectorAll('.yr-pin').forEach((pin) => {
      pin.classList.remove('loose');
      const stage = pin.querySelector('.yr-stage');
      if (!stage?.firstElementChild || !stage.lastElementChild) return;
      const height = stage.lastElementChild.getBoundingClientRect().bottom - stage.firstElementChild.getBoundingClientRect().top;
      pin.classList.toggle('loose', height > stage.clientHeight);
    });
    ask();
  };
  addEventListener('resize', fit);
  document.fonts?.ready.then(fit);
  fit();
  frame();
  // Plain pieces rise into place as they arrive.
  const seenOnce = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seenOnce.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  root.querySelectorAll('.yr-lang li, .yr-text > *, .yr-end .yr-rise').forEach((e) => { e.classList.add('rise'); seenOnce.observe(e); });
}

// ---------------------------------------------------------------- sharing: plain links, filled with the chosen text
const share = document.querySelector<HTMLElement>('[data-share]');
if (share) {
  const url = share.dataset.share ?? '';
  const links = [...share.querySelectorAll<HTMLAnchorElement>('a[data-to]')];
  const fill = () => {
    const text = share.querySelector<HTMLInputElement>('input:checked')?.value ?? '';
    const t = encodeURIComponent(text), u = encodeURIComponent(url), both = encodeURIComponent(`${text} ${url}`);
    const to: Record<string, string> = { x: `https://x.com/intent/post?text=${t}&url=${u}`, bluesky: `https://bsky.app/intent/compose?text=${both}`, reddit: `https://www.reddit.com/submit?title=${t}&url=${u}`, whatsapp: `https://wa.me/?text=${both}`, email: `mailto:?subject=${encodeURIComponent('OpenTodo’s first year')}&body=${both}` };
    links.forEach((a) => { a.href = to[a.dataset.to ?? ''] ?? a.href; });
  };
  share.addEventListener('change', fill);
  fill();
  const copy = share.querySelector<HTMLButtonElement>('button');
  if (copy) {
    const label = copy.querySelector('span') ?? copy;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const text = share.querySelector<HTMLInputElement>('input:checked')?.value ?? '';
      try { await navigator.clipboard.writeText(`${text} ${url}`); label.textContent = 'Copied'; } catch { label.textContent = 'Copy did not work'; }
      setTimeout(() => { label.textContent = 'Copy text and link'; }, 2500);
    });
  }
}
