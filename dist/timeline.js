import { events, groups, lanes, periods, present } from "./history.js";
import { toAxis, toYear, yearLabel, eventDate, rangeLabel, parseYear, fitRange, timelineTicks } from "./dates.js";
import { icon, mountIcons } from "./icons.js";

const $ = (selector) => document.querySelector(selector);
const workspace = $(".workspace");
const timeline = $("#timeline");
const ruler = $("#ruler");
const laneContainer = $("#lanes");
const detail = $("#detail");
const search = $("#event-search");
const searchResults = $("#search-results");
const region = $("#region");
const rangeDialog = $("#range-dialog");
const eventDialog = $("#event-dialog");
const shareDialog = $("#share-dialog");
const byId = new Map(events.map((event) => [event.id, event]));
const defaultGroups = Object.keys(groups).filter((name) => name !== "others");
const regions = [...new Set(events.map((event) => event.region))].sort();
const openingRange = { start: toAxis(-800), end: toAxis(-400) };
const limits = { start: toAxis(-3000), end: toAxis(present) };
const openingEvent = "birth-of-confucius";
const compactDetail = matchMedia("(max-width: 680px)");
const compactToolbar = matchMedia("(max-width: 790px)");
const escaping = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => escaping[character]);
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(value, maximum));

let state = readView();
let plotWidth = 0;
let timelineHeight = 0;
let detailExpanded = false;
let frame = 0;
let toastTimer = 0;
let matches = [];
let activeMatch = -1;
let drag = null;
let clusterEvents = new Map();

mountIcons();
const fullSearchPlaceholder = search.placeholder;
function updateSearchPlaceholder() {
  search.placeholder = compactToolbar.matches ? "Search timeline…" : fullSearchPlaceholder;
}
compactToolbar.addEventListener("change", updateSearchPlaceholder);
updateSearchPlaceholder();
region.insertAdjacentHTML("beforeend", regions.map((name) => '<option value="' + escape(name) + '">' + escape(name) + "</option>").join(""));
$("#groups").innerHTML = Object.entries(groups).map(([key, group]) =>
  '<button class="group-button" type="button" data-group="' + key + '" style="--group-color:' + group.color + '" aria-pressed="false">' +
  icon(group.icon) + '<span>' + group.label + (key === "others" ? '<span class="group-long"> (e.g., Cultures)</span>' : "") + '</span>' +
  '<span class="group-check" aria-hidden="true">' + icon("check") + "</span></button>"
).join("");

function readView() {
  const params = new URLSearchParams(location.search);
  const from = parseYear(params.get("from") ?? "");
  const to = parseYear(params.get("to") ?? "");
  const validRange = from !== null && to !== null && from >= -3000 && to <= present && from < to;
  const savedRegion = params.get("region");
  const savedGroups = params.has("groups")
    ? params.get("groups").split(",").filter((name) => Object.hasOwn(groups, name))
    : defaultGroups;
  const event = params.has("event") ? params.get("event") : openingEvent;
  return {
    range: validRange ? { start: toAxis(from), end: toAxis(to) } : { ...openingRange },
    region: regions.includes(savedRegion) ? savedRegion : "all",
    groups: new Set(savedGroups),
    event: byId.has(event) ? event : null,
  };
}

function currentSelection() {
  const event = byId.get(state.event);
  return event && matchesFilters(event) ? event : null;
}

function matchesFilters(event) {
  return state.groups.has(event.group) && (state.region === "all" || state.region === event.region);
}

function span() {
  return state.range.end - state.range.start;
}

function inView(axis) {
  return axis >= state.range.start && axis <= state.range.end;
}

function axisRatio(axis) {
  return (axis - state.range.start) / span();
}

function percent(axis) {
  return (axisRatio(axis) * 100).toFixed(4) + "%";
}

function showStatus(message) {
  const node = $("#status");
  node.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.textContent = ""; }, 3300);
}

function updateToolbar() {
  for (const button of $("#groups").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", state.groups.has(button.dataset.group));
  }
  region.value = state.region;
  $("#range-value").textContent = rangeLabel(state.range);
  $("#zoom-reset").textContent = Math.round(400 / span() * 100) + "%";
  $("#zoom-in").disabled = span() <= 1;
  $("#zoom-out").disabled = span() >= limits.end - limits.start;
  $("#earlier").disabled = state.range.start === limits.start;
  $("#later").disabled = state.range.end === limits.end;
}

