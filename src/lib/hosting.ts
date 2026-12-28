// Managed hosting (hosting-choice): the disclosure shown wherever PikaPods is offered on its own
// (/get/ /get/), in the maintainer's words. PikaPods sits next to self-hosting, never above it.
export { PIKAPODS_NOTE_DE } from './install.de';
export const PIKAPODS_NOTE = 'PikaPods shares part of its revenue with the OpenTodo project. You get the same open-source OpenTodo, and you can export your data and move to your own server at any time.';

// The cheapest managed host's monthly price ("$2"), for the pages that name a price but never a
// host: the home page and /get/ (layered-home). Read from MANAGED_HOSTS, so it follows the hosts.
export function cheapestPrice(): string {
  const prices = MANAGED_HOSTS.map((h) => h.price.match(/\$(\d+(?:\.\d+)?)/)).filter((m): m is RegExpMatchArray => !!m).map((m) => Number(m[1]));
  if (!prices.length) throw new Error('hosting: no managed host has a price in dollars');
  return `$${Math.min(...prices)}`;
}

// The facts every option on /get/run/ shows, in this order (hosting-choice-page).
export const FACTS = ['Cost', 'Setup', 'Updates', 'Backups', 'HTTPS and domain', 'Leaving'] as const;
export type Facts = Record<(typeof FACTS)[number], string>;

// The line beside a paid link on /get/run/ (hosting-paid-links): "Ad" first, so it reads as one.
export const paidNote = (host: { name: string; paysProject: boolean }) =>
  host.paysProject ? `Ad: ${host.name} shares part of its revenue with OpenTodo.` : undefined;

export interface Host {
  name: string;
  url: string;
  /** Whether the host pays the project a share of what it earns: the page says so beside its link. */
  paysProject: boolean;
  button: string;
  /** The host's own deploy button, a copy served by the site (hosting-deploy-buttons). */
  badge: { src: string; width: number; height: number };
  /** Who it suits, in a few words: the line under the option's name on /get/run/. */
  who: string;
  /** The cost in a few words, shown big at the top of the option; the Cost fact has the details. */
  price: string;
  /** When the facts were read from the host's own pages. Read them again when they change; not shown. */
  checkedOn: string;
  facts: Facts;
  steps: string[];
  /** The host's guide in the app's docs, linked once the pinned bundle has it. */
  guide: string;
}

