import { timelineTicks, toAxis, toYear } from "./dates.js?v=stable-grid";

const roundYears = [1000, 500, 100, 50, 10, 5, 1];
const tickPriority = (year) => year === 1 ? -1 : roundYears.findIndex((interval) => year % interval === 0);

export function createRuler({ container, formatYear, limits }) {
  const ticks = new Map();
  container.innerHTML = '<div class="axis-track"></div><div class="ruler-ticks"></div>' +
    '<div class="selection-line" hidden></div><div class="ruler-selection" hidden><strong></strong></div>';
  const layer = container.querySelector(".ruler-ticks");

  return {
    render(range, { depth, top, position, scale }) {
      const candidates = timelineTicks(range, depth, { spacing: 62, overscan: 1 }).filter((year) =>
        toAxis(year) >= limits.start && toAxis(year) <= limits.end);
      let years = candidates;
      if (scale.landmarks.length) {
        // Label actual milestones and the years covered by an era. The spaces
        // between them are for the cards and do not represent elapsed time.
        const dates = [];
        for (const axis of scale.landmarks) {
          if (axis < range.start - 1e-7) continue;
          if (axis > range.end + 1e-7) break;
          dates.push(toYear(axis));
        }
        const coveredYears = candidates.filter((year) => scale.yearIsCovered(toAxis(year)));
        coveredYears.sort((a, b) => tickPriority(a) - tickPriority(b));
        years = [...new Set([...dates, ...coveredYears])].filter((year) => {
          const y = position(toAxis(year));
          return y >= top - .01 && y <= top + depth + .01;
        });
      }
      const retained = new Set(years);
      for (const year of years) {
        let tick = ticks.get(year);
        if (!tick) {
          const element = document.createElement("div");
          element.className = "tick";
          element.dataset.year = String(year);
          const label = document.createElement("span");
          element.appendChild(label);
          layer.appendChild(element);
          tick = { element, label };
          ticks.set(year, tick);
        }
        const caption = formatYear(year);
        if (tick.label.textContent !== caption) tick.label.textContent = caption;
        const y = position(toAxis(year));
        tick.element.style.setProperty("--tick-y", y + "px");
        tick.element.style.opacity = y >= top - .01 && y <= top + depth + .01 ? "1" : "0";
      }
      for (const [year, tick] of ticks) {
        if (!retained.has(year)) {
          tick.element.remove();
          ticks.delete(year);
        }
      }
      // Measure wrapped date labels together before deciding which ones fit.
      const bounds = years.map((year) => ({
        tick: ticks.get(year), y: position(toAxis(year)), height: ticks.get(year).label.offsetHeight,
      }));
      const placed = [];
      for (const bound of bounds) {
        const overlaps = placed.some((other) => Math.abs(bound.y - other.y) <
          Math.max(34, (bound.height + other.height) / 2 + 6));
        bound.tick.label.style.visibility = overlaps ? "hidden" : "";
        if (!overlaps) placed.push(bound);
      }
    },
  };
}