function renderRuler(selection) {
  const selectedAxis = selection ? toAxis(selection.year) : null;
  const ticks = timelineTicks(state.range, plotWidth).map((year) =>
    '<div class="tick' + (toAxis(year) === state.range.end ? " at-end" : "") + '" style="--x:' +
      percent(toAxis(year)) + '"><span>' + yearLabel(year) + "</span></div>"
  ).join("");
  const indicator = selectedAxis !== null && inView(selectedAxis)
    ? selectionLine(selectedAxis) + '<div class="ruler-selection" style="--x:' + percent(selectedAxis) + '"><strong>' + escape(eventDate(selection)) + "</strong></div>"
    : "";
  ruler.innerHTML = '<div class="axis-track"></div>' + ticks + indicator;
}

function selectionLine(axis) {
  return '<div class="selection-line" aria-hidden="true" style="--x:' + percent(axis) + '"></div>';
}

function headingAt(lane, year) {
  return lanes[lane].headings.findLast(([from]) => year >= from) ?? lanes[lane].headings[0];
}

function visiblePeriods(lane) {
  if (state.region !== "all" && lanes[lane].region !== state.region) return [];
  const opening = state.range.start === openingRange.start && state.range.end === openingRange.end;
  return periods[lane].filter(([from, to, , group, , hideAtOpening]) =>
    state.groups.has(group) && !(opening && hideAtOpening) &&
    toAxis(from) < state.range.end && toAxis(to) > state.range.start
  );
}

function periodBar([from, to, title, , level = 0]) {
  const start = Math.max(toAxis(from), state.range.start);
  const end = Math.min(toAxis(to), state.range.end);
  const width = axisRatio(end) - axisRatio(start);
  if (width * plotWidth < 8) return "";
  const fontSize = clamp(window.innerWidth * .0112, 12, 18.24);
  const visibleTitle = width * plotWidth < title.length * fontSize * .54 + 14 ? title.split(" (")[0] : title;
  const style = "--x:" + percent(start) + ";--w:" + (width * 100) + "%;--level:" + level;
  return '<span class="period-bar' + (level ? " secondary" : "") + '" style="' + style + '" title="' +
    escape(title) + '" aria-label="' + escape(title) + '">' + escape(visibleTitle) + "</span>";
}

function markerGroups(list, selected) {
  const crowdDistance = span() > 600 || plotWidth < 440 ? 24 : 0;
  const markers = [];
  for (const event of list) {
    const axis = toAxis(event.year);
    const previous = markers.at(-1);
    const canGroup = previous && previous.events[0].id !== selected?.id && event.id !== selected?.id;
    const distance = previous ? (axis - previous.axis) / span() * plotWidth : Infinity;
    if (canGroup && (distance < crowdDistance || distance === 0)) {
      previous.events.push(event);
    } else {
      markers.push({ axis, events: [event] });
    }
  }
  return markers;
}

function labelPosition(point, placed, barsEnd, height, y, width, labelHeight, preferLeft) {
  const rightX = point + 11;
  const leftX = point - width - 11;
  const positions = preferLeft ? [leftX, rightX] : [rightX, leftX];
  const offsets = [-20, 6, -45, -4, 21, -60, -32];
  for (const offset of offsets) {
    for (const x of positions) {
      const top = clamp(y + offset, barsEnd, Math.max(barsEnd, height - labelHeight - 3));
      const overlap = placed.some((box) =>
        x < box.x + box.width + 5 && x + width + 5 > box.x &&
        top < box.top + box.height + 3 && top + labelHeight + 3 > box.top
      );
      if (x >= 0 && x + width <= plotWidth + 10 && !overlap) {
        return { x, top, width, height: labelHeight };
      }
    }
  }
  return null;
}

