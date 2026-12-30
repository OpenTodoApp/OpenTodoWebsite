// Compares a fingerprint from /security/verify/'s address with the published keys. No Node
// imports: the page's script bundles it for the browser (website-app-signing).

/** What a fingerprint from the address names: { match: 'full' | 'short' | 'none', key }. Case and spaces don't count. */
export function matchFingerprint(input, keys) {
  const v = String(input ?? '').toLowerCase().replace(/[^0-9a-f]/g, '');
  if (v.length === 64) {
    const key = keys.find((k) => k.fingerprint === v);
    return key ? { match: 'full', key } : { match: 'none' };
  }
  if (v.length === 16) {
    const key = keys.find((k) => k.fingerprint.startsWith(v));
    return key ? { match: 'short', key } : { match: 'none' };
  }
  return { match: 'none' };
}
