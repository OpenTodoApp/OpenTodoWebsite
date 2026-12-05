// Made by the community (community-showcase): apps and tools that people outside the project
// built for OpenTodo. One list, read by /get/community/, the Get OpenTodo page and the home page.
// Facts about a project come from its own repository and README and are re-read on `checkedOn`
// (at most 180 days old, as the switch guides); the screenshots are copied from the project's
// repository under its licence, so the page loads nothing from GitHub.
import type { ImageMetadata } from 'astro';

import buddyIcon from '../assets/community/buddy/icon.png';
import buddyToday from '../assets/community/buddy/today.jpg';
import buddyQuickAdd from '../assets/community/buddy/quickadd.jpg';
import buddyTask from '../assets/community/buddy/task.jpg';
import buddyTray from '../assets/community/buddy/tray.jpg';
import odotIcon from '../assets/community/odot/icon.png';
import odotOverview from '../assets/community/odot/overview.jpg';
import odotInbox from '../assets/community/odot/inbox.jpg';
import odotToday from '../assets/community/odot/today.jpg';
import odotUpcoming from '../assets/community/odot/upcoming.jpg';

export type CategoryId = 'desktop' | 'mobile' | 'integrations';

export interface Category {
  id: CategoryId;
  title: string;
  /** One line under the category's heading. */
  lede: string;
  icon: string;
}

/** The categories in page order. A category with no project is not shown. */
export const CATEGORIES: Category[] = [
  { id: 'mobile', title: 'Phone apps', lede: 'Other ways to carry your tasks in your pocket, made for your OpenTodo server.', icon: 'smartphone' },
  { id: 'desktop', title: 'Desktop companions', lede: 'Small programs that keep OpenTodo one shortcut away while you work.', icon: 'monitor' },
  { id: 'integrations', title: 'Integrations and tools', lede: 'Bridges between OpenTodo and the other tools you use.', icon: 'waypoints' },
];

export interface Shot {
  img: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  category: CategoryId;
  /** A short line under the name. */
  tagline: string;
  /** One paragraph, in the project's own words where possible. */
  description: string;
  /** What it does, three to five short points. */
  highlights: string[];
  author: { name: string; url: string };
  platforms: string[];
  licence: string;
  icon: ImageMetadata;
  /** The wide picture on cards. */
  cover: Shot;
  /** The gallery on /get/community/. `phone` shots are tall and shown narrower. */
  shots: (Shot & { phone?: boolean })[];
  links: { label: string; href: string; primary?: boolean }[];
  repo: string;
  /** Anything a visitor should know before connecting it to their server. */
  note?: string;
  /** When the facts above were last read from the project (YYYY-MM-DD). */
  checkedOn: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'odot',
    name: 'Odot',
    category: 'mobile',
    tagline: 'An offline-first Android app for OpenTodo servers',
    description:
      'A Flutter client that keeps a full copy of your tasks on the phone, so it works without a connection and catches up when it is back. It can also start without any server and sync later. Pinned tasks, a daily plan and a home-screen widget that stays in step.',
    highlights: [
      'Inbox, Today, Upcoming, Someday, a month calendar and your projects',
      'Quick add from one line, with the date, priority and project highlighted as you type',
      'Home-screen widget and a quick-add popup on Android',
      'Workspaces, shared projects and end-to-end encrypted accounts',
    ],
    author: { name: 'driftywinds', url: 'https://github.com/driftywinds' },
    platforms: ['Android'],
    licence: 'AGPL-3.0',
    icon: odotIcon,
    cover: { img: odotOverview, alt: 'Odot’s Today, Inbox, Upcoming and workspace drawer on four Android screens', caption: 'Today, Inbox, Upcoming and the drawer' },
    shots: [
      { img: odotInbox, alt: 'Odot’s Inbox with pinned tasks, Done today and the rest of the day', caption: 'Inbox', phone: true },
      { img: odotToday, alt: 'Odot’s Today with pinned, overdue and timed tasks', caption: 'Today', phone: true },
      { img: odotUpcoming, alt: 'Odot’s Upcoming, grouped by the days ahead', caption: 'Upcoming', phone: true },
    ],
    links: [
      { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.dw.otda', primary: true },
      { label: 'Download the APK', href: 'https://github.com/driftywinds/odot/releases/latest' },
    ],
    repo: 'https://github.com/driftywinds/odot',
    checkedOn: '2026-12-05',
  },
  {
    slug: 'buddy',
    name: 'Buddy for OpenTodo',
    category: 'desktop',
    tagline: 'A keyboard-first desktop companion',
    description:
      'Capture a task from any app with a global shortcut, plan the day in a small floating window and get back to work. It reads dates, projects, labels and priorities with OpenTodo’s own parser and uses the same keys as the web app. The full workspace stays in your OpenTodo.',
    highlights: [
      'Quick Add over any app with one global shortcut',
      'Today, Upcoming and Inbox in a floating window, without the mouse',
      'Timers, reminders and a tray panel',
      'No copy of your tasks: the API token stays in the system’s credential store',
    ],
    author: { name: 'GibaJr', url: 'https://github.com/giba0' },
    platforms: ['macOS', 'Windows', 'Linux'],
    licence: 'MIT',
    icon: buddyIcon,
    cover: { img: buddyToday, alt: 'Buddy’s Planner showing overdue and today’s tasks with a running timer', caption: 'The Planner' },
    shots: [
      { img: buddyToday, alt: 'Buddy’s Planner showing overdue and today’s tasks with a running timer', caption: 'The Planner' },
      { img: buddyQuickAdd, alt: 'Buddy’s Quick Add bar with a task typed in plain words', caption: 'Quick Add' },
      { img: buddyTask, alt: 'A task in Buddy with a Markdown description and its properties', caption: 'A task' },
      { img: buddyTray, alt: 'Buddy’s tray panel with a running timer and today’s tasks', caption: 'Tray panel', phone: true },
    ],
    links: [
      { label: 'Download', href: 'https://github.com/giba0/buddy-for-opentodo/releases/latest', primary: true },
      { label: 'Website', href: 'https://giba0.github.io/buddy-for-opentodo/' },
    ],
    repo: 'https://github.com/giba0/buddy-for-opentodo',
    note: 'An early preview: tested on macOS, built but not yet confirmed on Windows and Linux. It needs a full-access API token and does not support end-to-end encrypted accounts.',
    checkedOn: '2026-12-05',
  },
];

/** The categories that have at least one project, each with its projects. */
export const byCategory = () =>
  CATEGORIES.map((c) => ({ ...c, projects: PROJECTS.filter((p) => p.category === c.id) })).filter((c) => c.projects.length > 0);

/** Where to propose a project: an issue on the website's repository. */
export const SUBMIT_URL = 'https://github.com/OpenTodoApp/OpenTodoWebsite/issues/new?title=Community%20project%3A%20&labels=community';

// The facts are re-read from each project at least every 180 days, as the switch guides' (community-showcase).
const MAX_AGE_DAYS = 180;
for (const p of PROJECTS) {
  const age = (Date.now() - Date.parse(`${p.checkedOn}T00:00:00Z`)) / 86_400_000;
  if (!(age <= MAX_AGE_DAYS)) throw new Error(`Community project "${p.slug}" was checked on ${p.checkedOn}, more than ${MAX_AGE_DAYS} days ago: re-read its repository and update src/lib/community.ts`);
}