function layoutMarkers(lane, list, bars, selected, rowHeight, barSize) {
  const markers = markerGroups(list, selected);
  const lastBar = Math.max(...bars.map((bar) => bar[4] ?? 0));
  const barsEnd = bars.length ? barSize.top + barSize.height + lastBar * barSize.step + 3 : 5;
  const baseY = clamp(Math.max(barsEnd + 15, rowHeight * .55), 14, rowHeight - 15);
  const placed = [];
  let previous = null;
  for (const marker of markers) {
    marker.x = axisRatio(marker.axis) * plotWidth;
    marker.y = baseY;
    if (previous && Math.abs(marker.x - previous.x) < 22) {
      marker.y = previous.y === baseY ? Math.min(rowHeight - 17, baseY + 26) : baseY;
    }
    previous = marker;
  }

  const priority = (marker) => marker.events[0].id === selected?.id ? 2 : marker.events[0].featured ? 1 : 0;
  for (const marker of [...markers].sort((a, b) => priority(b) - priority(a))) {
    if (marker.events.length > 1) continue;
    const event = marker.events[0];
    const wide = plotWidth >= 500;
    const emphasize = event.id === selected?.id || (event.featured && wide);
    if (span() > 950 && !emphasize) continue;
    const title = event.shortTitle ?? event.title;
    const preferredWidth = Math.max(82, (title.length * 7) / (title.length > 22 ? 1.50 : 1) + 12);
    const width = Math.min(emphasize ? 210 : 158, Math.max(emphasize ? 105 : 76, plotWidth * .43), Math.max(emphasize && wide ? 176 : 82, preferredWidth));
    const lines = Math.min(4, Math.ceil(title.length * (wide ? 6.6 : 5.7) / (width - (emphasize ? 19 : 7))));
    const fullLabelHeight = (lines + 1) * (wide ? 17 : 15) + (emphasize ? 13 : 2);
    const compactLabel = fullLabelHeight > rowHeight - barsEnd - 3;
    if (compactLabel && event.id !== selected?.id) continue;
    const labelHeight = compactLabel ? 25 : fullLabelHeight;
    const nearbyButtons = markers.filter((other) => other !== marker).map((other) => {
      const radius = other.events.length > 1 ? 13 : 7;
      return { x: other.x - radius, top: other.y - radius, width: radius * 2, height: radius * 2 };
    });
    const avoid = [...placed, ...nearbyButtons];
    const label = labelPosition(marker.x, avoid, barsEnd, rowHeight, marker.y, width, labelHeight, event.featured) ??
      (event.id === selected?.id ? {
        x: clamp(marker.x - width / 2, 0, Math.max(0, plotWidth - width)),
        top: clamp(marker.y - labelHeight, barsEnd, Math.max(barsEnd, rowHeight - labelHeight - 3)),
        width,
        height: labelHeight,
      } : null);
    if (label) {
      placed.push(label);
      marker.label = label;
      marker.compactLabel = compactLabel;
    }
    marker.emphasize = emphasize;
  }

  return markers.map((marker, index) => {
    const style = "--x:" + percent(marker.axis) + ";--y:" + marker.y + "px";
    if (marker.events.length > 1) {
      const key = lane + "-" + index;
      clusterEvents.set(key, marker.events);
      return '<div class="event-point" style="' + style + '"><button class="event-button cluster-button" type="button" data-cluster="' + key +
        '" aria-label="Show ' + marker.events.length + ' nearby events"><span class="event-count">+' + marker.events.length + "</span></button></div>";
    }
    const event = marker.events[0];
    const isSelected = selected?.id === event.id;
    let label = "";
    if (marker.label) {
      const box = marker.label;
      const labelStyle = "--label-x:" + (box.x - marker.x) + "px;--label-y:" + (box.top - marker.y) + "px;--label-w:" + box.width + "px";
      label = '<span class="event-label' + (marker.emphasize ? " emphasized" : "") + (marker.compactLabel ? " compact-label" : "") + '" style="' + labelStyle + '" data-event="' + event.id +
        '" aria-hidden="true"><strong>' + escape(eventDate(event)) + "</strong><span>" + escape(event.shortTitle ?? event.title) + "</span></span>";
    }
    const accessibleName = escape(eventDate(event) + ", " + event.title);
    return '<div class="event-point' + (isSelected ? " has-selection" : "") + '" style="' + style +
      '"><button class="event-button' + (isSelected ? " selected" : "") + '" type="button" data-event="' + event.id +
      '" aria-label="' + accessibleName + '" title="' + accessibleName + '" aria-pressed="' + isSelected + '"></button>' + label + "</div>";
  }).join("");
}

