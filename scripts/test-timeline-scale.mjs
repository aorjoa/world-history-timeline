import assert from "node:assert/strict";
import { createTimelineScale, minCompactPixelsPerUnit, maxCompactPixelsPerUnit } from "../dist/timeline-scale.js";
import { events } from "../dist/history.js";
import { eras } from "../dist/eras.js";
import { toAxis } from "../dist/dates.js";

const limits = { start: toAxis(-4000), end: 2026 };
const gap = 6;
const near = (a, b) => assert(Math.abs(a - b) < 1e-7, `${a} != ${b}`);

function verify(list, columns, periods = []) {
  const scale = createTimelineScale(limits, list, periods, columns, gap);
  for (const axis of scale.landmarks) near(scale.toAxis(scale.toUnits(axis)), axis);
  for (const pixels of [minCompactPixelsPerUnit, maxCompactPixelsPerUnit]) {
    const inset = Math.max(20, ...columns.flat().map(({ height }) => height / 2 + 6));
    const blocks = new Map();
    for (const points of columns) {
      let bottom = 0;
      let previousAxis;
      for (const { axis, height } of points) {
        const anchor = inset + scale.toUnits(axis) * pixels;
        const top = Math.max(6, bottom + gap, anchor - height / 2);
        // Only events in the SAME year may stack away from the ruler anchor.
        if (axis !== previousAxis) near(top + height / 2, anchor);
        assert(top >= bottom + gap - 1e-7);
        const bounds = blocks.get(axis) ?? { top: Infinity, bottom: -Infinity };
        bounds.top = Math.min(bounds.top, top);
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
      const id = key === "topic" ? event.group + ":" + event.topic : event[key];
      if (!columns.has(id)) columns.set(id, []);
      columns.get(id).push({ axis: toAxis(event.year), height });
    }
    verify(events, [...columns.values()], eras);
  }
}
const linear = createTimelineScale(limits);
near(linear.toUnits(700) - linear.toUnits(600), 100);
near(linear.toAxis(linear.toUnits(-527)), -527);
console.log("PASS: shared year anchors, dense same-year blocks, all data column views, wrapped cards, zoom bounds and linear scale.");
