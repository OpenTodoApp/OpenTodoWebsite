// When the Microsoft To Do notice ends (site-hubs "Microsoft To Do notice"): the day Microsoft
// retires the To Do apps. A build on a later day (UTC) leaves the notice out everywhere.
export const MS_TODO_END = '2027-06-30';
/** True on or before the end date. */
export const msTodoActive = (now = new Date()) => now.toISOString().slice(0, 10) <= MS_TODO_END;