function renderTimeline() {
  frame = 0;
  const focused = document.activeElement?.dataset.event;
  const laneScroll = laneContainer.scrollTop;
  plotWidth = Math.max(80, ruler.getBoundingClientRect().width);
  timelineHeight = timeline.getBoundingClientRect().height;
  const selection = currentSelection();
  const selectedAxis = selection ? toAxis(selection.year) : null;
  const indicator = selectedAxis !== null && inView(selectedAxis) ? selectionLine(selectedAxis) : "";
  const middleYear = toYear((state.range.start + state.range.end) / 2);
  const viewport = window.innerWidth;
  const visibleEvents = events.filter((event) => matchesFilters(event) && inView(toAxis(event.year)));
  const rows = Object.keys(lanes).map((lane) => {
    const list = visibleEvents.filter((event) => event.lane === lane);
    const bars = visiblePeriods(lane);
    return { lane, list, bars };
  });
  const hasContent = rows.some((row) => row.list.length || row.bars.length);
  clusterEvents = new Map();
  updateToolbar();
  renderRuler(selection);
  timeline.classList.toggle("some-selection", Boolean(selection));

  if (!hasContent) {
    laneContainer.innerHTML = '<div class="empty-timeline"><h2>No entries in this view</h2><p>Try a wider date range or change the filters.</p>' +
      '<button type="button" class="pill" data-show-all>Show all groups and regions</button></div>';
    return;
  }

  const visibleRows = rows.filter(({ lane, list, bars }) =>
    list.length || bars.length || (lane !== "connections" && state.region === "all" && state.groups.size >= 4)
  );
  laneContainer.innerHTML = visibleRows.map(({ lane, bars }) => {
    const roomy = ["buddhism", "china", "persia"].includes(lane) || bars.some((bar) => bar[4]);
    const [, title, area] = headingAt(lane, middleYear);
    return '<section class="lane ' + lane + (roomy ? " roomy" : "") + '" aria-labelledby="heading-' + lane + '">' +
      '<div class="ridge" aria-hidden="true"></div><div class="ridge near" aria-hidden="true"></div><div class="lane-art" aria-hidden="true"></div>' +
      '<div class="lane-heading">' + icon(lanes[lane].icon) + '<div><h2 id="heading-' + lane + '">' + escape(title) +
      '</h2><p title="' + escape(area) + '">(' + escape(area) + ')</p></div></div><div class="plot"></div></section>';
  }).join("");

  const metrics = getComputedStyle(workspace);
  const barSize = {
    top: parseFloat(metrics.getPropertyValue("--period-top")),
    height: parseFloat(metrics.getPropertyValue("--period-height")),
    step: parseFloat(metrics.getPropertyValue("--period-step")),
  };
  const plots = Array.from(laneContainer.querySelectorAll(".plot"), (plot) => ({ plot, height: plot.clientHeight }));
  visibleRows.forEach(({ lane, list, bars }, index) => {
    const { plot, height } = plots[index];
    const markerMarkup = layoutMarkers(lane, list, bars, selection, height, barSize);
    let showList = "";
    if (list.length > 1 && (span() > 950 || (viewport < 480 && list.length > 3))) {
      const key = lane + "-all";
      clusterEvents.set(key, list);
      showList = '<button class="more-events" type="button" data-cluster="' + key + '">' + list.length + " events</button>";
    }
    plot.innerHTML = indicator + bars.map(periodBar).join("") + markerMarkup + showList;
  });
  laneContainer.scrollTop = laneScroll;
  if (focused) laneContainer.querySelector('button[data-event="' + CSS.escape(focused) + '"]')?.focus({ preventScroll: true });
}

