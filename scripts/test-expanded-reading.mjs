import assert from 'node:assert/strict';
import { articleWordCount, validateArticle, renderArticle, createExpandedReading } from '../dist/expanded-reading.js';

const article = (title) => ({ sections: Array.from({ length: 3 }, (_, index) => ({ heading: `${title} ${index}`, paragraphs: [Array(180).fill('history').join(' ')] })), sources: [{ label: 'Reference A', url: 'https://example.org/a' }, { label: 'Reference B', url: 'https://example.org/b' }] });
const data = { en: article('English'), th: article('Thai') };
assert.equal(articleWordCount(data.en, 'en'), 540);
validateArticle(data.en, 'en');
assert.throws(() => validateArticle({ ...data.en, sections: [] }, 'en'));
assert.throws(() => validateArticle({ ...data.en, sources: [{ label: 'unsafe', url: 'javascript:alert(1)' }, data.en.sources[1]] }, 'en'));
const escaped = renderArticle(article('<script>'), { heading: '<img>', references: 'Sources' });
assert(!escaped.includes('<script>'));
assert(escaped.includes('&lt;img&gt;'));

const attributes = new Map();
const target = { hidden: true, innerHTML: '', setAttribute: (key, value) => attributes.set(key, value), removeAttribute: key => attributes.delete(key) };
const container = { querySelector: () => target, addEventListener() {} };
let chosen = { id: 'first' }, language = 'en', expanded = false;
let requests = [];
globalThis.fetch = (url, options) => new Promise((resolve, reject) => requests.push({ url, options, resolve, reject }));
const reading = createExpandedReading({ container, selection: () => chosen, language: () => language, expanded: () => expanded, labels: () => ({ heading: 'Full story', references: 'Sources', loading: 'Loading', unavailable: 'Unavailable', retry: 'Retry' }) });
await reading.update();
assert.equal(requests.length, 0, 'Collapsed panel does not fetch');
expanded = true;
const first = reading.update();
assert.equal(attributes.get('aria-busy'), 'true');
chosen = { id: 'second' };
const second = reading.update();
assert(requests[0].options.signal.aborted, 'Changing selection aborts stale request');
requests[1].resolve({ ok: true, json: async () => data });
await second;
assert(target.innerHTML.includes('English'));
const rendered = target.innerHTML;
requests[0].resolve({ ok: true, json: async () => ({ en: article('Stale'), th: article('Stale') }) });
await first;
assert.equal(target.innerHTML, rendered, 'Stale response cannot overwrite current article');
language = 'th';
await reading.update();
assert.equal(requests.length, 2, 'Language switch reuses cached bilingual article');
assert(target.innerHTML.includes('Thai'));
expanded = false;
await reading.update();
assert(target.hidden);
assert.equal(target.innerHTML, "", "Collapse releases the rendered article");
expanded = true;
chosen = { id: 'missing' };
const missing = reading.update();
requests[2].resolve({ ok: false });
await missing;
assert(target.innerHTML.includes('reading-retry'));
assert(!attributes.has('aria-busy'));
async function load(id, cached = false) {
  chosen = { id };
  const before = requests.length;
  const pending = reading.update();
  assert.equal(requests.length, before + (cached ? 0 : 1), id);
  if (!cached) requests.at(-1).resolve({ ok: true, json: async () => data });
  await pending;
}
await load("first"); // The cancelled response must not have populated the cache.
await load("third");
await load("second", true);
await load("fourth");
await load("second", true);
await load("first"); // Evicted as the least recently used of three articles.
console.log("Expanded reading validation, rendering, cancellation, retry and three-entry cache passed.");
