export function toAxis(year) {
  return year < 0 ? year + 1 : year;
}

export function toYear(axis) {
  const value = Math.round(axis);
  return value <= 0 ? value - 1 : value;
}

// Keep range inputs in calendar years, even when the ruler shows approximate ages.
export function yearNumber(year) {
  return year <= -10000 ? Math.abs(year).toLocaleString("en-US") : String(Math.abs(year));
}

// Deep-time anchors are rounded ages. The late prehistoric entries use
// calendar years with a 2000-year offset to match their archaeological dates.
const ageUnits = [
  [1e9, "พันล้าน", "billion"], [1e6, "ล้าน", "million"],
  [1e5, "แสน", null], [1e4, "หมื่น", null], [1e3, "พัน", "thousand"],
];

export function ageLabel(year, language = "en", short = false) {
  const age = -year + (year > -1000000 ? 2000 : 0);
  const thai = language === "th";
  const [size, th, en] = ageUnits.find(([value, , unit]) => age >= value && (thai || unit));
  const number = Number((age / size).toFixed(3));
  if (thai) return number + " " + th + "ปีก่อน";
  if (short) return number + " " + ({ billion: "Ga", million: "Ma", thousand: "ka" })[en];
  return number + " " + en + " years ago";
}

export function ageRange(first, last, language) {
  const a = ageLabel(first, language, true);
  const b = ageLabel(last, language, true);
  if (a === b) return a;
  return (a.split(" ")[1] === b.split(" ")[1] ? a.split(" ")[0] : a) + "–" + b;
}

export function yearLabel(year) {
  return yearNumber(year) + (year < 0 ? " BCE" : " CE");
}

export function eventDate(event) {
  return event.date ?? yearLabel(event.year);
}

export function rangeLabel(range) {
  return yearLabel(toYear(range.start)) + " – " + yearLabel(toYear(range.end));
}

export function parseYear(text) {
  const input = text.trim().replace(/[๐-๙]/g, digit => String("๐๑๒๓๔๕๖๗๘๙".indexOf(digit)));
  const age = /^(\d+(?:\.\d+)?)\s*(พันล้าน|ล้าน|แสน|หมื่น|พัน|billion|million|thousand|ga|ma|ka)\s*(?:ปีก่อน|years ago)?$/i.exec(input);
  if (age) {
    const unit = age[2].toLowerCase();
    const factor = ({ ga: 1e9, ma: 1e6, ka: 1e3 })[unit] ??
      ageUnits.find(([, th, en]) => unit === th || unit === en)[0];
    const years = Math.round(Number(age[1]) * factor);
    if (!years || years === 2000 || years > 3500000000) return null;
    return years >= 1000000 ? -years : 2000 - years;
  }
  const clean = input
    .replace(/(?:ปี)?ก่อน\s*ค\.?ศ\.?/g, " BCE").replace(/ค\.?ศ\.?/g, " CE")
    .toUpperCase().replace(/[.,]/g, "").replace(/^\s*(CE|AD)\s*(\d+)/, "$2 $1").trim();
  const match = /^([+-]?\d{1,10})\s*(BCE|BC|CE|AD)?$/.exec(clean);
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
  const options = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000,
    10000, 20000, 50000, 100000, 200000, 500000, 1000000, 2000000, 5000000, 10000000,
    2e7, 5e7, 1e8, 2e8, 5e8, 1e9, 2e9, 5e9];
  // Interpolated dates can make a 400-year span differ by a tiny fraction.
  // Keep that rounding noise from switching between two tick intervals.
  const tolerance = Math.max(1, minimumStep) * 1e-9;
  let step = options.find((candidate) => candidate + tolerance >= minimumStep) ?? options.at(-1);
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
