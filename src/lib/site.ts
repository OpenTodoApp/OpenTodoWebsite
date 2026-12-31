// Site-wide constants that are not facts about the app (those come from the bundle).
export const SITE = {
  name: 'OpenTodo',
  url: 'https://open-todo.app',
  demo: 'https://demo.open-todo.app',
  appRepo: 'https://github.com/OpenTodoApp/OpenTodo',
  siteRepo: 'https://github.com/OpenTodoApp/OpenTodoWebsite',
  // Optional support for the maintainer; nothing in the app is behind it.
  coffee: 'https://buymeacoffee.com/pixari',
  sponsor: 'https://github.com/sponsors/pixari',
  // The merch shop (website-merch-link): a plain link, nothing is loaded from Spreadshop.
  merch: 'https://opentodo.myspreadshop.de',
  // The community chat (website-discord-link): a plain link, nothing is loaded from Discord.
  discord: 'https://discord.gg/mmSsuCRduD',
  // The project's account on X (website-x-link): a plain link, nothing is loaded from X.
  x: 'https://x.com/opentodoapp',
  // Community stories (blog-community-stories): readers send their story to this address.
  storiesEmail: 'info@open-todo.app',
  // Managed hosting (hosting-choice): a plain link; PikaPods shares part of its revenue with the project.
  pikapods: 'https://www.pikapods.com/apps/opentodo',
  // The iPhone and iPad app (phone-apps-page): only /get/apps/ links the stores; other badges lead there.
  appStore: 'https://apps.apple.com/us/app/opentodo/id6832200428',
  // The Android app on Google Play (google-play-badge): linked from /get/apps/ like the App Store.
  googlePlay: 'https://play.google.com/store/apps/details?id=app.opentodo',
  // Search engine ownership tokens (website-seo-depth D5): the maintainer pastes the value from
  // Google Search Console or Bing Webmaster Tools here; empty means no tag.
  verification: { google: '', bing: '' },
  analytics: { src: 'https://analytics.pixari.dev/script.js', websiteId: 'c7bcfbcc-b1cc-4168-b49b-8a4bb5e47f92' },
};

/** Who is responsible for the site, for /impressum/ (the legal notice), as the maintainer gave it. The project's websites carry the same one. */
export const IMPRESSUM = {
  name: 'OpenTodo — Raffaele Pizzari',
  address: ['c/o Online-Impressum 14658', 'Europaring 90', '53757 Sankt Augustin'],
  email: 'info@open-todo.app',
};

// The OpenTodo ecosystem (ecosystem-bar): the project's apps, named in the bar above the
// header on every page, as on the websites of Family, Read and Wall. /ecosystem/ explains how they fit together.
export const ECOSYSTEM = [
  { id: 'opentodo', name: 'OpenTodo', href: '/' },
  { id: 'family', name: 'Family', href: 'https://family.open-todo.app' },
  { id: 'read', name: 'Read', href: 'https://read.open-todo.app' },
  { id: 'wall', name: 'Wall', href: 'https://wall.open-todo.app' },
] as const;
export type AppId = (typeof ECOSYSTEM)[number]['id'];
/** How the apps fit together (ecosystem-page); the other websites' bars link it too. */
export const ECOSYSTEM_PAGE = '/ecosystem/';

// The header's destinations are the hubs (scripts/lib/hubs.mjs, site-hubs D1). NAV keeps the two
// targets other components link by name.
export const NAV = {
  features: '/features/',
  learn: '/learn/',
  get: '/get/',
};

/** A release's notes on GitHub (website-retire-whats-new): the full list of changes of every version. */
export const releaseUrl = (version: string) => `${SITE.appRepo}/releases/tag/v${version.replace(/^v/, '')}`;
export const RELEASES_URL = `${SITE.appRepo}/releases`;

export const specUrl = (capability: string) => `${SITE.appRepo}/tree/main/openspec/specs/${capability}`;
