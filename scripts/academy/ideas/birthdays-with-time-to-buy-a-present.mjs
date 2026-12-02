// Idea "Birthdays with a week to buy a present": a Birthdays project where each birthday repeats
// every year with a reminder a week before. Mia's is added with the recipe's quick-add line, and
// the shot shows its reminder going off on 7 March. Example data only.
let birthdays;

export async function seed(api, { day }) {
  ({ id: birthdays } = await api('POST', '/api/v1/projects', { name: 'Birthdays', color: '#db2777' }));
  const birthday = async (title, offset) => {
    const { id } = await api('POST', '/api/v1/tasks', { title, project_id: birthdays, due: { date: day(offset) }, recurrence: 'every year' });
    await api('POST', '/api/v1/reminders', { task_id: id, kind: 'relative', offset_minutes: -7 * 24 * 60 });
  };
  await birthday("Grandad's birthday", 26);
  await birthday("Alex's birthday", 61);
  await birthday("Uncle Tom's birthday", 140);
}

const LINE = "Mia's birthday 14 March every year #birthdays remind me 7 days before";

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${birthdays}`);
  await page.getByText("Grandad's birthday").waitFor();
  await page.getByPlaceholder(/Add a task/).click();
  await page.keyboard.type(LINE, { delay: 10 });
  await page.waitForTimeout(600);
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await page.getByRole('listitem').filter({ hasText: "Mia's birthday" }).waitFor();
  await page.waitForTimeout(800);
  // A week before: Friday 7 March, 09:00. The reminder shows in the corner.
  await page.clock.fastForward((4 * 24 * 60 - 29) * 60 * 1000);
  await page.getByRole('button', { name: 'Dismiss' }).waitFor();
  await page.waitForTimeout(800);
  await shot('birthday', { alt: "The Birthdays project with four birthdays that repeat every year, Mia's on 14 March. In the bottom right corner, the reminder for Mia's birthday that went off a week earlier, on 7 March at 9:00, with Snooze 10 min, 1 hour, Tomorrow 09:00 and Dismiss.", clip: { x: 256, y: 0, width: 1024, height: 800 } });
}
