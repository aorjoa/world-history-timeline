// Verify the antiquity expansions, including files fetched only on selection.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dinosaurEvents } from "../dist/history-dinosaurs.js";
import { humanityEvents } from "../dist/history-humanity.js";
import { independenceEvents } from "../dist/history-independence.js";
import { localizeDate } from "../dist/i18n.js";
import { milestoneGroup } from "../dist/milestone-groups.js";
import { lifeEvents } from "../dist/history-lives.js";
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
assert.ok(lifeEvents.length >= 100);
assert.ok(dinosaurEvents.length > 50);
assert.equal(new Set(dinosaurEvents.map(e => e.image)).size, dinosaurEvents.length);
assert.equal(new Set(dinosaurEvents.map(e => milestoneGroup(e)?.id)).size, 3);
assert.ok(dinosaurEvents.every(e => humanityEvents.includes(e) && e.year < -66000000 && e.year >= -251900000));
assert.ok(humanityEvents.length >= 175);
assert.equal(new Set(humanityEvents.map(event => milestoneGroup(event)?.id)).size, 12);
for (const event of humanityEvents) {
  assert.equal(event.topic, "humanity");
  assert.ok(milestoneGroup(event)?.members.includes(event.id));
  const th = thaiEvents[event.id];
  assert.ok(event.imageCaption && th.imageCaption && th.significance.length && event.significance.length);
}
const illustrationPrompts = {
  ...JSON.parse(read("../docs/dinosaur-image-prompts.json")),
  ...JSON.parse(read("../docs/timeline-image-prompts.json")),
  ...JSON.parse(read("../docs/humanity-image-prompts.json")),
};
assert.deepEqual(Object.keys(illustrationPrompts).sort(), [...humanityEvents, ...lifeEvents].map(e => e.id).sort());
const independenceIds = new Set(independenceEvents.map(e => e.id));
assert.equal(independenceIds.size, 54);
for (const event of independenceEvents) {
  const { id, date, year } = event;
  const parsed = new Date(date + " UTC");
  assert.equal(parsed.getUTCFullYear(), year, id);
  assert.equal(parsed.getUTCMonth() * 100 + 100 + parsed.getUTCDate(), event.sequence, id);
  assert.equal(event.topic, "independence");
  assert.ok(milestoneGroup(event)?.members.includes(id), id);
  const reading = JSON.parse(read("content-long/" + id + ".json"));
  assert.ok(reading.en.sections[0].heading.startsWith(date + " · "), id);
  assert.ok(reading.th.sections[0].heading.startsWith(localizeDate(date, "th") + " · "), id);
  assert.equal(new Set(reading.related).size, 3, id);
  assert.ok(reading.related.every(peer => peer !== id && independenceIds.has(peer)), id);
}
const illustrated = [...independenceEvents, ...humanityEvents, ...lifeEvents, ...antiquityEvents, ...crossroadsEvents, ...eastEvents, ...seaEvents];
for (const event of illustrated) {
  const { id, group, image } = event;
  assert.ok(events.some(e => e.id === id), id);
  const th = thaiEvents[id];
  const map = milestoneMap(id);
  assert.ok(th.title && th.summary && th.place === map.pin.th, id);
  assert.ok(topics[group][topicFor(event)], id);
  assert.ok(map.x > 0 && map.x < 100 && map.y > 0 && map.y < 100, id);
  assert.ok(map.url.searchParams.get("query"), id);
  assert.ok(read("assets/maps/" + map.region + (map.region === "antarctica" ? ".svg" : ".webp")).length, id);
  const article = JSON.parse(read("content-long/" + id + ".json"));
  assert.ok(!/\p{Script=Thai}/u.test(JSON.stringify(article.en.sections)), id);
  assert.ok(article.th.sections.every(section =>
    [section.heading, ...section.paragraphs].every(text => /\p{Script=Thai}/u.test(text))), id);
  for (const lang of ["th", "en"]) {
    assert.equal(article[lang].sources[0].url, event.source[1], id);
  }
  if (event.topic === "historical-figures") {
    assert.ok(th.imageCaption && event.imageCaption && th.significance.length && event.significance.length, id);
    assert.equal(article.th.sources[1].url, th.source[1], id);
  }
  if (id in illustrationPrompts) {
    assert.ok(illustrationPrompts[id].trim(), id);
    assert.ok(event.imageCaption.startsWith("AI ") && th.imageCaption.includes("ด้วย AI"), id);
    for (const { sources } of [article.th, article.en]) {
      assert.ok(sources.some(({ url }) => url.startsWith("https://creativecommons.org/licenses/by-sa/4.0")), id);
      assert.ok(!sources.some(({ url }) => url.startsWith("https://commons.wikimedia.org/wiki/File:")), id);
    }
  }
  for (const [suffix, width] of variants) {
    checkImage("assets/milestones/" + image + suffix + ".webp", width);
  }
  if (topicBanners[topicFor(event)] === id) {
    checkImage("assets/banners/optimized/" + id + ".webp", 640);
  }
}
console.log("Validated " + illustrated.length + " milestones and " + seenImages.size + " responsive images and banners.");
