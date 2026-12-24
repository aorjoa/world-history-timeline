import { events, thaiEvents, buddhaLifeEvents, mapFor } from "../dist/milestone-index.js";
import { createHash } from "node:crypto";

// Stable buckets avoid rewriting every detail file when a milestone is added.
function bucketFor(id) {
  let hash = 0;
  for (const c of id) hash = (31 * hash + c.charCodeAt(0)) | 0;
  return hash & 63;
}

function splitRecord(record) {
  const { summary, significance, note, source, imageCaption, ...index } = record;
  return { index, details: { summary, significance, note, source, imageCaption } };
}

export function buildCatalog() {
  const buckets = Array.from({ length: 64 }, () => ({}));
  const index = [];
  const translations = {};
  for (const event of events) {
    const { id } = event;
    const en = splitRecord(event);
    const th = splitRecord(thaiEvents[id] ?? {});
    index.push(en.index);
    translations[id] = th.index;
    buckets[bucketFor(id)][id] = { en: en.details, th: th.details, map: mapFor(event) };
  }
  const files = buckets.map((bucket, number) => {
    const contents = JSON.stringify(bucket) + "\n";
    const version = createHash("sha256").update(contents).digest("hex").slice(0, 12);
    return { name: number + ".json", version, contents };
  });
  for (const entry of index) {
    const file = files[bucketFor(entry.id)];
    entry.detailFile = file.name + "?v=" + file.version;
  }
  const life = buddhaLifeEvents.map(({ id }) => ({ id }));
  return {
    files, index, translations,
    module: `export const events = ${JSON.stringify(index)};
      export const thaiEvents = ${JSON.stringify(translations)};
      export const buddhaLifeEvents = ${JSON.stringify(life)};
      export function mapFor(event) { return event.map; }`,
  };
}
