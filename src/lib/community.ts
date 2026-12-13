// Made by the community (community-showcase, community-featured): apps and tools that people
// outside the project built for OpenTodo. One list, read by /get/community/, the Get OpenTodo page
// and the home page; the last two show the featured projects only. Facts about a project come from
// its own repository or website and are re-read on `checkedOn` (at most 180 days old, as the switch
// guides); the screenshots are copied from the project's repository under its licence, or from its
// website with its author's permission (`shotsFrom`), so the page loads nothing from elsewhere.
import type { ImageMetadata } from 'astro';

import buddyIcon from '../assets/community/buddy/icon.png';
import buddyToday from '../assets/community/buddy/today.jpg';
import buddyQuickAdd from '../assets/community/buddy/quickadd.jpg';
import buddyTask from '../assets/community/buddy/task.jpg';
import buddyTray from '../assets/community/buddy/tray.jpg';
import daylineIcon from '../assets/community/dayline/icon.png';
import daylineMac from '../assets/community/dayline/mac-main.jpg';
import daylineToday from '../assets/community/dayline/today.jpg';
import daylineQuickAdd from '../assets/community/dayline/quickadd.jpg';
import daylineWatch from '../assets/community/dayline/watch-today.jpg';
import otclipIcon from '../assets/community/otclip/icon.png';
import otclipToday from '../assets/community/otclip/today.jpg';
import otclipKeys from '../assets/community/otclip/keys.jpg';
import otclipThemes from '../assets/community/otclip/themes.jpg';
import doflowIcon from '../assets/community/doflow/icon.png';
import doflowAndroid from '../assets/community/doflow/android.jpg';
import doflowWindows from '../assets/community/doflow/windows.jpg';
import doflowWearos from '../assets/community/doflow/wearos.jpg';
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
  /** The licence; null when the project states none (its source may still be public, see `repo` and `source`). */
  licence: string | null;
  icon: ImageMetadata;
  /** The wide picture on cards. */
  cover: Shot;
  /** The gallery on /get/community/. `phone` shots are tall and shown narrower. */
  shots: (Shot & { phone?: boolean })[];
  links: { label: string; href: string; primary?: boolean }[];
  /** The source code; absent while it is not published yet. */
  repo?: string;
  /** When the source code will be published, for a project without `repo` (in the project's words). */
  source?: string;
  /** Where the screenshots come from when not the repository: "the project’s website, with its author’s permission". */
  shotsFrom?: string;
  /** Shown as a card on the Get OpenTodo page and the home page; every project is on /get/community/. */
  featured?: boolean;
  /** Anything a visitor should know before connecting it to their server. */
  note?: string;
  /** When the facts above were last read from the project (YYYY-MM-DD). */
  checkedOn: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'dayline',
    name: 'Dayline',
    category: 'mobile',
    tagline: 'A native task app for iPhone, Mac and Apple Watch',
    description:
      'A native app for your own OpenTodo server that talks only to the server you sign in to: no analytics, no ads, and no server of its own. Write a task as you think it and it becomes a dated, prioritised task in its project; read, add and tick off tasks without a connection, and Dayline syncs when you are back.',
    highlights: [
      'Quick capture in plain words: "Call the plumber tomorrow at 9 p1 #Home"',
      'Today and Upcoming, with overdue tasks saying how late they are',
      'Quick Entry on the Mac with ⌃⌥⌘Space',
      'An Apple Watch app to see, tick off and dictate tasks',
    ],
    author: { name: 'Olli0103', url: 'https://github.com/Olli0103' },
    platforms: ['iPhone', 'Mac', 'Apple Watch'],
    licence: null,
    icon: daylineIcon,
    cover: { img: daylineMac, alt: 'Dayline on the Mac: the sidebar with Inbox, Today and projects, Today with overdue and today’s tasks, and a task’s details', caption: 'Today on the Mac' },
    shots: [
      { img: daylineToday, alt: 'Dayline’s Today on an iPhone, with overdue tasks and how late each one is', caption: 'Today', phone: true },
      { img: daylineQuickAdd, alt: 'Dayline’s quick add on an iPhone reading “tomorrow at 9 p1 #Home” as a date, a priority and a project', caption: 'Quick add', phone: true },
      { img: daylineWatch, alt: 'Dayline on an Apple Watch: Today with two overdue tasks', caption: 'Apple Watch', phone: true },
      { img: daylineMac, alt: 'Dayline on the Mac: the sidebar with Inbox, Today and projects, Today with overdue and today’s tasks, and a task’s details', caption: 'Mac' },
    ],
    links: [
      { label: 'Join the TestFlight beta', href: 'https://testflight.apple.com/join/XfPDGUBB', primary: true },
      { label: 'Website', href: 'https://dayline-todo.app/' },
    ],
    source: 'The source code will be published with version 1.0.',
    shotsFrom: 'the project’s website, with its author’s permission',
    featured: true,
    note: 'A free public beta through TestFlight, for iOS 26, macOS 26 and watchOS 26, tested with OpenTodo 1.15. It needs a full-access API token.',
    checkedOn: '2026-12-13',
  },
  {
    slug: 'doflow',
    name: 'DoFlow',
    category: 'mobile',
    tagline: 'A calm to-do list in the style of Microsoft To Do',
    description:
      'Brings the clean, distraction-free experience of Microsoft To Do to OpenTodo: My Day, Important, Planned and your lists, offline first and synced with your own server. Built with Kotlin Multiplatform for Android, Wear OS and Windows.',
    highlights: [
      'My Day, Important, Planned, Assigned to me and your own lists, with steps and sections',
      'A home-screen widget on Android, a floating mini-widget on Windows and tiles on Wear OS',
      'A Pomodoro focus timer on the phone, the desktop and the watch',
      'Offline first, with end-to-end encrypted accounts and ten languages',
    ],
    author: { name: 'Mercu7io', url: 'https://github.com/Mercu7io' },
    platforms: ['Android', 'Wear OS', 'Windows'],
    licence: null,
    icon: doflowIcon,
    cover: { img: doflowAndroid, alt: 'DoFlow on three Android phones: the task list, a task with steps and a focus timer, and Settings', caption: 'Android' },
    shots: [
      { img: doflowAndroid, alt: 'DoFlow on three Android phones: the task list, a task with steps and a focus timer, and Settings', caption: 'Android' },
      { img: doflowWindows, alt: 'DoFlow on a Windows laptop: the smart views, a list of tasks and the floating mini-widget', caption: 'Windows' },
      { img: doflowWearos, alt: 'DoFlow on three Wear OS watches: the lists, the focus timer and the Inbox tile', caption: 'Wear OS' },
    ],
    links: [
      { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.redpandaium.doflow', primary: true },
      { label: 'Microsoft Store', href: 'https://apps.microsoft.com/detail/9PCXM5GM0BTH' },
      { label: 'Download', href: 'https://github.com/Mercu7io/DoFlow/releases' },
    ],
    repo: 'https://github.com/Mercu7io/DoFlow',
    source: 'Source code public, no licence stated',
    shotsFrom: 'the project’s repository, shared by its author for this listing',
    checkedOn: '2026-12-13',
  },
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
    featured: true,
    note: 'An early preview: tested on macOS, built but not yet confirmed on Windows and Linux. It needs a full-access API token and does not support end-to-end encrypted accounts.',
    checkedOn: '2026-12-05',
  },
  {
    slug: 'otclip',
    name: 'otclip',
    category: 'desktop',
    tagline: 'OpenTodo, right in your terminal',
    description:
      'A fast, keyboard-driven client for the terminal, made for the daily routine: work through Today, push what can wait to tomorrow, skip a repeat, pull something forward from Upcoming and jot down new tasks, all without reaching for the mouse.',
    highlights: [
      'Today, Upcoming and the Inbox, one key apart',
      'One key per action: complete, move to tomorrow, reschedule, set a priority, undo',
      'Quick add in OpenTodo’s own syntax, with a live preview',
      'End-to-end encrypted accounts, and 14 colour themes',
    ],
    author: { name: 'Jesse Collins', url: 'https://github.com/jessejcollins' },
    platforms: ['Linux', 'macOS', 'Windows'],
    licence: 'MIT',
    icon: otclipIcon,
    cover: { img: otclipToday, alt: 'otclip’s Today in a terminal: Today’s focus, overdue and today’s tasks, and the shortcut bar', caption: 'Today' },
    shots: [
      { img: otclipToday, alt: 'otclip’s Today in a terminal: Today’s focus, overdue and today’s tasks, and the shortcut bar', caption: 'Today' },
      { img: otclipKeys, alt: 'otclip’s list of keyboard shortcuts, by task, editing, moving around and view', caption: 'Shortcuts' },
      { img: otclipThemes, alt: 'Choosing a colour theme in otclip, previewed on the whole screen', caption: 'Themes' },
    ],
    links: [
      { label: 'Download', href: 'https://github.com/jessejcollins/opentodo-cli-plus/releases/latest', primary: true },
    ],
    repo: 'https://github.com/jessejcollins/opentodo-cli-plus',
    note: 'Try it without a server first: otclip demo opens a made-up account.',
    checkedOn: '2026-12-13',
  },
];

