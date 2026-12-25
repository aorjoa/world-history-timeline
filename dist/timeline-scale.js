import { toAxis } from "./dates.js?v=stable-grid";

// Between entries, leave room for the next card without drawing the missing years.
const milestoneSpacing = 24;
export const minCompactPixelsPerUnit = 44 / milestoneSpacing;
export const maxCompactPixelsPerUnit = 56 / milestoneSpacing;

export function createTimelineScale({ start, end }, events = [], eras = [], columns = [], cardGap = 6) {
  if (!events.length && !eras.length) {
    return { start, end, total: end - start, landmarks: [], toUnits: (axis) => axis - start, toAxis: (units) => units + start };
  }

  const eraRanges = eras.map(({ from, to }) => [Math.max(start, toAxis(from)), Math.min(end, toAxis(to))]);
  const landmarks = [...new Set([...events.map(({ year }) => toAxis(year)), ...eraRanges.flat()])].sort((a, b) => a - b);
  // A single milestone still needs a scrollable coordinate range for zoom and navigation.
  const dates = landmarks.length > 1 ? landmarks :
    landmarks[0] < end ? [landmarks[0], landmarks[0] + 1] : [landmarks[0] - 1, landmarks[0]];
  // Era boundaries share the compact spacing so long eras do not reopen empty gaps.
  // Reserve room on one shared axis, rather than pushing each column's cards
  // independently into later years. Same-year cards share an anchor and stack
  // within that year's block; the next date clears the deepest column.
  const byDate = new Map();
  columns.forEach((points, column) => {
    for (const point of points) {
      if (!byDate.has(point.axis)) byDate.set(point.axis, new Map());
      const groups = byDate.get(point.axis);
      if (!groups.has(column)) groups.set(column, []);
      groups.get(column).push({ height: point.height, before: point.before ?? 0 });
    }
  });
  let previousBottom;
  const positions = [];
  for (const date of dates) {
    const groups = byDate.get(date) ?? new Map();
    let position = positions.length ? positions.at(-1) + milestoneSpacing : 0;
    if (previousBottom !== undefined) {
      const firstClearance = Math.max(0, ...[...groups.values()].map(([first]) => first.height / 2 + first.before));
      position = Math.max(position, previousBottom + (cardGap + firstClearance) / minCompactPixelsPerUnit);
    }
    positions.push(position);
    previousBottom = position;
    for (const cards of groups.values()) {
      const [first, ...stack] = cards;
      const blockBelowAnchor = stack.reduce((sum, card) => sum + cardGap + card.before + card.height, first.height / 2);
      previousBottom = Math.max(previousBottom, position + blockBelowAnchor / minCompactPixelsPerUnit);
    }
  }

  function interpolate(value, input, output) {
    let low = 0;
    let high = input.length - 1;
    while (high - low > 1) {
      const index = (low + high) >> 1;
      if (input[index] <= value) low = index;
      else high = index;
    }
    const fraction = (value - input[low]) / (input[high] - input[low]);
    return output[low] + fraction * (output[high] - output[low]);
  }

  return {
    start: dates[0],
    end: dates.at(-1),
    total: positions.at(-1),
    landmarks,
    yearIsCovered: (axis) => eraRanges.some(([from, to]) => axis >= from && axis <= to),
    toUnits(axis) {
      return interpolate(axis, dates, positions);
    },
    toAxis(units) {
      return interpolate(units, positions, dates);
    },
  };
}

// A full linear timeline at century zoom would exceed browser scroll limits.
// Keep the viewport and its neighbours linear, reserving a smaller, reversible
// scroll track for distant years. Rebuild around the new date on a long jump.
export function createLinearScale({ start, end }, range) {
  const padding = Math.max(1, range.end - range.start) * 800;
  const linearStart = Math.max(start, range.start - padding);
  const linearEnd = Math.min(end, range.end + padding);
  const left = Math.min(padding, linearStart - start);
  const right = left + (linearEnd - linearStart);
  const total = right + Math.min(padding, end - linearEnd);
  return {
    start, end, total, linearStart, linearEnd, landmarks: [],
    toUnits(axis) {
      if (axis < linearStart && left) return left * (axis - start) / (linearStart - start);
      if (axis > linearEnd && total > right) return right + (total - right) * (axis - linearEnd) / (end - linearEnd);
      return left + (axis - linearStart);
    },
    toAxis(units) {
      if (units < left && left) return start + (linearStart - start) * units / left;
      if (units > right && total > right) return linearEnd + (end - linearEnd) * (units - right) / (total - right);
      return linearStart + (units - left);
    },
  };
}