function renderDetail() {
  const chosen = currentSelection();
  workspace.classList.toggle("detail-closed", !chosen);
  detail.hidden = !chosen;
  if (!chosen) {
    detailExpanded = false;
    detail.classList.remove("detail-expanded");
    detail.innerHTML = "";
    return;
  }
  const category = groups[chosen.group];
  const context = chosen.context ?? headingAt(chosen.lane, chosen.year)[1];
  detail.innerHTML =
    '<button class="detail-toggle" type="button" aria-controls="event-details-body" aria-expanded="' + detailExpanded + '">' +
    '<span class="detail-toggle-title">' + escape(chosen.title) + '</span><span class="detail-toggle-date">' + escape(eventDate(chosen)) +
    '</span>' + icon("chevron-down") + '</button><div class="detail-body" id="event-details-body">' +
    '<div class="detail-hero ' + chosen.lane + (chosen.portrait ? " portrait" : "") + '">' +
    '<div class="ridge" aria-hidden="true"></div><div class="ridge near" aria-hidden="true"></div>' +
    '<div class="detail-art" aria-hidden="true"></div>' + (chosen.portrait ? "" : '<span class="hero-symbol">' + icon(lanes[chosen.lane].icon) + "</span>") +
    '<button class="close-detail" type="button" aria-label="Close event details">' + icon("close") + "</button></div>" +
    '<div class="detail-content"><h2 id="event-title" tabindex="-1">' + escape(chosen.title) + '</h2><div class="date-chip">' + escape(eventDate(chosen)) +
    '</div><div class="detail-meta"><span>' + icon("temple") + "<span>" + escape(context) + '</span></span><span class="meta-category">' +
    icon(chosen.group === "philosophies" ? "lotus" : category.icon) + "<span>" + category.singular + "</span></span><span>" + icon("pin") +
    "<span>" + escape(chosen.place) + '</span></span></div><p class="detail-summary">' + escape(chosen.summary) + "</p>" +
    (chosen.note ? '<p class="detail-note">' + escape(chosen.note) + "</p>" : "") +
    '<section class="significance" aria-label="Significance"><h3>Significance</h3><ul>' +
    chosen.significance.map((item) => "<li>" + escape(item) + "</li>").join("") +
    '</ul></section><a class="source-link" href="' + escape(chosen.source[1]) + '" target="_blank" rel="noopener noreferrer">' +
    "Source · " + escape(chosen.source[0]) + '</a></div><div class="detail-landscape" aria-hidden="true"></div></div>';
  detail.classList.toggle("detail-expanded", detailExpanded);
}

function updateAll() {
  renderDetail();
  renderTimeline();
}

function scheduleRender() {
  if (!frame) frame = requestAnimationFrame(renderTimeline);
}

function setRange(start, end, immediate = true) {
  state.range = fitRange(start, end, limits);
  if (immediate) renderTimeline();
  else scheduleRender();
}

function move(direction) {
  const change = direction * Math.max(1, Math.round(span() * .65));
  setRange(state.range.start + change, state.range.end + change);
}

function zoom(factor, targetAxis) {
  const selection = currentSelection();
  const axis = selection ? toAxis(selection.year) : NaN;
  const midpoint = (state.range.start + state.range.end) / 2;
  const anchor = targetAxis ?? (inView(axis) ? axis : midpoint);
  const fraction = axisRatio(anchor);
  const newSpan = clamp(Math.round(span() * factor), 1, limits.end - limits.start);
  const left = anchor - newSpan * fraction;
  setRange(left, left + newSpan);
}

function selectEvent(event, origin = "timeline", focus = false) {
  if (!event) return;
  const axis = toAxis(event.year);
  if (origin === "search") {
    state.groups.add(event.group);
    if (state.region !== "all" && state.region !== event.region) state.region = "all";
  }
  if (!inView(axis)) {
    const size = Math.min(span(), 400);
    state.range = fitRange(axis - size / 2, axis + size / 2, limits);
  }
  state.event = event.id;
  detailExpanded = compactDetail.matches;
  updateAll();
  if (focus) $("#event-title")?.focus({ preventScroll: true });
}

function showEventList(list) {
  $("#event-list").innerHTML = list.map((event) =>
    '<button type="button" data-list-event="' + event.id + '"><span>' + escape(event.title) + "</span><small>" + escape(eventDate(event)) + "</small></button>"
  ).join("");
  eventDialog.showModal();
}

function normalize(text) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[’']/g, "");
}

const searchable = events.map((event) => ({
  event,
  title: normalize(event.title),
  keywords: normalize([event.title, event.names, event.place, event.region, eventDate(event), headingAt(event.lane, event.year)[1]].join(" ")),
}));

