import type { Category } from './blog';

/** One line under each category heading. */
export const CATEGORY_INTRO: Record<Category, string> = {
  news: 'Announcements, milestones and OpenTodo out in the world.',
  releases: 'What each release brings, and why.',
  development: 'How OpenTodo is built: specs, design decisions and work in progress.',
  ownership: 'Essays on owning your tasks and your data.',
  community: 'How people use OpenTodo, told by them: their setups, their switch, their days.',
  family: 'News and releases of OpenTodo Family, the app for the people you live with.',
  read: 'News and releases of OpenTodo Read, the reader for what you follow.',
};
