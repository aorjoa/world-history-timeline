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
  const clean = text.trim().toUpperCase().replace(/[.,]/g, "");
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

export function timelineTicks(range, width) {
  const maxTicks = Math.max(2, Math.floor(width / 88));
  const minimumStep = (range.end - range.start) / maxTicks;
  const options = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000];
  const step = options.find((candidate) => candidate >= minimumStep) ?? 5000;
  const years = [];
  const first = Math.ceil(toYear(range.start) / step) * step;
  for (let year = first; year <= toYear(range.end); year += step) {
    if (year !== 0) years.push(year);
  }
  if (!years.length) return [toYear(range.start), toYear(range.end)];
  for (const endpoint of [toYear(range.start), toYear(range.end)]) {
    const near = years.some((year) => Math.abs(toAxis(year) - toAxis(endpoint)) < step * 0.6);
    if (!near) years.push(endpoint);
  }
  return years.sort((a, b) => a - b);
}