function renderMatches() {
  const query = normalize(search.value.trim());
  if (!query) {
    closeSearch();
    return;
  }
  const tokens = query.split(/\s+/);
  matches = searchable.filter((entry) => tokens.every((token) => entry.keywords.includes(token)))
    .sort((a, b) => Number(b.title.includes(query)) - Number(a.title.includes(query)))
    .slice(0, 12).map((entry) => entry.event);
  activeMatch = -1;
  search.removeAttribute("aria-activedescendant");
  searchResults.hidden = false;
  search.setAttribute("aria-expanded", "true");
  searchResults.innerHTML = matches.length
    ? matches.map((event, index) => '<div id="search-option-' + index + '" class="search-option" role="option" aria-selected="false" data-result="' +
      index + '"><span>' + escape(event.title) + "</span><small>" + escape(eventDate(event)) + "</small></div>").join("")
    : '<div class="search-empty" role="option" aria-disabled="true">No events found. Try a name, place, or date.</div>';
}

function highlightResult(index) {
  activeMatch = (index + matches.length) % matches.length;
  for (const option of searchResults.querySelectorAll("[data-result]")) {
    option.setAttribute("aria-selected", Number(option.dataset.result) === activeMatch);
  }
  const option = $("#search-option-" + activeMatch);
  if (option) {
    search.setAttribute("aria-activedescendant", option.id);
    option.scrollIntoView({ block: "nearest" });
  }
}

function closeSearch() {
  searchResults.hidden = true;
  search.setAttribute("aria-expanded", "false");
  search.removeAttribute("aria-activedescendant");
  matches = [];
  activeMatch = -1;
}

function chooseResult(index, focus = false) {
  const event = matches[index];
  if (!event) return;
  search.value = event.title;
  closeSearch();
  selectEvent(event, "search", focus);
}

$("#groups").addEventListener("click", (event) => {
  const button = event.target.closest("[data-group]");
  if (!button) return;
  const group = button.dataset.group;
  if (state.groups.has(group)) state.groups.delete(group);
  else state.groups.add(group);
  if (!currentSelection()) state.event = null;
  updateAll();
});

region.addEventListener("change", () => {
  state.region = region.value;
  if (!currentSelection()) state.event = null;
  updateAll();
});

search.addEventListener("input", renderMatches);
search.addEventListener("focus", () => { if (search.value.trim()) renderMatches(); });
search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSearch();
    return;
  }
  if (event.key === "Tab") {
    closeSearch();
    return;
  }
  if (searchResults.hidden || !matches.length) return;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    highlightResult(activeMatch === -1 ? (event.key === "ArrowDown" ? 0 : matches.length - 1) : activeMatch + (event.key === "ArrowDown" ? 1 : -1));
  } else if (event.key === "Enter") {
    event.preventDefault();
    chooseResult(Math.max(0, activeMatch), true);
  }
});
searchResults.addEventListener("click", (event) => {
  const result = event.target.closest("[data-result]");
  if (result) chooseResult(Number(result.dataset.result));
});
document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".search")) closeSearch();
});

$("#earlier").addEventListener("click", () => move(-1));
$("#later").addEventListener("click", () => move(1));
$("#zoom-in").addEventListener("click", () => zoom(.66));
$("#zoom-out").addEventListener("click", () => zoom(1.52));
$("#zoom-reset").addEventListener("click", () => zoom(400 / span()));

timeline.addEventListener("click", (event) => {
  const target = event.target.closest("[data-event], [data-cluster], [data-show-all]");
  if (!target) return;
  if (target.hasAttribute("data-show-all")) {
    state.region = "all";
    state.groups = new Set(Object.keys(groups));
    updateAll();
  } else if (target.dataset.cluster) {
    const list = clusterEvents.get(target.dataset.cluster);
    if (list?.length) showEventList(list);
  } else {
    selectEvent(byId.get(target.dataset.event), "timeline", event.detail === 0);
  }
});

detail.addEventListener("click", (event) => {
  const toggle = event.target.closest(".detail-toggle");
  if (toggle) {
    detailExpanded = !detailExpanded;
    detail.classList.toggle("detail-expanded", detailExpanded);
    toggle.setAttribute("aria-expanded", String(detailExpanded));
    return;
  }
  if (!event.target.closest(".close-detail")) return;
  const id = state.event;
  state.event = null;
  updateAll();
  if (event.detail === 0) {
    (laneContainer.querySelector('button[data-event="' + CSS.escape(id) + '"]') ?? timeline).focus({ preventScroll: true });
  }
});

eventDialog.addEventListener("click", (event) => {
  const row = event.target.closest("[data-list-event]");
  if (!row) return;
  eventDialog.close();
  selectEvent(byId.get(row.dataset.listEvent), "list", event.detail === 0);
});

