import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildCatalog } from "./milestone-catalog.mjs";
import { events, thaiEvents, mapFor } from "../dist/milestone-index.js";
import { eventHeadline, localizeEvent } from "../dist/i18n.js";

const { files, index, translations } = buildCatalog();
const chunks = new Map();
for (const file of files) {
  const url = new URL("../dist/content-details/" + file.name, import.meta.url);
  const contents = await readFile(url, "utf8");
  assert.equal(contents === file.contents, true, file.name + " is stale. Run bun scripts/build-assets.mjs");
  chunks.set(file.name + "?v=" + file.version, JSON.parse(contents));
}

const serialized = value => JSON.parse(JSON.stringify(value));
assert.equal(index.length, events.length);
for (const [i, event] of events.entries()) {
  const { id } = event;
  const { detailFile, ...metadata } = index[i];
  const record = chunks.get(detailFile)[id];
  assert.ok(record, id);
  assert(!metadata.summary && !translations[id].summary, id);
  assert.deepEqual(serialized({ ...metadata, ...record.en }), serialized(event), id);
  assert.deepEqual(serialized({ ...translations[id], ...record.th }), serialized(thaiEvents[id]), id);
  assert.deepEqual(record.map, serialized(mapFor(event)), id);
  for (const language of ["en", "th"]) {
    const localized = localizeEvent(event, language);
    assert.equal(eventHeadline(event, language), localized.shortTitle ?? localized.title, id);
  }
}
console.log("Verified bilingual metadata, details and maps for " + index.length + " milestones.");
