// Website analytics: a few custom Umami events on top of the page views the
// Umami script records: the links that lead somewhere (docs, demo, GitHub, the
// other apps), the install commands and errors. Nothing is sent by itself while
// someone reads, only on a click (OpenSpec: website-platform, "Essential
// analytics"). Self-hosted Umami, no cookies, nothing typed by visitors is
// sent. The app never loads this; it applies to this website only (the docs from
// the bundle count their own searches and copied examples in docs.js, never the
// words typed).
// Loaded by the shared layout and by the docs pages, from /analytics.js.
(() => {
  "use strict";

  // Events fired before the Umami script has loaded wait in a short queue.
  const queue = [];
  const send = (name, data) => {
    if (window.umami && typeof window.umami.track === "function") window.umami.track(name, data);
    else if (queue.length < 50) queue.push([name, data]);
  };
  const flush = setInterval(() => {
    if (!window.umami || typeof window.umami.track !== "function") return;
    clearInterval(flush);
    while (queue.length) window.umami.track(...queue.shift());
  }, 500);
  setTimeout(() => clearInterval(flush), 30000);

  const sectionOf = (el) => {
    const s = el.closest("section[id], header, footer, section.hero, section.final, section.end-cta");
    if (!s) return "page";
    if (s.id) return s.id;
    if (s.matches("header")) return "nav";
    if (s.matches("footer")) return "footer";
    if (s.classList.contains("hero")) return "hero";
    if (s.classList.contains("final")) return "final";
    if (s.classList.contains("end-cta")) return "end-cta";
    return "page";
  };
  const label = (el) => (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
  const fileOf = (src) => (src || "").split("/").pop().replace(/\.\w+$/, "");

  // The ecosystem's demos and websites. The websites of Family, Read and Wall count the same events (public/events.js there).
  const demos = { "demo.open-todo.app": "opentodo", "demo-family.open-todo.app": "family", "demo-read.open-todo.app": "read", "demo-wall.open-todo.app": "wall" };
  const sites = { "family.open-todo.app": "family", "read.open-todo.app": "read", "wall.open-todo.app": "wall" };

  // Where an outbound link goes, as a short category for grouping.
  const targetOf = (url) => {
    if (demos[url.hostname]) return "demo";
    if (sites[url.hostname]) return "app";
    if (url.hostname === "github.com") {
      const p = url.pathname.toLowerCase();
      if (p.includes("/openspec/")) return "github-specs";
      if (p.includes("/docs/") || p.endsWith(".md")) return "github-docs";
      if (p.includes("/releases")) return "github-releases";
      return "github-repo";
    }
    if (url.hostname.endsWith("open-todo.app")) return "open-todo";
    if (url.hostname.endsWith("pixari.dev")) return "pixari";
    if (url.hostname.endsWith("buymeacoffee.com")) return "coffee";
    return "other";
  };

  /* ---------------------------------------------------------- clicks */
  document.addEventListener("click", (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el) return;
    const section = sectionOf(el);

    const a = el.closest("a[href]");
    if (a) {
      const href = a.getAttribute("href");
      if (href.startsWith("#")) return;
      let url;
      try { url = new URL(a.href); } catch { return; }
      if (url.origin === location.origin) {
        // Pages of this site count as page views; only a jump from the landing page into the docs is an event.
        if (url.pathname.startsWith("/docs") && !location.pathname.startsWith("/docs")) send("cta-docs", { section, label: label(a), path: url.pathname.slice(0, 120) });
        return;
      }
      if (a.hasAttribute("data-star")) { send("cta-star", { section }); return; }
      if (a.hasAttribute("data-coffee")) { send("cta-coffee", { section, page: location.pathname.slice(0, 120) }); return; }
      const target = targetOf(url);
      const data = { target, section, label: label(a), path: (url.hostname + url.pathname).slice(0, 120) };
      if (target === "demo") send("cta-demo", { app: demos[url.hostname], ...data });
      else if (target === "app") send("app-switch", { to: sites[url.hostname], section });
      else if (target === "github-repo") send("cta-github", data);
      else send("outbound", data);
      return;
    }

    const tab = el.closest("[data-tab]");
    if (tab) { send("install-tab", { method: tab.dataset.tab }); return; }
    if (el.closest("[data-copy]")) {
      const sel = document.querySelector('[data-tab][aria-selected="true"]');
      send("install-copy", { method: sel ? sel.dataset.tab : "?" });
    }
  }, { capture: true });

  /* ----------------------------------------------------------- errors */
  // A broken tour or demo shows up here instead of in a visitor's console.
  // Left out: page transitions the browser skips by itself, errors from other
  // origins (no message, no file) and code that browsers and extensions inject.
  const NOISE = [
    /^skipping view transition|^transition was (aborted|skipped)/i,
    /^script error\.?$/i,
    /__gCrWeb|__firefox__|window\.ethereum|runtime\.sendMessage|\bGM_\w+/,
  ];
  const noise = (message) => NOISE.some((re) => re.test(message));
  let errors = 0;
  window.addEventListener("error", (e) => {
    const message = String(e.message || "error");
    if (noise(message) || errors++ >= 3) return;
    send("js-error", { message: message.slice(0, 120), file: fileOf(e.filename), line: e.lineno || 0 });
  });
  window.addEventListener("unhandledrejection", (e) => {
    const message = String((e.reason && e.reason.message) || e.reason || "rejection");
    if (noise(message) || errors++ >= 3) return;
    send("js-error", { message: message.slice(0, 120), file: "promise", line: 0 });
  });
})();