timeline.addEventListener("keydown", (event) => {
  if (event.target !== timeline) return;
  const actions = {
    ArrowLeft: () => move(-1),
    ArrowRight: () => move(1),
    "+": () => zoom(.66),
    "=": () => zoom(.66),
    "-": () => zoom(1.52),
    Home: () => setRange(limits.start, limits.start + span()),
    End: () => setRange(limits.end - span(), limits.end),
  };
  if (Object.hasOwn(actions, event.key)) {
    event.preventDefault();
    actions[event.key]();
  }
});

timeline.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || !event.isPrimary || event.target.closest("button, [data-event]")) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, range: { ...state.range }, started: false };
});
timeline.addEventListener("pointermove", (event) => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.started && Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
  if (!drag.started && Math.abs(dx) < 7) return;
  if (!drag.started) {
    drag.started = true;
    timeline.setPointerCapture(event.pointerId);
    timeline.classList.add("is-dragging");
  }
  const offset = Math.round(-dx / plotWidth * (drag.range.end - drag.range.start));
  setRange(drag.range.start + offset, drag.range.end + offset, false);
});
function endDrag(event) {
  if (drag?.id !== event.pointerId) return;
  drag = null;
  timeline.classList.remove("is-dragging");
}
timeline.addEventListener("pointerup", endDrag);
timeline.addEventListener("pointercancel", endDrag);
timeline.addEventListener("lostpointercapture", endDrag);
timeline.addEventListener("pointerleave", (event) => { if (!drag?.started) endDrag(event); });

timeline.addEventListener("wheel", (event) => {
  if (event.ctrlKey) {
    event.preventDefault();
    const bounds = ruler.getBoundingClientRect();
    const ratio = clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
    zoom(event.deltaY < 0 ? .88 : 1.14, state.range.start + span() * ratio);
    return;
  }
  if (!event.shiftKey && Math.abs(event.deltaX) < Math.abs(event.deltaY)) return;
  const amount = event.deltaX || (event.shiftKey ? event.deltaY : 0);
  if (!amount) return;
  event.preventDefault();
  const offset = Math.sign(amount) * Math.max(1, Math.round(Math.abs(amount) / plotWidth * span()));
  setRange(state.range.start + offset, state.range.end + offset, false);
}, { passive: false });

$("#range").addEventListener("click", () => {
  $("#range-from").value = yearLabel(toYear(state.range.start));
  $("#range-to").value = yearLabel(toYear(state.range.end));
  $("#range-error").hidden = true;
  rangeDialog.showModal();
});
$("#range-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const from = parseYear($("#range-from").value);
  const to = parseYear($("#range-to").value);
  const error = $("#range-error");
  if (from === null || to === null || from < -3000 || to > present || from >= to) {
    error.textContent = "Enter a start date before the end date, from 3000 BCE to " + present + " CE.";
    error.hidden = false;
    return;
  }
  rangeDialog.close();
  setRange(toAxis(from), toAxis(to));
});
$("#range-reset").addEventListener("click", () => {
  state = { range: { ...openingRange }, region: "all", groups: new Set(defaultGroups), event: openingEvent };
  detailExpanded = false;
  rangeDialog.close();
  updateAll();
});

for (const button of document.querySelectorAll("[data-close-dialog]")) {
  button.addEventListener("click", () => button.closest("dialog").close());
}

$("#share").addEventListener("click", async () => {
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("from", String(toYear(state.range.start)));
  url.searchParams.set("to", String(toYear(state.range.end)));
  url.searchParams.set("region", state.region);
  url.searchParams.set("groups", [...state.groups].join(","));
  url.searchParams.set("event", currentSelection()?.id ?? "");
  const link = $("#share-link");
  link.value = url.href;
  shareDialog.showModal();
  link.select();
  try {
    await navigator.clipboard.writeText(url.href);
    showStatus("Link to this view copied");
  } catch {
    link.focus();
  }
});

new ResizeObserver(() => {
  const widthChanged = Math.abs(ruler.getBoundingClientRect().width - plotWidth) > 1;
  const heightChanged = Math.abs(timeline.getBoundingClientRect().height - timelineHeight) > 1;
  if (widthChanged || heightChanged) scheduleRender();
}).observe(timeline);
updateAll();
