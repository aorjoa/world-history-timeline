import { readdir, readFile } from 'node:fs/promises';
import { events } from '../dist/history.js';
import { validateArticle, articleWordCount } from '../dist/expanded-reading.js';

const partial = process.argv.includes('--partial');
const directory = new URL('../dist/content-long/', import.meta.url);
const ids = new Set(events.map(event => event.id));
const files = (await readdir(directory)).filter(name => name.endsWith('.json'));
const errors = [];
const paragraphs = new Map();
const totals = { en: 0, th: 0 };
// A translated "c." (circa) can be mistaken for a calendar era before a BCE or BP date.
const conflictingEra = /(?:ค\.ศ\.|พ\.ศ\.|คริสต[์]?ศักราช|พุทธศักราช)\s*[0-9๐-๙,]+(?:\s*[–-]\s*[0-9๐-๙,]+)?\s*(?:ปี)?(?:ก่อนคริสต(?:์)?(?:กาล|ศักราช)|BCE?\b|BP\b)/u;
let complete = 0;
for (const name of files) {
  const id = name.slice(0, -5);
  if (!ids.has(id)) errors.push(`${name}: unknown milestone`);
  try {
    const entry = JSON.parse(await readFile(new URL(name, directory), 'utf8'));
    for (const language of ['en', 'th']) {
      validateArticle(entry[language], language);
      totals[language] += articleWordCount(entry[language], language);
      for (const section of entry[language].sections) {
        for (const paragraph of section.paragraphs) {
          if (language === 'th') {
            const conflict = paragraph.match(conflictingEra);
            if (conflict) errors.push(`${id}/th: conflicting date markers in "${conflict[0]}"`);
          }
          const key = `${language}:${paragraph.trim().replace(/\s+/g, ' ')}`;
          if (paragraph.length < 180) continue;
          if (paragraphs.has(key)) errors.push(`${id}/${language}: repeated paragraph from ${paragraphs.get(key)}`);
          else paragraphs.set(key, id);
        }
      }
    }
    complete++;
  } catch (error) { errors.push(`${name}: ${error.message}`); }
}
const missing = [...ids].filter(id => !files.includes(`${id}.json`));
if (!partial && missing.length) errors.push(`${missing.length} missing articles: ${missing.join(', ')}`);
console.log(JSON.stringify({ complete, required: ids.size, missing: missing.length, words: totals, errors }, null, 2));
if (errors.length) process.exitCode = 1;
