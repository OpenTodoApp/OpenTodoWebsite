// The Academy's content rules beyond the claim lint (academy D3, D4): a lesson is 300 to 700 words,
// an idea at most 250, and a lesson links a how-to instead of repeating three or more of its steps.

/** Words of a Markdown body: front matter, HTML comments and code fences left out, link targets too. */
export function wordCount(source) {
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/<!--[\s\S]*?-->/g, '').replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
  return body.replace(/\]\([^)]*\)/g, ']').replace(/<[^>]+>/g, ' ').replace(/[#*_`>|[\]]/g, ' ').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
}

/** The numbered steps of a body, as plain lowercase text without links or formatting. */
export function steps(source) {
  const out = [];
  for (const line of source.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n')) {
    const m = /^\s*\d+\.\s+(.*)$/.exec(line);
    if (m) out.push(m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`<>]|<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase());
  }
  return out;
}

/** The first run of `n` or more consecutive steps of `a` that also appear in order in `b`, or null. */
export function copiedRun(a, b, n = 3) {
  for (let i = 0; i + n <= a.length; i++) {
    for (let j = 0; j + n <= b.length; j++) {
      let k = 0;
      while (i + k < a.length && j + k < b.length && a[i + k] === b[j + k]) k++;
      if (k >= n) return { from: i + 1, length: k };
    }
  }
  return null;
}

export function lintLesson(source, { file, howtos = [], min = 300, max = 700 }) {
  const problems = [];
  const n = wordCount(source);
  if (n < min || n > max) problems.push(`${file}: ${n} words; ${min === 0 ? `an idea is at most ${max}, or it becomes a lesson` : `a lesson is ${min} to ${max}`}`);
  const mine = steps(source);
  for (const h of howtos) {
    const run = copiedRun(mine, steps(h.source));
    if (run) problems.push(`${file}: steps ${run.from} to ${run.from + run.length - 1} repeat the how-to "${h.slug}"; link it in one step instead`);
  }
  return problems;
}
