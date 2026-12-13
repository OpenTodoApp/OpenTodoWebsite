// Idea "Say it instead of typing it": a voice note being recorded from the notes Stream, with the
// microphone simulated by the recorder (a steady tone), so the timer runs and the meter moves. Example data only.
export async function seed(api) {
  await api('POST', '/api/v1/notes', { title: 'Kitchen plan', description: 'Fitters on Thursday at nine. Oak or stone for the counter top?' });
  await api('POST', '/api/v1/notes', { description: 'Ask the tiler about grout: matte, a shade darker than the tiles.' });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/notes`);
  await page.locator('[data-note-key]').first().waitFor();
  // The address the app's "Voice note" shortcut opens: a new voice note, recording at once.
  await page.goto(`${base}/notes?record=1`);
  const sheet = page.getByTestId('voice-note-dialog');
  await sheet.waitFor();
  await page.locator('[data-voice-state="recording"]').waitFor();
  await page.waitForTimeout(4200);
  await page.mouse.move(10, 790);
  await shot('voice-note-recording', {
    alt: 'OpenTodo recording a new voice note: the sheet shows the timer at 0:04, a moving level meter, and the buttons Discard, Pause and Done.',
  });
}
