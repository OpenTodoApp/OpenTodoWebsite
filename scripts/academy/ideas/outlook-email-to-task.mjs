// Idea "Turn an email into a task from Outlook": the task the Outlook add-in saves.
// The recorder has no Outlook, so the task is written through the API as the capture
// screen writes it (docs/outlook: subject as title, the sender starting the notes, an
// email origin from Outlook with the link back). Example data only.
let view;

export async function seed(api, { day }) {
  await api('POST', '/api/v1/tasks', {
    title: 'Send the revised quote to Harbour Design',
    description: 'From: Priya Shah <priya@harbour.example>\n\nCould you send the revised quote with the extra two days of testing by Friday? Thanks!',
    origin: { kind: 'email', provider: 'outlook', id: 'AAMkAGQ0quote', url: 'https://outlook.office.com/mail/deeplink/read/AAMkAGQ0quote' },
  });
  await api('POST', '/api/v1/tasks', {
    title: 'Book the meeting room for the kickoff',
    description: 'From: Tom Berg <tom@harbour.example>',
    origin: { kind: 'email', provider: 'outlook', id: 'AAMkAGQ0room', url: 'https://outlook.office.com/mail/deeplink/read/AAMkAGQ0room' },
  });
  await api('POST', '/api/v1/tasks', { title: 'Renew the domain', due: { date: day(2) } });
  ({ id: view } = await api('POST', '/api/v1/views', { name: 'From Outlook', query: 'origin: outlook & no project', pinned: true }));
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/views/${view}`);
  await page.getByText('Send the revised quote').first().waitFor();
  await page.getByText('Send the revised quote').first().click();
  await page.keyboard.press('Enter');
  await page.getByText('priya@harbour.example').first().waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(1200);
  await shot('outlook-task', {
    alt: 'A task opened from the saved view From Outlook: its title is the email\'s subject, Send the revised quote to Harbour Design, and its notes start with the sender, Priya Shah, and her request. On the right, Project reads Inbox and Origin reads Outlook, a link back to the email.',
    clip: { x: 258, y: 0, width: 1022, height: 700 },
  });
}
