#!/usr/bin/env node
// One page per search phrase (academy D2, D8): every lesson, idea, how-to and guide names the phrase
// it is written for in `query`. Two pages with the same phrase compete in search, so the check
// fails on a phrase used twice, and on a phrase that contains another of the same type
// ("weekly review" and "weekly review template" both as how-tos). It reads the Markdown sources,
// so it runs before the build.
import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { report } from './lib.mjs';

/** The collections that declare a search phrase, by type, as folders under src/content. */
export const INTENT_SOURCES = { lesson: 'academy', idea: 'ideas', 'how-to': 'howto', guide: 'guides' };

function markdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && e.name.endsWith('.md') && !e.name.startsWith('_'))
    .map((e) => path.join(e.parentPath ?? e.path, e.name))
    .sort();
}

/** Every page with its type, file and phrase. Drafts and the Academy's path files are left out. */
export function readIntents(contentDir) {
  const out = [];
  for (const [type, folder] of Object.entries(INTENT_SOURCES)) {
    for (const file of markdownFiles(path.join(contentDir, folder))) {
      const fm = /^---\n([\s\S]*?)\n---/.exec(fs.readFileSync(file, 'utf8'))?.[1];
      const data = fm ? parseYaml(fm) ?? {} : {};
      if (data.draft) continue;
      if (type === 'lesson' && file.split(path.sep).includes('paths')) continue;
      out.push({ type, file: path.relative(path.dirname(contentDir), file), query: typeof data.query === 'string' ? data.query.trim().toLowerCase() : '' });
    }
  }
  return out;
}

const containsWords = (long, short) => long !== short && ` ${long} `.includes(` ${short} `);

export function checkIntents(intents) {
  const problems = [];
  for (const p of intents) if (!p.query) problems.push(`${p.file}: no "query"`);
  const named = intents.filter((p) => p.query);
  for (let i = 0; i < named.length; i++) {
    for (let j = i + 1; j < named.length; j++) {
      const [a, b] = [named[i], named[j]];
      if (a.query === b.query) problems.push(`${a.file} and ${b.file} are both written for "${a.query}"`);
      else if (a.type === b.type && (containsWords(a.query, b.query) || containsWords(b.query, a.query))) {
        problems.push(`${a.file} ("${a.query}") and ${b.file} ("${b.query}"): one phrase contains the other`);
      }
    }
  }
  return { problems, count: named.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { problems, count } = checkIntents(readIntents(path.resolve(process.argv[2] ?? 'src/content')));
  report('search intent', problems, `${count} pages, each written for its own search phrase`);
}
