// The recorder (blog-video, academy D6): screenshots, clips, posters and captions of a real
// OpenTodo server of the pinned release, with an example account, never from a mock-up.
// scripts/record-post.mjs and scripts/record-academy.mjs are its two entry points.
//
// A scene module exports `seed(api, ctx)` (example data through the REST API) and
// `scenes(tools)` (the pictures). The tools:
//   shot(name, { alt })             a light and a dark screenshot of the page as it is now
//   clip(name, run, { maxSeconds }) a clip of `run({ page, step, cut })`; every `step(text, fn)` is
//                                   one caption cue, timed from the recording itself, and
//                                   `cut(fn)` leaves a wait (a model answering) out of the clip
//   video(file, run, { trim })      the older, uncaptioned post video (record-post only)
//   page, base, api, day(offset)    the page, the server, the REST client, and a date
//                                   counted from the recorder's fixed clock
// Needs ffmpeg for clips. Set CHROMIUM_PATH to use a browser other than Playwright's.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

export const OWNER = { name: 'Sam', email: 'sam@example.com', password: 'a long example passphrase' };
export const LAPTOP = { width: 1280, height: 800 };
export const PHONE = { width: 390, height: 844 };
// Every optional feature of a workspace (the app's scripts/lib/features.mjs).
export const ALL_FEATURES = Object.freeze({
  notes: true, calendar: true, habits: true, 'time-tracking': true, focus: true, routines: true, reviews: true, locations: true,
});
/** The fixed clock (academy D6): every recording of a release shows the same day and time. It
 *  lies after any real recording date, so the browser's changes always win over the seeded ones. */
export const CLOCK = new Date('2031-03-03T09:30:00Z');
/** Caption cues (academy D6): at most two lines of 42 characters, each shown at least 1.2 s. */
export const CUE = { lineLength: 42, lines: 2, minSeconds: 1.2 };

export const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const pad = (n, w = 2) => String(n).padStart(w, '0');

/** The pinned release from bundle.json, without its "v". */
export function pinnedRelease(root = process.cwd()) {
  return JSON.parse(fs.readFileSync(path.join(root, 'bundle.json'), 'utf8')).version.replace(/^v/, '');
}

/** A date as YYYY-MM-DD, `offset` days after the fixed clock. */
export function day(offset = 0, from = CLOCK) {
  const d = new Date(from.getTime() + offset * 86400000);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/**
 * The WebM (VP9) twin of a clip (academy D6): browsers without H.264, such as many Chromium
 * builds on Linux, play this one; the page offers both and the browser picks.
 */
export function encodeWebm(mp4, out) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp4, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '40', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '4', out]);
}

/** Wraps a caption into lines of at most CUE.lineLength characters; null when it needs more than CUE.lines. */
export function wrapCue(text) {
  const lines = [''];
  for (const word of text.trim().split(/\s+/)) {
    const cur = lines[lines.length - 1];
    if (!cur) lines[lines.length - 1] = word;
    else if (`${cur} ${word}`.length <= CUE.lineLength) lines[lines.length - 1] = `${cur} ${word}`;
    else lines.push(word);
  }
  return lines.length <= CUE.lines && lines.every((l) => l.length <= CUE.lineLength) ? lines : null;
}

