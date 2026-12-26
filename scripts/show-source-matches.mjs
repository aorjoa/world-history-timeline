// Display saved evidence only. This command never downloads or re-screens content.
import { readFileSync } from 'node:fs';
import { events, thaiEvents } from '../dist/milestone-index.js';
import { createHash } from 'node:crypto';

const [id, lang] = process.argv.slice(2);
const event = events.find(e => e.id === id);
if (!event || !['en', 'th'].includes(lang)) {
  throw Error('Usage: node scripts/show-source-matches.mjs <id> en|th');
}
const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const evidence = read('../docs/milestone-source-matches.json')[id]?.[lang];
if (!evidence) throw Error('No saved comparison for this milestone');
const card = lang === 'en' ? event : thaiEvents[id];
const article = read('../dist/content-long/' + id + '.json')[lang];
const texts = [card.title, card.summary, ...card.significance, card.note,
  ...article.sections.flatMap(s => [s.heading, ...s.paragraphs])].filter(Boolean);
const segmenter = new Intl.Segmenter(lang, { granularity: 'sentence' });
const units = texts.flatMap(p => Array.from(segmenter.segment(p), s => s.segment));
if (createHash('sha256').update(JSON.stringify(units)).digest('hex') !== evidence.hash) {
  throw Error('Text or sentence boundaries changed. Saved positions no longer apply.');
}
const urls = new Map();
for (const [url, positions] of Object.entries(evidence.matches)) {
  for (const i of positions) urls.set(i, url);
}
console.log('Text matches only. A match does not verify a claim.');
units.forEach((s, i) => console.log(i + 1, urls.get(i + 1) ?? '—', s));
