// Verify the antiquity expansions, including files fetched only on selection.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { seaEvents } from "../dist/history-sea.js";
import { eastEvents } from "../dist/history-east.js";
import { crossroadsEvents } from "../dist/history-crossroads.js";
import { events } from "../dist/history.js";
import { thaiEvents } from "../dist/events-th.js";
import { antiquityEvents } from "../dist/history-antiquity.js";
import { milestoneMap } from "../dist/milestone-maps.js";
import { topics, topicFor, topicBanners } from "../dist/topics.js";

const read = path => readFileSync(new URL("../dist/" + path, import.meta.url));
const seenImages = new Set();
const variants = new Map([["-thumb", 80], ["-480", 480], ["-768", 768], ["", 1200]]);

function checkImage(path, expectedWidth) {
  const bytes = read(path);
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP", path);
  const type = bytes.toString("ascii", 12, 16);
  let width, height;
  if (type === "VP8 ") {
    width = bytes.readUInt16LE(26) & 0x3fff;
    height = bytes.readUInt16LE(28) & 0x3fff;
  } else if (type === "VP8X") {
    width = bytes.readUIntLE(24, 3) + 1;
    height = bytes.readUIntLE(27, 3) + 1;
  } else {
    assert.equal(type, "VP8L", path);
    const dimensions = bytes.readUInt32LE(21);
    width = (dimensions & 0x3fff) + 1;
    height = ((dimensions >>> 14) & 0x3fff) + 1;
  }
  assert.equal(width, expectedWidth, path);
  assert.ok(Math.abs(height - (width === 80 ? 80 : width * 2 / 3)) <= 1, path);
  const hash = createHash("sha256").update(bytes).digest("hex");
  assert.ok(!seenImages.has(hash), "Duplicate illustration: " + path);
  seenImages.add(hash);
}

assert.equal(new Set(events.map(e => e.id)).size, events.length);
assert.equal(antiquityEvents.length, 100);
const contemporaries = antiquityEvents.filter(e => e.names.includes("โลกยุคพุทธกาล"));
assert.equal(contemporaries.length, 50);
assert.ok(contemporaries.every(e => e.year >= -600 && e.year <= -450));
assert.equal(crossroadsEvents.length, 50);
assert.ok(crossroadsEvents.every(e => e.year >= -563 && e.year <= -479));
assert.equal(eastEvents.length, 50);
assert.equal(eastEvents.filter(e => e.region === "East Asia").length, 40);
assert(eastEvents.every(e => e.year >= -564 && e.year <= -481));
assert.equal(seaEvents.length, 50);
assert.equal(seaEvents.filter(e => e.region === "Southeast Asia").length, 45);
assert.equal(seaEvents.filter(e => e.place.endsWith(", Thailand")).length, 32);
for (const {year, date} of seaEvents.filter(e => e.region === "Southeast Asia")) {
  const [start, end] = date.match(/\d+/g).map(Number);
  assert(-start <= year && year <= (date.endsWith(" BCE") ? -end : end), date);
}
const illustrated = [...antiquityEvents, ...crossroadsEvents, ...eastEvents, ...seaEvents];
for (const event of illustrated) {
  const { id, group, image } = event;
  assert.ok(events.some(e => e.id === id), id);
  const th = thaiEvents[id];
  const map = milestoneMap(id);
  assert.ok(th.title && th.summary && th.place === map.pin.th, id);
  assert.ok(topics[group][topicFor(event)], id);
  assert.ok(map.x > 0 && map.x < 100 && map.y > 0 && map.y < 100, id);
  assert.ok(map.url.searchParams.get("query"), id);
  assert.ok(read("assets/maps/" + map.region + ".webp").length, id);
  const article = JSON.parse(read("content-long/" + id + ".json"));
  assert.ok(!/\p{Script=Thai}/u.test(JSON.stringify(article.en.sections)), id);
  assert.ok(article.th.sections.every(section =>
    [section.heading, ...section.paragraphs].every(text => /\p{Script=Thai}/u.test(text))), id);
  for (const lang of ["th", "en"]) {
    assert.equal(article[lang].sources[0].url, event.source[1], id);
  }
  for (const [suffix, width] of variants) {
    checkImage("assets/milestones/" + image + suffix + ".webp", width);
  }
  if (topicBanners[topicFor(event)] === id) {
    checkImage("assets/banners/optimized/" + id + ".webp", 640);
  }
}
console.log("Validated " + illustrated.length + " milestones and " + seenImages.size + " responsive images and banners.");
