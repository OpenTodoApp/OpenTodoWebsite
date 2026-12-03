// The instance address the theme pages accept (theme-library spec "Instance address").

/** An http(s) origin from what the app passed or the visitor typed (`todo.example.org` means https), else null. */
export function originOf(value) {
  const v = String(value ?? '').trim();
  if (!v) return null;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.origin : null;
  } catch {
    return null;
  }
}
