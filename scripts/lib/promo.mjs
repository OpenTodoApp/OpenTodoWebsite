// A promo video (blog-video): real screens on drawn devices, with a camera, a finger and headlines.
// The scene drives real apps and every step is captured as a screenshot of every device in view;
// afterwards a stage page plays those screenshots back frame by frame, so the video is the same
// however slow the computer is. Waits are shortened, nothing on a screen is drawn by hand.
// Needs ffmpeg. Set CHROMIUM_PATH to use a browser other than Playwright's.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const W = 1920;
const H = 1080;
const FPS = 30;

/**
 * `devices`: { name: { page, width, height, frame: 'phone' | 'tablet' | 'laptop' } }.
 * Returns `scene`, `card` and `render`.
 */
export function createPromo({ browser, font, accent }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'promo-'));
  const scenes = [];
  let shots = 0;

  /** A full-screen card, such as the title. */
  const card = (seconds, html) => scenes.push({ card: html, seconds });

  /**
   * One scene. `place` puts each device in the world (1920 x 1080, the camera's resting view):
   * { name: { x, y, scale } }. `act` gets look, tap, type, wait and update.
   */
  async function scene({ head, sub, devices, place, read = 1.9, chip = 'left' }, act) {
    const s = { head, sub, read, side: chip, place: {}, states: {}, camera: [{ t: 0, x: W / 2, y: H / 2, z: 1 }], taps: [], seconds: 0 };
    for (const [name, at] of Object.entries(place)) {
      const { width, height, frame } = devices[name];
      s.place[name] = { ...at, width, height, frame };
      s.states[name] = [];
    }
    let t = 0;
    const last = {};
    const capture = async (name, at) => {
      const png = await devices[name].page.screenshot();
      if (last[name]?.equals(png)) return;
      last[name] = png;
      const file = `${String(shots++).padStart(3, '0')}.png`;
      fs.writeFileSync(path.join(dir, file), png);
      s.states[name].push({ t: at, file });
    };
    const world = (name, x, y) => ({ x: place[name].x + x * place[name].scale, y: place[name].y + y * place[name].scale });
    const middle = async (target) => {
      const box = await target.boundingBox();
      if (!box) throw new Error(`"${head}": ${target} is not on the screen`);
      return [box.x + box.width / 2, box.y + box.height / 2];
    };
    const tools = {
      wait: async (seconds) => void (t += seconds),
      /** Moves the camera to a point of a device, or back to the whole scene without one. */
      look: async (name, at, z, seconds = 1) => {
        const to = name ? world(name, ...(Array.isArray(at) ? at : await middle(at))) : { x: W / 2, y: H / 2 };
        s.camera.push({ t, ...to, z: name ? z : 1, seconds });
        t += seconds;
      },
      /** A finger taps; `until` waits for the real result, then every device is captured. */
      tap: async (name, target, { hold = 1, until, others = 0.35 } = {}) => {
        const [x, y] = await middle(target);
        s.taps.push({ t, name, x, y });
        t += 0.6;
        await target.click();
        await until?.();
        await devices[name].page.waitForTimeout(350);
        for (const other of Object.keys(place)) await capture(other, other === name ? t + 0.08 : t + others);
        t += hold;
      },
      type: async (name, target, text, { pace = 0.055, hold = 0.5 } = {}) => {
        for (const letter of text) {
          await target.press(letter === ' ' ? 'Space' : letter);
          await capture(name, t);
          t += pace;
        }
        t += hold;
      },
      press: async (name, key, { hold = 1, until } = {}) => {
        await devices[name].page.keyboard.press(key);
        await until?.();
        await devices[name].page.waitForTimeout(350);
        for (const other of Object.keys(place)) await capture(other, t);
        t += hold;
      },
    };
    for (const name of Object.keys(place)) await capture(name, 0);
    t = read;
    await act(tools);
    s.seconds = t;
    scenes.push(s);
  }

  /** Writes the master (1080p), the web video (720p) and the poster taken at `posterAt()` seconds. */
  async function render({ master, web, poster, posterAt, sheet }) {
    let start = 0;
    for (const s of scenes) {
      s.start = start;
      start += s.seconds;
    }
    fs.copyFileSync(font, path.join(dir, 'font.woff2'));
    fs.writeFileSync(path.join(dir, 'stage.html'), stage(scenes, accent));
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    page.on('pageerror', (e) => console.error(e));
    await page.goto(pathToFileURL(path.join(dir, 'stage.html')).href);
    await page.evaluate(() => window.ready);
    const ffmpeg = (args, stdin = 'ignore') => {
      const child = spawn('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: [stdin, 'inherit', 'inherit'] });
      const done = new Promise((ok, fail) => child.on('exit', (code) => (code ? fail(new Error(`ffmpeg: ${code}`)) : ok())));
      return { child, done };
    };
    const h264 = (crf) => ['-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
    const still = async (t, file) => {
      await page.evaluate((at) => window.draw(at), t);
      await page.screenshot({ path: file, type: 'jpeg', quality: 82 });
    };
    if (sheet) {
      // A quick look: one still every second, and no video.
      for (let t = 0; t < start; t++) await still(t + 0.5, path.join(sheet, `${String(t).padStart(2, '0')}.jpg`));
    } else {
      const { child, done } = ffmpeg(['-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', ...h264(17), master], 'pipe');
      for (let n = 0; n < Math.round(start * FPS); n++) {
        await page.evaluate((at) => window.draw(at), n / FPS);
        const frame = await page.screenshot({ type: 'jpeg', quality: 96 });
        if (!child.stdin.write(frame)) await new Promise((ok) => child.stdin.once('drain', ok));
      }
      child.stdin.end();
      await done;
      await ffmpeg(['-i', master, '-vf', 'scale=1280:-2:flags=lanczos', ...h264(24), web]).done;
      await page.setViewportSize({ width: W, height: H });
      await still(posterAt(), path.join(dir, 'poster.jpg'));
      await ffmpeg(['-i', path.join(dir, 'poster.jpg'), '-vf', 'scale=1280:-2:flags=lanczos', '-q:v', '4', poster]).done;
    }
    await page.close();
    return start;
  }

  return { scene, card, render, done: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

const stage = (scenes, accent) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url(font.woff2); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: ${W}px; height: ${H}px; overflow: hidden; font-family: Inter; color: #17191c;
  background: radial-gradient(1200px 900px at 78% 12%, #fff6e6, transparent), radial-gradient(1300px 1000px at 12% 95%, #cfe9de, transparent), #eaf1ed; }
.scene, .world { position: absolute; inset: 0; }
.world { transform-origin: 0 0; }
.device { position: absolute; transform-origin: 0 0; }
.device .body { position: absolute; background: #1b1d21; box-shadow: 0 0 0 2px #45494f inset, 0 40px 90px #17362b40, 0 10px 24px #17362b26; }
.phone .body { inset: -13px; border-radius: 60px; } .phone .glass { border-radius: 47px; }
.tablet .body { inset: -26px; border-radius: 46px; } .tablet .glass { border-radius: 20px; }
.laptop .body { inset: -18px -18px -26px; border-radius: 26px 26px 6px 6px; } .laptop .glass { border-radius: 10px; }
.laptop .base { position: absolute; left: -110px; right: -110px; top: calc(100% + 26px); height: 24px; border-radius: 4px 4px 22px 22px; background: linear-gradient(#d7dbdf, #a6acb3); }
.glass { position: absolute; inset: 0; overflow: hidden; background: #eef0f2; }
.glass img { position: absolute; inset: 0; width: 100%; height: 100%; }
.finger { position: absolute; width: 46px; height: 46px; margin: -23px; border-radius: 50%; background: ${accent}59; border: 3px solid ${accent}; }
.ring { position: absolute; width: 46px; height: 46px; margin: -23px; border-radius: 50%; border: 3px solid ${accent}; }
.head { position: absolute; left: 0; right: 0; top: 62px; text-align: center; }
.head b { display: block; font-size: 74px; font-weight: 750; letter-spacing: -.035em; }
.head span { display: block; margin-top: 10px; font-size: 32px; color: #4d555c; letter-spacing: -.01em; }
.chip.left { left: 56px; } .chip.right { right: 56px; }
.chip { position: absolute; bottom: 50px; padding: 16px 28px; border-radius: 99px; background: #17191ce6; color: #fff; font-size: 32px; font-weight: 600; letter-spacing: -.01em; }
.card { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.card svg { width: 190px; height: 190px; border-radius: 44px; box-shadow: 0 24px 60px #17362b33; }
.card h1 { margin-top: 44px; font-size: 112px; font-weight: 780; letter-spacing: -.045em; }
.card p { margin-top: 18px; font-size: 42px; color: #4d555c; letter-spacing: -.015em; }
.card p.link { margin-top: 44px; color: #047857; font-weight: 650; }
</style><body><script>
const scenes = ${JSON.stringify(scenes)};
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => { v = clamp(v); return v < .5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2; };
const el = (parent, cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; parent.append(e); return e; };
const wait = [document.fonts.load('700 20px Inter')];
for (const s of scenes) {
  s.root = el(document.body, 'scene');
  if (s.card) { s.box = el(s.root, 'card', s.card); continue; }
  s.world = el(s.root, 'world');
  s.parts = {};
  for (const [name, p] of Object.entries(s.place)) {
    const d = el(s.world, 'device ' + p.frame, '<div class="body"></div>' + (p.frame === 'laptop' ? '<div class="base"></div>' : ''));
    d.style.cssText = 'left:' + p.x + 'px;top:' + p.y + 'px;width:' + p.width + 'px;height:' + p.height + 'px;transform:scale(' + p.scale + ')';
    const glass = el(d, 'glass');
    const images = s.states[name].map((state) => { const i = new Image(); i.src = state.file; glass.append(i); wait.push(i.decode()); return i; });
    const finger = el(d, 'finger'), ring = el(d, 'ring');
    s.parts[name] = { images, finger, ring, taps: s.taps.filter((x) => x.name === name) };
  }
  s.headline = el(s.root, 'head', '<b>' + s.head + '</b><span>' + (s.sub ?? '') + '</span>');
  s.chip = el(s.root, 'chip ' + s.side, s.head);
}
window.ready = Promise.all(wait).then(() => {});
const FADE = .35;
window.draw = (time) => {
  scenes.forEach((s, n) => {
    const t = time - s.start;
    const on = t >= -FADE && t < s.seconds + .001;
    s.root.style.display = on ? '' : 'none';
    if (!on) return;
    // The next scene fades in over the end of this one.
    const enter = n ? clamp((t + FADE) / FADE) : 1;
    const leave = n < scenes.length - 1 ? clamp((s.seconds - t) / FADE) : 1;
    s.root.style.opacity = enter * leave;
    if (s.card) {
      s.box.style.transform = 'scale(' + (1 + .025 * clamp(t / s.seconds)) + ')';
      [...s.box.children].forEach((c, i) => { const v = n || i ? ease((t - i * .16 + .2) / .6) : 1; c.style.opacity = v; c.style.transform = 'translateY(' + 26 * (1 - v) + 'px)'; });
      return;
    }
    let c = s.camera[0], moved = 0;
    for (const k of s.camera.slice(1)) {
      if (t < k.t) break;
      const v = ease((t - k.t) / k.seconds);
      c = { x: c.x + (k.x - c.x) * v, y: c.y + (k.y - c.y) * v, z: c.z + (k.z - c.z) * v };
    }
    moved = s.camera[1] ? ease((t - s.camera[1].t) / .6) : 0;
    const rise = 40 * (1 - ease((t + FADE) / .9));
    s.world.style.transform = 'translate(' + (${W / 2} - c.x * c.z) + 'px,' + (${H / 2} - c.y * c.z + rise) + 'px) scale(' + c.z + ')';
    s.headline.style.opacity = 1 - moved;
    s.headline.style.transform = 'translateY(' + -30 * moved + 'px)';
    s.chip.style.opacity = moved;
    for (const [name, p] of Object.entries(s.parts)) {
      s.states[name].forEach((state, i) => { p.images[i].style.opacity = i ? clamp((t - state.t) / .16) : 1; });
      const next = p.taps.findIndex((x) => t < x.t + .95);
      const tap = p.taps[next];
      const shown = tap && t >= tap.t;
      p.finger.style.display = p.ring.style.display = shown ? '' : 'none';
      if (!shown) continue;
      const age = t - tap.t, come = ease(age / .42), press = clamp(1 - Math.abs(age - .58) / .12);
      p.finger.style.left = p.ring.style.left = tap.x + 'px';
      p.finger.style.top = p.ring.style.top = tap.y + 'px';
      p.finger.style.opacity = come * clamp((.95 - age) / .2);
      p.finger.style.transform = 'translateY(' + 50 * (1 - come) + 'px) scale(' + (1 - .22 * press) + ')';
      const out = clamp((age - .58) / .35);
      p.ring.style.opacity = age > .58 ? .8 * (1 - out) : 0;
      p.ring.style.transform = 'scale(' + (1 + 1.3 * out) + ')';
    }
  });
};
</script>`;
