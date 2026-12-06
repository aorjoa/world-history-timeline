import { readFile, readdir } from 'node:fs/promises';
import { events } from '../dist/history.js';
import { thaiEvents } from '../dist/events-th.js';
import { validateArticle, articleWordCount } from '../dist/expanded-reading.js';

// Keep authoring context small: list IDs first, then request one event's brief.
const args = process.argv.slice(2);
function option(name, fallback = undefined) {
  const at = args.indexOf(name);
  return at < 0 ? fallback : args[at + 1];
}
const byId = new Map(events.map(event => [event.id, event]));
const contentDir = new URL('../dist/content-long/', import.meta.url);
const existing = new Set((await readdir(contentDir)).filter(name => name.endsWith('.json')).map(name => name.slice(0, -5)));

async function status(id) {
  if (!existing.has(id)) return { en: 0, th: 0, needs: ['en', 'th'], valid: false };
  try {
    const article = JSON.parse(await readFile(new URL(`${id}.json`, contentDir), 'utf8'));
    const words = {};
    const needs = [];
    for (const language of ['en', 'th']) {
      words[language] = article[language] ? articleWordCount(article[language], language) : 0;
      try { validateArticle(article[language], language); }
      catch { needs.push(language); }
    }
    return { ...words, needs, valid: needs.length === 0 };
  } catch {
    return { en: 0, th: 0, needs: ['en', 'th'], valid: false };
  }
}

function brief(event) {
  const thai = thaiEvents[event.id] ?? {};
  return {
    id: event.id, year: event.year, date: event.date, group: event.group,
    region: event.region, place: event.place, title: event.title,
    summary: event.summary, note: event.note, source: event.source,
    thai: { title: thai.title, place: thai.place, summary: thai.summary, note: thai.note },
  };
}

const requestedId = option('--id');
if (requestedId) {
  const event = byId.get(requestedId);
  if (!event) throw new Error(`Unknown milestone: ${requestedId}`);
  console.log(JSON.stringify({ ...brief(event), article: await status(requestedId) }, null, 2));
} else {
  let ids = [...byId.keys()];
  const idsFile = option('--ids-file');
  if (idsFile) {
    ids = (await readFile(idsFile, 'utf8')).split(/\r?\n/).filter(Boolean);
    const unknown = ids.filter(id => !byId.has(id));
    if (unknown.length) throw new Error(`Unknown IDs in ${idsFile}: ${unknown.join(', ')}`);
  }
  const from = Number(option('--from', 0));
  const to = Number(option('--to', ids.length - 1));
  const limit = Number(option('--limit', 10));
  if (![from, to, limit].every(Number.isInteger) || from < 0 || to < from || limit < 1) {
    throw new Error('Use non-negative --from, --to and a positive --limit.');
  }
  let shown = 0;
  for (let index = from; index <= to && index < ids.length && shown < limit; index++) {
    const id = ids[index];
    const article = await status(id);
    if (article.valid) continue;
    const event = byId.get(id);
    console.log(JSON.stringify({ index, id, year: event.year, title: event.title, needs: article.needs }));
    shown++;
  }
}
