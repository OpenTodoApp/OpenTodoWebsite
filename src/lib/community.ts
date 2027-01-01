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
import wearIcon from '../assets/community/wear/icon.png';
import wearWatch from '../assets/community/wear/watch.jpg';
import wearToday from '../assets/community/wear/today.jpg';
import wearAddTask from '../assets/community/wear/add-task.jpg';
import wearHabits from '../assets/community/wear/habits.jpg';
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
import otterdoIcon from '../assets/community/otterdo/icon.png';
import otterdoTasks from '../assets/community/otterdo/tasks.jpg';
import otterdoQuickAdd from '../assets/community/otterdo/quick-add.jpg';
import otterdoYapper from '../assets/community/otterdo/yapper.jpg';
import otterdoTask from '../assets/community/otterdo/task.jpg';
import otterdoHabits from '../assets/community/otterdo/habits.jpg';
import otterdoIssues from '../assets/community/otterdo/issues.jpg';
import raycastIcon from '../assets/community/raycast/icon.png';
import raycastQuickAdd from '../assets/community/raycast/quick-add.jpg';
import raycastMyTasks from '../assets/community/raycast/my-tasks.jpg';
import raycastDetails from '../assets/community/raycast/details.jpg';
import raycastProjects from '../assets/community/raycast/projects.jpg';
import techo5Icon from '../assets/community/techo5/icon.png';
import techo5Page from '../assets/community/techo5/page.jpg';
import techo5Project from '../assets/community/techo5/page-project.jpg';
import techo5Card from '../assets/community/techo5/card-more.jpg';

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
    licence: 'MIT',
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
    repo: 'https://github.com/OpenTodoApp/dayline-todo',
    featured: true,
    note: 'A free public beta through TestFlight, for iOS 26, macOS 26 and watchOS 26, tested with OpenTodo 1.15. It needs a full-access API token.',
    checkedOn: '2026-12-14',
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
    slug: 'wear',
    name: 'OpenTodo Wear',
    category: 'mobile',
    tagline: 'Your tasks on a Wear OS watch, without a phone app',
    description:
      'A standalone app for Wear OS that talks to your OpenTodo server itself: see what is due, tick it off, add tasks by voice and focus on one. Changes made without a connection show at once and are sent when it is back. It has no analytics and no tracking.',
    highlights: [
      'Today, Upcoming, favourites, projects, labels and filters, with a few seconds to undo a tick',
      'Add a task by voice or keyboard: "Buy milk tomorrow 6pm #Home p1"',
      'Reminders that vibrate on the watch, also offline',
      'Four tiles and five complications, habits and a focus timer',
      'End-to-end encrypted accounts, unlocked with your passphrase',
    ],
    author: { name: 'mcdax', url: 'https://github.com/mcdax' },
    platforms: ['Wear OS'],
    licence: 'AGPL-3.0',
    icon: wearIcon,
    cover: { img: wearWatch, alt: 'OpenTodo Wear on three round watch screens: Today with an overdue task, the focus timer and today’s habits', caption: 'On the watch' },
    shots: [
      { img: wearToday, alt: 'Today on the watch, with an overdue task', caption: 'Today', phone: true },
      { img: wearAddTask, alt: 'Adding a task on the watch', caption: 'Add a task', phone: true },
      { img: wearHabits, alt: 'Today’s habits on the watch', caption: 'Habits', phone: true },
    ],
    links: [
      { label: 'Download', href: 'https://github.com/mcdax/OpenTodoWear/releases/latest', primary: true },
      { label: 'Video', href: 'https://youtu.be/Q4xuK8yehLE' },
    ],
    repo: 'https://github.com/mcdax/OpenTodoWear',
    note: 'It needs Wear OS 3 or later and is not in Google Play yet: you install the APK from a phone or a computer, as its README explains. Signing in through the phone can go through a small relay its author runs, which cannot read what it passes on; on the same Wi-Fi it works without the relay.',
    checkedOn: '2027-01-01',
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
    slug: 'otterdo',
    name: 'Otterdo',
    category: 'mobile',
    tagline: 'Home-screen widgets for Android',
    description:
      'See Today, Upcoming or your Inbox on the home screen, tick tasks off, and add, edit or reschedule them without opening the app. Habits and the issues OpenTodo brings in from GitHub and other trackers have widgets of their own. It follows the theme you use in OpenTodo, custom ones included, and keeps showing the last list without a connection.',
    highlights: [
      'Quick add in plain words, read on the phone by OpenTodo’s own parser: “Dentist tom 930a #Home p1”',
      'Yapper, optional: say your tasks aloud, fix them by voice, and add them once the list is right',
      'A habits widget that shows the week or today, and logs a day with a tap',
      'An issues widget, grouped by repository',
      'Your OpenTodo reminders as notifications, with buttons to complete, reschedule or snooze',
    ],
    author: { name: 'titandrive', url: 'https://github.com/titandrive' },
    platforms: ['Android'],
    licence: 'AGPL-3.0',
    icon: otterdoIcon,
    cover: { img: otterdoTasks, alt: 'Two Otterdo widgets on an Android home screen: Today grouped by time of day, and Upcoming', caption: 'Today and Upcoming' },
    shots: [
      { img: otterdoTasks, alt: 'Two Otterdo widgets on an Android home screen: Today grouped by time of day, and Upcoming', caption: 'Today and Upcoming' },
      { img: otterdoQuickAdd, alt: 'Otterdo’s quick add over the home screen, with the date, project and priority highlighted in the typed line', caption: 'Quick add', phone: true },
      { img: otterdoYapper, alt: 'Yapper listening: one spoken sentence turned into three tasks with dates, projects and sub-tasks', caption: 'Yapper', phone: true },
      { img: otterdoTask, alt: 'A task opened from the widget, with its date, priority, reminders, labels, deadline and project', caption: 'A task', phone: true },
      { img: otterdoHabits, alt: 'The habits widget in five sizes, from a week of dots for each habit to a single ring', caption: 'Habits' },
      { img: otterdoIssues, alt: 'The issues widget with open issues under their repositories', caption: 'Issues' },
    ],
    links: [
      { label: 'Download the APK', href: 'https://github.com/titandrive/otterdo/releases/latest', primary: true },
    ],
    repo: 'https://github.com/titandrive/otterdo',
    note: 'A first release, for Android 10 or later. It needs a server reachable over https:// and a full-access API token, and does not support end-to-end encrypted accounts. Yapper needs your own Anthropic or OpenAI API key, paid per use, and sends that company your words, your project and label names and, with Smart selection, the notes you wrote for it on your projects.',
    checkedOn: '2026-12-30',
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
      { label: 'Download', href: 'https://github.com/OpenTodoApp/buddy-for-opentodo/releases/latest', primary: true },
      { label: 'Website', href: 'https://buddy.open-todo.app/' },
    ],
    repo: 'https://github.com/OpenTodoApp/buddy-for-opentodo',
    featured: true,
    note: 'Before 1.0 (v0.10.0): tested on macOS and Windows, built but not yet confirmed on Linux. It signs in with your email and password or a full-access API token. End-to-end encrypted accounts work once you unlock them with your passphrase, without file attachments.',
    checkedOn: '2026-12-30',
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
  {
    slug: 'vicinae-raycast',
    name: 'OpenTodo for Vicinae and Raycast',
    category: 'desktop',
    tagline: 'Your tasks in the keyboard launcher',
    description:
      'An extension for Vicinae and Raycast, the keyboard launchers. Add a task in OpenTodo’s own quick-add syntax and see what your server understood before you save it, then go through what is due and complete, reschedule, move or edit tasks without opening the app.',
    highlights: [
      'Quick Add read by your server, with a live preview and project and label suggestions',
      'My Tasks: Overdue, Today, Upcoming and No date, with priorities, labels and deadlines',
      'Complete, reschedule, set a priority, relabel, move or edit a task from the keyboard',
      'Projects with their open-task counts, and a task’s notes, links and files in a side panel',
    ],
    author: { name: 'RayBB', url: 'https://github.com/RayBB' },
    platforms: ['macOS', 'Linux', 'Windows'],
    licence: 'MIT',
    icon: raycastIcon,
    cover: { img: raycastQuickAdd, alt: 'Quick Add in the launcher: a task typed in plain words, with the date, project, label and priority it understood', caption: 'Quick Add' },
    shots: [
      { img: raycastQuickAdd, alt: 'Quick Add in the launcher: a task typed in plain words, with the date, project, label and priority it understood', caption: 'Quick Add' },
      { img: raycastMyTasks, alt: 'My Tasks in the launcher, grouped into Overdue, Today and Upcoming, with priorities and labels', caption: 'My Tasks' },
      { img: raycastDetails, alt: 'A task’s details panel in the launcher, with its notes and properties', caption: 'Details' },
      { img: raycastProjects, alt: 'Show Projects in the launcher, each project with its open-task count', caption: 'Projects' },
    ],
    links: [
      { label: 'Website and guide', href: 'https://rayberger.org/opentodo-vicinae-raycast/', primary: true },
    ],
    repo: 'https://github.com/RayBB/opentodo-vicinae-raycast',
    note: 'Installed from source for now: it is not in the Vicinae or Raycast store yet. Tested on macOS. It needs a full-access API token and does not support end-to-end encrypted accounts.',
    checkedOn: '2026-12-21',
  },
  {
    slug: 'techo5',
    name: 'techo5-opentodo',
    category: 'integrations',
    tagline: 'Today’s tasks on an Echo Show',
    description:
      'An add-on for TECHO5, an open firmware that runs an Amazon Echo Show without Alexa. It adds a page with Today, and the Inbox or the projects you choose, where a tap marks a task done, and a card over the clock with what is due today. It talks only to your own server, with an API token of its own, and writes nothing to the device.',
    highlights: [
      'Today first: overdue since when, due today by what time',
      'The Inbox or chosen projects, subtasks indented under their parents',
      'A tap on Done, with five seconds to undo',
      'A card over the clock, in one line, compact or with more tasks',
    ],
    author: { name: 'tioan', url: 'https://github.com/tioan' },
    platforms: ['Echo Show with TECHO5'],
    licence: 'MIT',
    icon: techo5Icon,
    cover: { img: techo5Page, alt: 'The add-on’s page on an Echo Show 8: overdue and today’s tasks, each with a Done button', caption: 'The page' },
    shots: [
      { img: techo5Page, alt: 'The add-on’s page on an Echo Show 8: overdue and today’s tasks, each with a Done button', caption: 'The page' },
      { img: techo5Project, alt: 'A project’s tab on the Echo Show, its subtasks indented under their parent', caption: 'A project' },
      { img: techo5Card, alt: 'The card over the clock with Today’s count and the next tasks', caption: 'Card over the clock' },
    ],
    links: [
      { label: 'Download', href: 'https://github.com/tioan/techo5-opentodo/releases/latest', primary: true },
      { label: 'TECHO5', href: 'https://github.com/HuskerMinion/techo5' },
    ],
    repo: 'https://github.com/tioan/techo5-opentodo',
    note: 'It needs an Echo Show running the TECHO5 firmware, which replaces the device’s own software, and a full-access API token (a read token shows tasks but cannot mark them done). Use an https:// address: over http:// the token travels in clear text. English and German.',
    checkedOn: '2026-12-21',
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