const stamp = (s) => {
  const ms = Math.round(s * 1000);
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)}.${pad(ms % 1000, 3)}`;
};

/**
 * Turns timed steps into caption cues. Each step's cue lasts until the next step starts (the last
 * one until the clip ends), and never less than CUE.minSeconds. Throws, naming the step, when a
 * text does not fit two lines or a step is too short to read.
 */
export function cuesFrom(steps, duration) {
  return steps.map((s, i) => {
    const lines = wrapCue(s.text);
    if (!lines) throw new Error(`caption step "${s.text}" (${s.text.length} characters) does not fit ${CUE.lines} lines of ${CUE.lineLength}`);
    const end = i + 1 < steps.length ? steps[i + 1].start : Math.max(duration, s.start + CUE.minSeconds);
    if (end - s.start < CUE.minSeconds - 0.001) throw new Error(`caption step "${s.text}" is shown for ${(end - s.start).toFixed(2)} s; pause so it lasts at least ${CUE.minSeconds} s`);
    return { start: Math.max(0, s.start), end, lines };
  });
}

/** A WebVTT file of the cues. */
export function webvtt(cues) {
  return `WEBVTT\n\n${cues.map((c, i) => `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.lines.join('\n')}`).join('\n\n')}\n`;
}

/** The transcript of a clip: its cues as sentences. */
export const transcriptOf = (cues) => cues.map((c) => c.lines.join(' ').replace(/([^.!?])$/, '$1.')).join(' ');

// Shown in recordings only (academy D6): the pointer, a ripple on click, and the keys pressed
// with a modifier or a named key. Injected into the recording context; never shipped.
const OVERLAY = `(() => {
  if (window.top !== window) return;
  const css = '.ot-rec-pointer{position:fixed;z-index:2147483647;width:22px;height:22px;margin:-3px 0 0 -3px;pointer-events:none;transition:transform .05s}'
    + '.ot-rec-ripple{position:fixed;z-index:2147483646;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid rgba(37,99,235,.7);pointer-events:none;animation:ot-rec-r .5s ease-out forwards}'
    + '@keyframes ot-rec-r{from{transform:scale(.4);opacity:1}to{transform:scale(1.3);opacity:0}}'
    + '.ot-rec-keys{position:fixed;z-index:2147483647;right:20px;bottom:20px;padding:8px 14px;border-radius:10px;background:rgba(17,24,39,.88);color:#fff;font:600 18px/1.2 system-ui,sans-serif;pointer-events:none;opacity:0;transition:opacity .2s}';
  const add = () => {
    const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
    const p = document.createElement('div'); p.className = 'ot-rec-pointer';
    p.innerHTML = '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2l15 9-6.5 1.6L8.6 19z" fill="#111827" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    const k = document.createElement('div'); k.className = 'ot-rec-keys';
    document.body.append(p, k);
    let hide;
    addEventListener('mousemove', (e) => { p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px'; }, true);
    addEventListener('mousedown', (e) => { const r = document.createElement('div'); r.className = 'ot-rec-ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; document.body.appendChild(r); setTimeout(() => r.remove(), 600); }, true);
    // Keys that mean an action on their own; Space and Backspace are typing, shown only with a modifier.
    const named = { Enter: 'Enter', Escape: 'Esc', Tab: 'Tab', ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right' };
    addEventListener('keydown', (e) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      // Typed text is not shown; a shortcut (a modifier held) or a named key is. A clip about the
      // keyboard sets window.__otAllKeys, and then single keys show too (j, k, c, ?).
      const mods = [e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.metaKey && 'Cmd', e.shiftKey && !(e.key.length === 1 && !/[a-z]/i.test(e.key)) && 'Shift'].filter(Boolean);
      const key = named[e.key] || (e.key === ' ' ? 'Space' : e.key.length === 1 ? (window.__otAllKeys && !mods.length ? e.key : e.key.toUpperCase()) : e.key);
      const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '') || document.activeElement?.isContentEditable;
      if (!mods.length && !named[e.key] && !(window.__otAllKeys && !typing && e.key.length === 1)) return;
      k.textContent = [...mods, key].join(' + ');
      k.style.opacity = '1'; clearTimeout(hide); hide = setTimeout(() => { k.style.opacity = '0'; }, 1100);
    }, true);
  };
  if (document.body) add(); else addEventListener('DOMContentLoaded', add);
})();`;

/**
 * Creates a recorder for one entry against the server at `base`.
 * - `images`: where screenshots go (WebP), `media`: where clips, posters and captions go.
 * - `manifest`: the media manifest to write, or null (posts keep none).
 * - `requireRelease`: refuse a server whose version is not the pin (academy entries).
 * - `clock`: install the fixed clock (academy entries).
 */
export async function createRecorder({ base, images, media, manifest = null, requireRelease = false, clock = false, root = process.cwd() }) {
  base = base.replace(/\/$/, '');
  const origin = new URL(base).origin;
  let cookie = '';
  async function api(method, url, body) {
    const res = await fetch(base + url, {
      method,
      headers: { Origin: origin, ...(cookie && { Cookie: cookie }), ...(body !== undefined && { 'Content-Type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const session = (res.headers.getSetCookie?.() ?? []).find((c) => c.startsWith('opentodo_session='));
    if (session) cookie = session.split(';')[0];
    const text = await res.text();
    if (!res.ok) throw new Error(`${method} ${url} -> ${res.status} ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : null;
  }

  const status = await api('GET', '/api/v1/auth/status');
  if (status.setupRequired) await api('POST', '/api/v1/auth/register', OWNER);
  else await api('POST', '/api/v1/auth/login', { email: OWNER.email, password: OWNER.password });
  // Since 1.21 the server names its version only to a signed-in request, so read it after signing in.
  const version = String((await api('GET', '/api/v1/auth/status')).version ?? '').replace(/^v/, '');
  const pin = pinnedRelease(root);
  if (requireRelease && version !== pin) throw new Error(`the server at ${base} runs OpenTodo ${version || 'of unknown version'}, but bundle.json pins ${pin}: start the pinned release on a fresh data folder`);

  const { chromium } = await import('@playwright/test');
  const sharp = (await import('sharp')).default;
  // A fake microphone (a steady tone) for the voice-note scenes; no scene hears a real one.
  const fakeMic = ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'];
  const browser = await chromium.launch({ args: fakeMic, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  const [cookieName, cookieValue] = cookie.split('=');
  // The fixed clock: CLOCK, or for a scene that exports `clock = 'server'` the server's own time when
  // its recording starts (partners and cheers are dated by the server, which a browser clock can't move).
  let clockAt = CLOCK;
  const context = async ({ phone = false, ...opts } = {}) => {
    const ctx = await browser.newContext({ viewport: phone ? PHONE : LAPTOP, deviceScaleFactor: phone ? 3 : 2, isMobile: phone, hasTouch: phone, colorScheme: 'light', timezoneId: 'Europe/London', locale: 'en-GB', ...opts });
    await ctx.grantPermissions(['microphone'], { origin: base });
    if (clock) await ctx.clock.install({ time: clockAt });
    await ctx.addCookies([{ name: cookieName, value: cookieValue, domain: new URL(base).hostname, path: '/' }]);
    return ctx;
  };
  fs.mkdirSync(images, { recursive: true });
  fs.mkdirSync(media, { recursive: true });
  const files = [];
  const note = (entry) => { files.push(entry); console.log(`  ${entry.name} (${Math.round(entry.bytes / 1024)} KB)`); };

  /** Runs the scene module with the tools, then writes the manifest. */
  async function record(scene, { phone = false } = {}) {
    clockAt = scene.clock === 'server' ? new Date() : CLOCK;
    const ctx = await context({ phone });
    const page = await ctx.newPage();
    try {
      // Since 1.22 a new account starts with the core features only and a full-page setup on its
      // first visit (simple-core, full-page-setup). Scenes show the features they teach, so every
      // feature is turned on and the setup marked done, unless the scene exports firstRun = true
      // to show what a brand new account sees.
      if (scene.firstRun !== true) {
        const { workspaces } = await api('GET', '/api/v1/workspaces');
        const ws = workspaces.find((w) => w.default);
        if (ws) await api('PATCH', `/api/v1/workspaces/${encodeURIComponent(ws.id)}`, { features: ALL_FEATURES });
        const ts = Date.now();
        await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [['first_run', 'done'], ['welcome', 'seen']].map(([field, value], i) => (
          { id: `recorder-first-run-${ts}-${i}`, entity: 'user_prefs', entityId: 'me', field, value, ts: ts + i, device: 'recorder' })) });
      }
      if (scene.seed) await scene.seed(api, { day });

      const shot = async (name, { alt, light = true, ...opts } = {}) => {
        if (requireRelease && !alt) throw new Error(`shot "${name}" has no alt text`);
        const out = [];
        for (const scheme of light ? ['light', 'dark'] : ['dark']) {
          await page.emulateMedia({ colorScheme: scheme });
          await page.waitForTimeout(250);
          const file = path.join(images, requireRelease ? `${name}-${scheme}.webp` : `${name}.webp`);
          await sharp(await page.screenshot(opts)).webp({ quality: 82 }).toFile(file);
          out.push(file);
          if (!requireRelease) break;
        }
        await page.emulateMedia({ colorScheme: 'light' });
        for (const file of out) note({ name: path.basename(file), kind: 'screenshot', bytes: fs.statSync(file).size, sha256: sha256(file), alt });
      };

      // `cuts` are [start, end] seconds of the trimmed recording to leave out (a wait for a model).
      const encode = (dir, out, trim, cuts = []) => {
        const [webm] = fs.readdirSync(dir).filter((f) => f.endsWith('.webm'));
        const keep = cuts.length ? ['-vf', `select='not(${cuts.map(([a, b]) => `between(t,${a.toFixed(2)},${b.toFixed(2)})`).join('+')})',setpts=N/FRAME_RATE/TB`] : [];
        execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(trim), '-i', path.join(dir, webm), ...keep, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
        return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString().trim());
      };
      // The poster is the frame at `at` seconds, or the last one.
      const poster = async (dir, video, out, at) => {
        execFileSync('ffmpeg', ['-v', 'error', '-y', ...(at === undefined ? ['-sseof', '-0.5'] : ['-ss', String(at)]), '-i', video, '-frames:v', '1', path.join(dir, 'poster.png')]);
        await sharp(path.join(dir, 'poster.png')).resize({ width: 1280, withoutEnlargement: true }).jpeg({ quality: 70, mozjpeg: true }).toFile(out);
      };

      /** A captioned clip (academy D6). */
      // The poster shows the clip's turning point: by default the end of the step before the last
      // (the chips, the reminder in the corner), or the end of the step whose number `poster` names.
      const clip = async (name, run, { maxSeconds = 20, phone: clipPhone = phone, poster: posterStep, allKeys = false } = {}) => {
        const dir = fs.mkdtempSync(path.join(media, '.clip-'));
        try {
          const vctx = await context({ phone: clipPhone, deviceScaleFactor: 1, recordVideo: { dir, size: clipPhone ? PHONE : LAPTOP } });
          if (allKeys) await vctx.addInitScript(() => { window.__otAllKeys = true; });
          await vctx.addInitScript(OVERLAY);
          const started = Date.now();
          const vpage = await vctx.newPage();
          const steps = [];
          const waits = [];
          // A step stays on screen long enough to read its caption: at least CUE.minSeconds, and
          // about 15 characters a second for longer ones, whatever the action took.
          const step = async (text, fn) => {
            const at = Date.now();
            steps.push({ text, start: (at - started) / 1000 });
            if (fn) await fn();
            const read = Math.max(CUE.minSeconds + 0.3, text.length / 15) * 1000;
            await vpage.waitForTimeout(Math.max(600, read - (Date.now() - at)));
          };
          // A wait the viewer does not need to watch (a model answering): it is cut from the clip,
          // and the caption of the step it belongs to should say so, e.g. "(waiting cut)".
          const cut = async (fn) => {
            const a = (Date.now() - started) / 1000;
            await fn();
            waits.push([a + 0.3, (Date.now() - started) / 1000 - 0.3]);
          };
          await run({ page: vpage, step, cut, base });
          await vpage.waitForTimeout(900);
          await vctx.close();
          if (!steps.length) throw new Error(`clip "${name}" names no steps, so it would have no captions`);
          const trim = Math.max(0, steps[0].start - 0.4);
          const video = path.join(media, `${name}.mp4`);
          const cuts = waits.map(([a, b]) => [a - trim, b - trim]).filter(([a, b]) => b > a);
          const duration = encode(dir, video, trim, cuts);
          if (duration > maxSeconds + 0.05) throw new Error(`clip "${name}" lasts ${duration.toFixed(1)} s, more than ${maxSeconds} s`);
          // Step times move earlier by the waits cut before them.
          const shift = (t) => t - cuts.reduce((n, [a, b]) => n + (t > a ? Math.min(t, b) - a : 0), 0);
          const cues = cuesFrom(steps.map((s) => ({ ...s, start: shift(s.start - trim) })), duration);
          const vtt = path.join(media, `${name}.en.vtt`);
          fs.writeFileSync(vtt, webvtt(cues));
          const webm = path.join(media, `${name}.webm`);
          encodeWebm(video, webm);
          const posterFile = path.join(media, `${name}-poster.jpg`);
          const turn = cues[(posterStep ?? Math.max(1, cues.length - 1)) - 1] ?? cues.at(-1);
          await poster(dir, video, posterFile, Math.max(0, turn.end - 0.3));
          note({ name: path.basename(video), kind: 'clip', bytes: fs.statSync(video).size, sha256: sha256(video), duration: Math.round(duration * 10) / 10, phone: clipPhone || undefined, cues: cues.map((c) => ({ start: Math.round(c.start * 100) / 100, end: Math.round(c.end * 100) / 100, text: c.lines.join(' ') })), transcript: transcriptOf(cues) });
          note({ name: path.basename(posterFile), kind: 'poster', bytes: fs.statSync(posterFile).size, sha256: sha256(posterFile) });
          note({ name: path.basename(vtt), kind: 'captions', bytes: fs.statSync(vtt).size, sha256: sha256(vtt) });
          note({ name: path.basename(webm), kind: 'webm', bytes: fs.statSync(webm).size, sha256: sha256(webm) });
        } finally {
          fs.rmSync(dir, { recursive: true, force: true });
        }
      };

      /** The older post video: no captions, `trim` seconds cut from the start. */
      const video = async (file, run, opts = {}) => {
        const dir = fs.mkdtempSync(path.join(media, '.video-'));
        try {
          const vctx = await context({ deviceScaleFactor: 1, recordVideo: { dir, size: LAPTOP } });
          const vpage = await vctx.newPage();
          const started = Date.now();
          await run(vpage, base);
          await vctx.close();
          if (Date.now() - started > 30000) throw new Error(`${file}: the video is longer than 30 s`);
          const out = path.join(media, `${file}.mp4`);
          encode(dir, out, opts.trim ?? 0);
          await poster(dir, out, path.join(media, `${file}-poster.jpg`));
          note({ name: `${file}.mp4`, kind: 'clip', bytes: fs.statSync(out).size, sha256: sha256(out) });
        } finally {
          fs.rmSync(dir, { recursive: true, force: true });
        }
      };

      await scene.scenes({ page, shot, clip, video, base, api, day });
    } finally {
      await ctx.close();
    }
    if (manifest) {
      const previous = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, 'utf8')) : { files: [] };
      const before = new Map(previous.files.map((f) => [f.name, f.sha256]));
      const changed = files.filter((f) => before.get(f.name) !== f.sha256).map((f) => f.name);
      const recordedOn = previous.release === pin && !changed.length ? previous.recordedOn : new Date().toISOString().slice(0, 10);
      fs.mkdirSync(path.dirname(manifest), { recursive: true });
      fs.writeFileSync(manifest, `${JSON.stringify({ release: pin, recordedOn, files }, null, 2)}\n`);
      console.log(changed.length ? `  changed: ${changed.join(', ')}` : '  no file changed');
    }
    return files;
  }

  return { api, record, version, close: () => browser.close() };
}
