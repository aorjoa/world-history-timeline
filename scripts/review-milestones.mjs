import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { events, thaiEvents, mapFor } from '../dist/milestone-index.js';
import { validateArticle } from '../dist/expanded-reading.js';

const file = new URL('../docs/milestone-review.json', import.meta.url);
const ledger = JSON.parse(readFileSync(file, 'utf8'));
const args = process.argv.slice(2);
const [flag, target] = args;
if (args.length && (args.length !== 2 || flag !== '--recheck' || !events.some(e => e.id === target))) {
  throw Error('Usage: node scripts/review-milestones.mjs [--recheck <existing-id>]');
}

function screen(event) {
  const {id, year, image = id, source} = event;
  const problems = [];
  const check = (ok, message) => { if (!ok) problems.push(message); };
  const link = url => check(/^https?:\/\//.test(url) && URL.canParse(url), 'Invalid URL ' + url);
  check(Number.isFinite(year), 'Missing year');
  link(source?.[1]);
  const map = mapFor(event);
  check(Number.isFinite(map?.x) && Number.isFinite(map?.y), 'Missing map coordinates');
  for (const suffix of event.noImage ? [] : ['', '-480', '-768', '-thumb']) {
    const path = new URL('../dist/assets/milestones/' + image + suffix + '.webp', import.meta.url);
    check(existsSync(path), 'Missing ' + path.pathname);
  }
  const article = JSON.parse(readFileSync(new URL('../dist/content-long/' + id + '.json', import.meta.url), 'utf8'));
  for (const [lang, card] of [['en', event], ['th', thaiEvents[id]]]) {
    for (const field of ['title', 'place', 'summary', 'significance']) {
      check((field === 'place' ? card?.place ?? event.place : card?.[field])?.length, lang + ' missing ' + field);
    }
    validateArticle(article[lang], lang);
    for (const ref of article[lang].sources) link(ref.url);
    const text = JSON.stringify([card, article[lang]]);
    check(!/Lorem ipsum|\bTODO\b|\[citation needed\]|(?:กิโล)?แคลอรี่? BP/.test(text), lang + ' suspect text');
  }
  return problems;
}

let checked = 0, failed = 0;
for (const event of events) {
  const {id} = event;
  const previous = ledger.entries[id];
  if (target ? id !== target : previous?.screenedOn) continue;
  checked++;
  let issues;
  try { issues = screen(event); } catch (error) { issues = [error.message]; }
  if (issues.length) {
    console.error(id, issues);
    failed++;
    continue;
  }
  ledger.entries[id] = {factCheck: 'pending', ...previous, screenedOn: new Date().toISOString().slice(0, 10)};
}
if (checked > failed) {
  const temporary = new URL(file.href + '.tmp');
  writeFileSync(temporary, JSON.stringify(ledger, null, 2) + '\n');
  renameSync(temporary, file);
}
console.log({checked, failed, skipped: events.length - checked});
if (failed) process.exitCode = 1;
