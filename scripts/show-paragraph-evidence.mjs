// Read saved candidate sources without downloading pages or changing review status.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const { entries } = read('../docs/milestone-review.json');
const index = read('../docs/milestone-paragraphs.json');
const [id, language] = process.argv.slice(2);
if (id && (!Object.hasOwn(entries, id) || !['th', 'en'].includes(language))) {
  throw Error('Usage: node scripts/show-paragraph-evidence.mjs [<id> th|en]');
}
let articles = 0, paragraphs = 0, candidates = 0;
for (const key of id ? [id] : Object.keys(entries)) {
  const record = entries[key];
  if (id) console.log(record);
  if (record.factCheck === 'reviewed') continue;
  const article = read('../dist/content-long/' + key + '.json');
  const saved = index[key];
  if (!saved) {
    console.warn('No paragraph comparison:', key);
    continue;
  }
  articles++;
  for (const lang of language ? [language] : ['en', 'th']) {
    const blocks = article[lang].sections.map(section => section.paragraphs);
    const hash = createHash('sha256').update(JSON.stringify(blocks)).digest('hex');
    const matches = saved[lang].candidates;
    if (hash !== saved[lang].hash || matches.length !== blocks.flat().length) {
      throw Error(key + '/' + lang + ' saved comparison is out of date');
    }
    let pos = 0;
    blocks.forEach((block, s) => block.forEach((text, p) => {
      const ref = matches[pos++];
      paragraphs++;
      if (ref !== null) {
        if (!Number.isInteger(ref) || !saved.sources[ref - 1]?.startsWith('https://')) {
          throw Error('Invalid source index for ' + key);
        }
        candidates++;
      }
      if (id) console.log(s + 1, p + 1, saved.sources[ref - 1] ?? '—', text);
    }));
  }
}
console.log({ articles, paragraphs, candidates, withoutCandidate: paragraphs - candidates });
console.log('Candidates indicate vocabulary overlap only. Verify claims in context.');
