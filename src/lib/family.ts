// OpenTodoFamily (family-page): the project's own app for people who live together, on a workspace
// of their OpenTodo server. Read by /get/family/ and the header's announcement link. Its facts come
// from its repository (README, docs/install.md, PLAN.md) and are re-read on `checkedOn` (at most
// 180 days old, as the community apps); the screenshots are taken from its demo, in English, with
// the demo's notice bar removed, so the page loads nothing from the demo or GitHub.
import type { ImageMetadata } from 'astro';

import icon from '../assets/family/icon.png';
import tabletToday from '../assets/family/tablet-today.jpg';
import phoneToday from '../assets/family/phone-today.jpg';
import phoneLists from '../assets/family/phone-lists.jpg';
import phoneMeals from '../assets/family/phone-meals.jpg';
import phoneHome from '../assets/family/phone-home.jpg';
import tabletListsDark from '../assets/family/tablet-lists-dark.jpg';

export interface FamilyShot {
  img: ImageMetadata;
  alt: string;
  caption: string;
  phone?: boolean;
}

export const FAMILY = {
  name: 'OpenTodoFamily',
  href: '/get/family/',
  /** The README's first line. */
  tagline: 'The home belongs to everyone, and so does remembering it.',
  icon,
  repo: 'https://github.com/OpenTodoApp/OpenTodoFamily',
  install: 'https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/install.md',
  /** docs/platforms.md: Unraid (in Community Applications, from OpenTodoApp/opentodo-unraid), Home Assistant, CasaOS and the rest. */
  platforms: 'https://github.com/OpenTodoApp/OpenTodoFamily/blob/main/docs/platforms.md',
  demo: 'https://demo-family.open-todo.app',
  licence: 'AGPL-3.0',
  /** docs/install.md: "Already have OpenTodo, version 1.18 or later?" */
  minOpenTodo: '1.18',
  shots: [
    { img: tabletToday, alt: 'Today on a kitchen tablet: a request to look after the kitchen, today’s meals, and the chores each person could take', caption: 'Today, on the kitchen tablet' },
    { img: phoneToday, alt: 'Today on a phone: a request from Toni, today’s meals and the chores that are yours', caption: 'Today, on your phone', phone: true },
    { img: phoneLists, alt: 'The shopping list sorted by aisle: fruit and veg, bakery, dairy and eggs, with quantities', caption: 'Shopping, sorted by aisle', phone: true },
    { img: phoneMeals, alt: 'Meals for today, tomorrow and the rest of the week, with who is cooking', caption: 'Meals', phone: true },
    { img: phoneHome, alt: 'Home: who lives here, with and without an account, and who looks after the kitchen, laundry, pets and garden', caption: 'Home', phone: true },
    { img: tabletListsDark, alt: 'The shopping list in dark mode on a tablet, in two columns of aisles', caption: 'Shopping, in the dark' },
  ] as FamilyShot[],
  /** What each part does, from the README (Meals from the app itself, as its demo shows). */
  parts: [
    { icon: 'sun', name: 'Today', line: 'What is yours, and what anyone could take. One tap takes it, for today only.' },
    { icon: 'shopping-cart', name: 'Shopping', line: 'Write “milk, 6 eggs and bread” and it is sorted by aisle, and the aisles are yours to change. No duplicates.' },
    { icon: 'list-checks', name: 'Lists', line: 'A suitcase for everyone, or a present that only you see. Whoever may not see a list finds no trace of it.' },
    { icon: 'calendar-days', name: 'Meals', line: 'What is for lunch and dinner this week, and who is cooking.' },
    { icon: 'house', name: 'Home', line: 'Who lives here, with or without an account, and who looks after what.' },
    { icon: 'bell', name: 'Notifications, if you want them', line: 'Someone asks you, someone answers, and once a day if you have chores. No details on a locked screen.' },
  ],
  checkedOn: '2026-12-22',
};

const MAX_AGE_DAYS = 180;
const age = (Date.now() - Date.parse(`${FAMILY.checkedOn}T00:00:00Z`)) / 86_400_000;
if (!(age <= MAX_AGE_DAYS)) throw new Error(`OpenTodoFamily was checked on ${FAMILY.checkedOn}, more than ${MAX_AGE_DAYS} days ago: re-read its repository and update src/lib/family.ts`);
