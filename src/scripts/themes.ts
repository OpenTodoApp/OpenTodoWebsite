// The theme pages' script (theme-library D4): the instance address, Open in, Copy
// theme and the Light and Dark switch. Pages work without it: every preview and
// Download link is in the markup.
import { originOf } from './origin.mjs';

const KEY = 'ot.instance';

function stored(): string | null {
  try { return originOf(localStorage.getItem(KEY) ?? ''); } catch { return null; }
}
function store(origin: string) {
  try { localStorage.setItem(KEY, origin); } catch { /* private mode: this page still opens it */ }
}

/** `#from=<origin>` from the app's Browse themes link: kept, then removed from the address. */
function takeFrom() {
  const m = /(?:^#|&)from=([^&]*)/.exec(location.hash);
  if (!m) return;
  let value = '';
  try { value = decodeURIComponent(m[1]); } catch { /* not an address */ }
  const origin = originOf(value);
  if (origin) store(origin);
  history.replaceState(history.state, '', location.pathname + location.search);
}

function actions(root: HTMLElement) {
  const payload = root.dataset.payload!;
  const open = root.querySelector<HTMLAnchorElement>('[data-open-in]')!;
  const host = open.querySelector<HTMLElement>('[data-host]')!;
  const change = root.querySelector<HTMLButtonElement>('[data-change-address]')!;
  const form = root.querySelector<HTMLFormElement>('[data-address]')!;
  const input = form.querySelector('input')!;
  const copy = root.querySelector<HTMLButtonElement>('[data-copy-theme]')!;
  const target = (origin: string) => `${origin}/theme#t=${payload}`;
  const show = () => {
    const origin = stored();
    open.hidden = false;
    change.hidden = !origin;
    if (origin) { open.href = target(origin); host.textContent = `Open in ${new URL(origin).host}`; } else { open.href = '#instance'; host.textContent = 'Open in your OpenTodo'; }
  };
  const ask = () => { form.hidden = false; input.value = stored() ?? ''; input.focus(); };
  open.addEventListener('click', (e) => { if (!stored()) { e.preventDefault(); ask(); } });
  open.addEventListener('keydown', (e) => { if (e.key === ' ' && !stored()) { e.preventDefault(); ask(); } });
  change.addEventListener('click', ask);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const origin = originOf(input.value);
    input.setCustomValidity(origin ? '' : 'Enter the address of your OpenTodo, such as todo.example.org');
    if (!origin) { input.reportValidity(); return; }
    store(origin);
    form.hidden = true;
    show();
    location.assign(target(origin));
  });
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const label = copy.querySelector<HTMLElement>('[data-label]')!;
    try {
      await navigator.clipboard.writeText(`${location.origin}${location.pathname}#t=${payload}`);
      label.textContent = 'Copied';
    } catch {
      label.textContent = 'Copy failed';
    }
    setTimeout(() => { label.textContent = 'Copy theme'; }, 2000);
  });
  show();
}

function sides(root: HTMLElement) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-side-button]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-side]')];
  const pick = (side: string) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.sideButton === side));
    for (const p of panels) p.hidden = p.dataset.side !== side;
  };
  root.querySelector<HTMLElement>('[data-side-switch]')!.hidden = false;
  for (const c of root.querySelectorAll<HTMLElement>('figcaption')) c.hidden = true;
  for (const b of buttons) b.addEventListener('click', () => pick(b.dataset.sideButton!));
  pick(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

takeFrom();
for (const el of document.querySelectorAll<HTMLElement>('[data-theme-actions]')) actions(el);
for (const el of document.querySelectorAll<HTMLElement>('[data-theme-sides]')) sides(el);