// The hosting companies, in the order /get/run/ shows them: how much a person looks after
// themselves, least first. A company is added only on the owner's word, after they have read its
// terms (the 2026-11-16 rule asked for a revenue share or a sponsorship; InstaPods was added on
// 2026-12-03 without one). Facts are the host's own, read on
// `checkedOn`; strings are trusted HTML written here.
export const MANAGED_HOSTS: Host[] = [
  {
    // Revenue share. Facts from https://www.pikapods.com/apps/opentodo.
    name: 'PikaPods',
    url: 'https://www.pikapods.com/apps/opentodo',
    paysProject: true,
    button: 'Run on PikaPods',
    badge: { src: '/badges/pikapods-run.svg', width: 165, height: 36 },
    who: 'The least to look after',
    price: 'From $2 a month',
    checkedOn: '2026-11-16',
    facts: {
      Cost: 'From $2 a month, billed by the hour from prepaid credit, with $5 of welcome credit. The smallest pod has 0.25 CPU, 0.25 GB of memory and 5 GB of storage.',
      Setup: 'Start a pod from PikaPods’ OpenTodo page. PikaPods lists OpenTodo as experimental.',
      Updates: 'PikaPods installs them. Each version is tested by hand first, and updates roll out weekly.',
      Backups: 'Nightly encrypted backups to your own S3 storage, once you turn them on. PikaPods’ server backups can’t restore a single pod.',
      'HTTPS and domain': 'Free HTTPS, on PikaPods’ address or your own domain.',
      Leaving: 'Back up, then restore the archive on your own server: <a href="/docs/self-hosting/pikapods/#move-to-your-own-server">Move to your own server</a>.',
    },
    steps: [
      'Start the pod, then open it right away and create the owner account. Whoever finishes that screen first becomes the owner, so do it before you share the address.',
      'If it asks for a setup code, use the one in the pod’s logs or the setup token you configured.',
      'Registration is closed. Invite people from Settings, then People.',
    ],
    guide: '/docs/self-hosting/pikapods/',
  },
  {
    // Added on the owner's word (2026-12-03). Since 2026-12-11 the link is the project's InstaPods
    // referral address, on the owner's word. Facts from https://instapods.com/apps/opentodo/; the
    // page says nothing about updates.
    name: 'InstaPods',
    url: 'https://app.instapods.com/signup?r=opentodo',
    paysProject: true,
    button: 'Deploy on InstaPods',
    badge: { src: '/badges/instapods-deploy.svg', width: 180, height: 36 },
    who: 'Your own small server, with SSH',
    price: 'From $3 a month',
    checkedOn: '2026-12-03',
    facts: {
      Cost: 'From $3 a month on the Launch plan, the smallest OpenTodo runs on: 1 vCPU, 512 MB of memory and 10 GB of storage. New accounts start with $10 of free credit, and you can change plan at any time.',
      Setup: 'Deploy from InstaPods’ OpenTodo page. It starts a Linux server with OpenTodo installed and HTTPS set up, and emails you a one-time setup token.',
      Updates: 'InstaPods’ page doesn’t say how updates are handled. SSH access to the server is included.',
      Backups: 'Daily backups, one kept. OpenTodo can also back up to your own S3 or WebDAV storage: <a href="/docs/backups/">Backups</a>.',
      'HTTPS and domain': 'HTTPS included, and your own domain too.',
      Leaving: 'Back up with OpenTodo, then restore the archive on any other server: <a href="/docs/backups/#restore">Restore</a>.',
    },
    steps: [
      'Deploy OpenTodo and pick your plan.',
      'Open your pod’s address, enter the setup token from InstaPods’ email and create the owner account. Nobody else can claim it before you.',
      'Sign-up stays closed. Invite people from Settings, then People.',
    ],
    guide: '/docs/self-hosting/instapods/',
  },
];

// Other hosts (hosting-cards): listed under the options in one line each, with a text link and
// no deploy button or facts. Added on the owner's word. Werkstatt (2026-12-17): its address carries
// the project's partner code. Facts from https://opentodo.werkstatt.site/ on `checkedOn`.
export interface OtherHost { name: string; url: string; paysProject: boolean; line: string; checkedOn: string }
export const OTHER_HOSTS: OtherHost[] = [
  {
    name: 'Werkstatt',
    url: 'https://opentodo.werkstatt.site/?ref=opentodo',
    paysProject: true,
    line: 'Your own OpenTodo that you change by asking in plain words. 48 hours free, then $9.90 a month.',
    checkedOn: '2026-12-17',
  },
];

// Your own server, the last option: free, and everything is yours to look after.
export const OWN_SERVER_WHO = 'Free, on hardware you own';
export const OWN_SERVER_PRICE = 'Free';
export const OWN_SERVER: Facts = {
  Cost: 'Free, on your own computer, a Raspberry Pi, a NAS or any server.',
  Setup: 'One container and one volume, or your NAS’s app store.',
  Updates: 'You pull the new image when a release is out: <a href="/docs/self-hosting/docker/#updating">Updating</a>.',
  Backups: 'OpenTodo backs itself up on a schedule to a folder, S3 or WebDAV: <a href="/docs/backups/">Backups</a>.',
  'HTTPS and domain': 'Through your own reverse proxy: <a href="/docs/self-hosting/docker/#behind-a-reverse-proxy">Behind a reverse proxy</a>.',
  Leaving: 'There is nothing to leave: your data is one folder on your machine.',
};
