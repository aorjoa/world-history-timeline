import assert from "node:assert/strict";
import { createTimelineScale, minCompactPixelsPerUnit, maxCompactPixelsPerUnit } from "../dist/timeline-scale.js";
import { events } from "../dist/history.js";
import { eras } from "../dist/eras.js";
import { milestoneGroup, milestoneGroupById, milestoneGroupPanels } from "../dist/milestone-groups.js";
import { topicFor } from "../dist/topics.js";
import { toAxis } from "../dist/dates.js";

const limits = { start: toAxis(-4000), end: 2026 };
const gap = 6;
const near = (a, b) => assert(Math.abs(a - b) < 1e-7, `${a} != ${b}`);

function verify(list, columns, periods = []) {
  const scale = createTimelineScale(limits, list, periods, columns, gap);
  for (const axis of scale.landmarks) near(scale.toAxis(scale.toUnits(axis)), axis);
  for (const pixels of [minCompactPixelsPerUnit, maxCompactPixelsPerUnit]) {
    const inset = Math.max(20, ...columns.flat().map(({ height, axis, before = 0 }) => height / 2 + 6 + (axis === scale.start ? before : 0)));
    const blocks = new Map();
    for (const points of columns) {
      let bottom = 0;
      let previousAxis;
      for (const { axis, height, before = 0 } of points) {
        const anchor = inset + scale.toUnits(axis) * pixels;
        const top = Math.max(6, bottom + gap + before, anchor - height / 2);
        // Only events in the SAME year may stack away from the ruler anchor.
        if (axis !== previousAxis) near(top + height / 2, anchor);
        assert(top - before >= bottom + gap - 1e-7);
        const bounds = blocks.get(axis) ?? { top: Infinity, bottom: -Infinity };
        bounds.top = Math.min(bounds.top, top - before);
        bounds.bottom = Math.max(bounds.bottom, top + height);
        blocks.set(axis, bounds);
        bottom = top + height;
        previousAxis = axis;
      }
    }
    const dates = [...blocks].sort(([a], [b]) => a - b);
    // A dense early-year block must clear the NEXT year even in another column.
    for (let i = 1; i < dates.length; i++) {
      assert(dates[i][1].top >= dates[i - 1][1].bottom + gap - 1e-7);
    }
  }
  return scale;
}

// Regression: many Buddhist events once drifted alongside an empire in 700 CE.
const early = Array.from({ length: 9 }, (_, i) => ({ year: -528 + Math.floor(i / 3) }));
const later = [{ year: 700 }, { year: 752 }];
const regression = verify([...early, ...later], [
  early.map(({ year }, i) => ({ axis: toAxis(year), height: i % 2 ? 76 : 44 })),
  later.map(({ year }) => ({ axis: toAxis(year), height: 44 })),
]);
assert(regression.toUnits(toAxis(-526)) < regression.toUnits(700));
verify([{ year: 700 }, { year: 700 }], [
  [{ axis: 700, height: 44 }], [{ axis: 700, height: 112 }],
]);
for (const height of [44, 80, 140]) {
  for (const key of ["group", "topic", "region"]) {
    const columns = new Map();
    for (const event of events) {
      const id = key === "topic" ? event.group + ":" + topicFor(event) : event[key];
      if (!columns.has(id)) columns.set(id, []);
      columns.get(id).push({ events: [event], axis: toAxis(event.year), height });
    }
    for (const points of columns.values()) {
      const panels = milestoneGroupPanels(points);
      const ranges = [...new Set(panels.values())].sort((a, b) => a.first - b.first);
      ranges.forEach(({ first, last, group }, index) => {
        assert(first <= last && (index === 0 || ranges[index - 1].last < first));
        assert.equal(milestoneGroup(points[first].events[0]), group);
        points[first].before = height > 80 ? 66 : 40;
      });
    }
    verify(events, [...columns.values()], eras);
  }
}
for (const event of events) {
  const group = milestoneGroup(event);
  if (!group) continue;
  assert.equal(milestoneGroupById(group.id), group);
  assert(group.members.includes(event.id));
  assert(group.members.length >= 2);
  assert.equal(new Set(group.members).size, group.members.length);
}
assert.equal(milestoneGroupById("three-kingdoms").members.length, 5);
const life = milestoneGroupById("buddha-lifetime").members;
assert.equal(life.length, 45);
for (const id of ["kevattas-bird", "raft-teaching", "anatha-debt", "shopkeeper-trust", "dighajanu-livelihood"]) assert(life.includes(id));
for (const id of ["vassakara-vajji", "pataligama-crossing", "ananda-water", "malla-families", "subhadda-disciple", "sigala-directions", "upali-nalanda", "vasettha-birth", "rahula-mirror", "kasi-plough"]) assert(life.includes(id));
for (const id of ["pukkusati-potter", "assalayana-yona", "anatha-first-meeting", "pasenadi-young", "licchavi-mango", "ambapali-grove", "pukkusa-cloth"]) assert(life.includes(id));
const linear = createTimelineScale(limits);
near(linear.toUnits(700) - linear.toUnits(600), 100);
near(linear.toAxis(linear.toUnits(-527)), -527);
console.log("PASS: shared year anchors, dense same-year blocks, all data column views, wrapped cards, group heading clearance, group membership, zoom bounds and linear scale.");
