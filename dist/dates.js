export function toAxis(year) {
  return year < 0 ? year + 1 : year;
}

export function toYear(axis) {
  const value = Math.round(axis);
  return value <= 0 ? value - 1 : value;
}

export function yearLabel(year) {
  return Math.abs(year) + (year < 0 ? " BCE" : " CE");
}

export function eventDate(event) {
  return event.date ?? yearLabel(event.year);
}

export function rangeLabel(range) {
  return yearLabel(toYear(range.start)) + " – " + yearLabel(toYear(range.end));
}

export function parseYear(text) {
  const clean = text.trim().replace(/[๐-๙]/g, (digit) => String("๐๑๒๓๔๕๖๗๘๙".indexOf(digit)))
    .replace(/(?:ปี)?ก่อน\s*ค\.?ศ\.?/g, " BCE").replace(/ค\.?ศ\.?/g, " CE")
    .toUpperCase().replace(/[.,]/g, "").replace(/^\s*(CE|AD)\s*(\d+)/, "$2 $1").trim();
  const match = /^([+-]?\d{1,4})\s*(BCE|BC|CE|AD)?$/.exec(clean);
  if (!match) return null;
  const number = Number(match[1]);
  const era = match[2];
  if (!number || (number < 0 && (era === "AD" || era === "CE"))) return null;
  return era === "BCE" || era === "BC" ? -Math.abs(number) : number;
}

export function fitRange(start, end, limits) {
  const span = Math.min(limits.end - limits.start, Math.max(1, Math.round(end - start)));
  const left = Math.max(limits.start, Math.min(limits.end - span, Math.round(start)));
  return { start: left, end: left + span };
}

export function timelineTicks(range, width, { spacing = 88, overscan = 0 } = {}) {
  const maxTicks = Math.max(1, Math.floor(width / spacing));
  const minimumStep = (range.end - range.start) / maxTicks;
  const options = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000];
  // Interpolated dates can make a 400-year span differ by a tiny fraction.
  // Keep that rounding noise from switching between two tick intervals.
  const tolerance = Math.max(1, minimumStep) * 1e-9;
  let step = options.find((candidate) => candidate + tolerance >= minimumStep) ?? 5000;
  if (maxTicks === 1 && step > range.end - range.start + tolerance) {
    step = options.findLast((candidate) => candidate <= range.end - range.start + tolerance) ?? 1;
  }
  const years = [];
  const first = (Math.floor(toYear(range.start) / step) - overscan) * step;
  const last = (Math.ceil(toYear(range.end) / step) + overscan) * step;
  for (let year = first; year <= last; year += step) {
    if (year !== 0 && (overscan || (toAxis(year) >= range.start - tolerance && toAxis(year) <= range.end + tolerance))) years.push(year);
  }
  if (range.start <= 1 && range.end >= 1 && !years.includes(1)) years.push(1);
  return years.sort((a, b) => a - b);
}
