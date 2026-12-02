// Idea "Forward an email, get a task": the task an email to your OpenTodo address becomes.
// The recorder's server has no mailbox configured, so the task is written through the API
// exactly as the server writes it (docs/email: subject as title, the message as notes,
// Inbox, priority 4, no date, an email origin). Example data only.
let view;

export async function seed(api, { day }) {
  await api('POST', '/api/v1/tasks', {
    title: 'Venue for the team day: two dates to choose from',
    description: [
      'Hi Sam,',
      '',
      'Thanks for your enquiry. The garden room is free on **Thursday 20 March** and **Tuesday 25 March**, for up to 30 people, lunch included.',
      '',
      'Could you let me know which date suits you by Friday? I will hold both until then.',
      '',
      'Best wishes,',
      'Jo, Riverside Rooms',
    ].join('\n'),
    origin: { kind: 'email', id: '<venue-0303@riverside.example>' },
  });
  await api('POST', '/api/v1/tasks', {
    title: 'Your order has been dispatched',
    description: 'Your order of printer paper and toner (2 items) has been dispatched and should arrive on Wednesday.',
    origin: { kind: 'email', id: '<order-5521@shop.example>' },
  });
  // Something else already in the Inbox.
  await api('POST', '/api/v1/tasks', { title: 'Reply to the parents\' evening invitation', due: { date: day(1) } });
  // The recipe: mail that is still in the Inbox.
  ({ id: view } = await api('POST', '/api/v1/views', { name: 'From email', query: 'origin: email & no project', pinned: true }));
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/views/${view}`);
  await page.getByText('Venue for the team day').first().waitFor();
  await page.getByText('Venue for the team day').first().click();
  await page.keyboard.press('Enter');
  await page.getByText('Riverside Rooms').waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(1200);
  await shot('email-task', {
    alt: 'A task opened from the saved view From email: its title is the email\'s subject, Venue for the team day: two dates to choose from, and its notes hold the message with its bold dates. On the right, Project reads Inbox and Origin reads Email; no date is set.',
    clip: { x: 258, y: 0, width: 1022, height: 700 },
  });
}