/** The categories that have at least one project, each with its projects. */
export const byCategory = () =>
  CATEGORIES.map((c) => ({ ...c, projects: PROJECTS.filter((p) => p.category === c.id) })).filter((c) => c.projects.length > 0);

/** How a project's licence reads: "MIT, open source", or its `source` line when it states none. */
export const licenceLine = (p: Project) => (p.licence ? `${p.licence}, open source` : p.source ?? 'No licence stated');

/** A project's own page (community-directory). */
export const projectHref = (p: Project) => `/get/community/${p.slug}/`;

/** The projects shown as cards on the Get OpenTodo page and the home page (community-featured). */
export const FEATURED = PROJECTS.filter((p) => p.featured);

/** Where to propose a project: an issue on the website's repository. */
export const SUBMIT_URL = 'https://github.com/OpenTodoApp/OpenTodoWebsite/issues/new?title=Community%20project%3A%20&labels=community';

// The facts are re-read from each project at least every 180 days, as the switch guides' (community-showcase).
const MAX_AGE_DAYS = 180;
for (const p of PROJECTS) {
  const age = (Date.now() - Date.parse(`${p.checkedOn}T00:00:00Z`)) / 86_400_000;
  if (!(age <= MAX_AGE_DAYS)) throw new Error(`Community project "${p.slug}" was checked on ${p.checkedOn}, more than ${MAX_AGE_DAYS} days ago: re-read its repository and update src/lib/community.ts`);
}
