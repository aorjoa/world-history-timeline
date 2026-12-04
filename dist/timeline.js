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

function renderRuler() {
  const ticks = timelineTicks(state.range, plotWidth).map((year) =>
    '<div class="tick' + (toAxis(year) === state.range.end ? " at-end" : "") + '" style="--x:' +
      percent(toAxis(year)) + '"><span>' + yearLabel(year) + "</span></div>"
  ).join("");
  ruler.innerHTML = '<div class="axis-track"></div>' + ticks +
    '<div class="selection-line" hidden></div><div class="ruler-selection" hidden><strong></strong></div>';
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

function markerGroups(list) {
  const crowdDistance = span() > 600 || plotWidth < 440 ? 24 : 0;
  const markers = [];
  for (const event of list) {
    const axis = toAxis(event.year);
    const previous = markers.at(-1);
    const distance = previous ? (axis - previous.axis) / span() * plotWidth : Infinity;
    if (distance < crowdDistance || distance === 0) {
      previous.events.push(event);
    } else {
      markers.push({ axis, events: [event] });
    }
  }
  return markers;
}

function layoutMarkers(lane, list) {
  const markers = markerGroups(list);
  for (const marker of markers) {
    marker.x = axisRatio(marker.axis) * plotWidth;
    const event = marker.events[0];
    const wide = plotWidth >= 500;
    const featured = event.featured && wide;
    const title = event.shortTitle ?? event.title;
    const preferredWidth = Math.max(82, (title.length * 7) / (title.length > 22 ? 1.50 : 1) + 12);
    const availableWidth = plotWidth - marker.x - 14;
    const showLabel = marker.events.length === 1 && availableWidth >= 68 && (span() <= 950 || featured);
    const width = showLabel ? Math.min(featured ? 190 : 158, Math.max(76, plotWidth * .43), Math.max(featured ? 158 : 82, preferredWidth), availableWidth) : 0;
    if (showLabel) {
      marker.label = { width };
    }
  }

  return markers.map((marker, index) => {
    const style = "--x:" + percent(marker.axis) + ";--y:0px";
    if (marker.events.length > 1) {
      const key = lane + "-" + index;
      clusterEvents.set(key, marker.events);
      return '<div class="event-point" style="' + style + '"><button class="event-button cluster-button" type="button" data-cluster="' + key +
        '" aria-label="Show ' + marker.events.length + ' nearby events"><span class="event-count">+' + marker.events.length + "</span></button></div>";
    }
    const event = marker.events[0];
    let label = "";
    if (marker.label) {
      const labelStyle = "--label-x:14px;--label-y:-12px;--label-w:" + marker.label.width + "px";
      label = '<span class="event-label" style="' + labelStyle + '" data-event="' + event.id +
        '" aria-hidden="true"><strong>' + escape(eventDate(event)) + "</strong><span>" + escape(event.shortTitle ?? event.title) + "</span></span>";
    }
    const accessibleName = escape(eventDate(event) + ", " + event.title);
    return '<div class="event-point" style="' + style +
      '"><button class="event-button" type="button" data-event="' + event.id +
      '" aria-label="' + accessibleName + '" title="' + accessibleName + '" aria-pressed="false"></button>' + label + "</div>";
  }).join("");
}

function positionMilestones(plot, bars, minimumHeight, barSize) {
  const lastBar = Math.max(0, ...bars.map((bar) => bar[4] ?? 0));
  const topPadding = bars.length ? barSize.top + barSize.height + lastBar * barSize.step + 16 : 18;
  const points = Array.from(plot.querySelectorAll(".event-point"), (point) => {
    const label = point.querySelector(".event-label");
    const button = point.querySelector(".event-button");
    const pinWidth = button.getBoundingClientRect().width;
    const labelBounds = label?.getBoundingClientRect();
    return {
      point,
      x: point.offsetLeft - pinWidth / 2,
      width: labelBounds ? pinWidth / 2 + 14 + labelBounds.width : pinWidth,
      height: labelBounds ? Math.max(28, labelBounds.height) : 28,
    };
  });
  const placed = [];
  for (const marker of points) {
    const candidates = [topPadding, ...placed.map((box) => box.top + box.height + 12)].sort((a, b) => a - b);
    const top = candidates.find((candidate) => !placed.some((box) =>
      marker.x < box.x + box.width + 5 && marker.x + marker.width + 5 > box.x &&
      candidate < box.top + box.height + 8 && candidate + marker.height + 8 > box.top
    ));
    placed.push({ ...marker, top });
    marker.point.style.setProperty("--y", top + 12 + "px");
  }
  const moreEvents = plot.querySelector(".more-events");
  const bottomPadding = moreEvents ? moreEvents.offsetHeight + 30 : 26;
  const height = Math.ceil(Math.max(minimumHeight, ...placed.map((box) => box.top + box.height + bottomPadding)));
  const row = plot.parentElement;
  row.style.setProperty("--lane-height", height + "px");
  row.style.flex = "0 0 " + height + "px";
  row.style.minHeight = height + "px";
}

function updateSelection() {
  const selected = currentSelection();
  const selectedAxis = selected ? toAxis(selected.year) : null;
  const visible = selectedAxis !== null && inView(selectedAxis);
  const pin = selected && laneContainer.querySelector('button[data-event="' + CSS.escape(selected.id) + '"]');
  const pinBounds = pin?.getBoundingClientRect();
  const selectedX = visible ? (pinBounds ? pinBounds.left + pinBounds.width / 2 :
    ruler.getBoundingClientRect().left + axisRatio(selectedAxis) * plotWidth) : null;
  for (const line of timeline.querySelectorAll(".selection-line")) {
    line.hidden = !visible;
    if (visible) line.style.setProperty("--x", selectedX - line.parentElement.getBoundingClientRect().left + "px");
  }
  const date = ruler.querySelector(".ruler-selection");
  date.hidden = !visible;
  if (visible) {
    const rulerX = selectedX - ruler.getBoundingClientRect().left;
    date.style.setProperty("--x", rulerX + "px");
    const label = date.querySelector("strong");
    label.textContent = eventDate(selected);
    const halfWidth = label.offsetWidth / 2 + 4;
    date.style.setProperty("--badge-offset", clamp(rulerX, halfWidth, plotWidth - halfWidth) - rulerX + "px");
  }
  for (const button of laneContainer.querySelectorAll(".event-button")) {
    const eventId = button.dataset.event;
    const inSelection = Boolean(selected && (eventId === selected.id ||
      clusterEvents.get(button.dataset.cluster)?.some((event) => event.id === selected.id)));
    button.parentElement.classList.toggle("has-selection", inSelection);
    if (eventId) button.setAttribute("aria-pressed", String(inSelection));
    else if (inSelection) button.setAttribute("aria-description", "Selected event: " + selected.title);
    else button.removeAttribute("aria-description");
  }
}

function renderTimeline() {
  frame = 0;
  const focused = document.activeElement?.dataset.event;
  const laneScroll = laneContainer.scrollTop;
  const scrollbarWidth = laneContainer.offsetWidth - laneContainer.clientWidth;
  ruler.style.right = "calc(var(--plot-end) + " + scrollbarWidth + "px)";
  plotWidth = Math.max(80, ruler.getBoundingClientRect().width);
  timelineHeight = timeline.getBoundingClientRect().height;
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
  renderRuler();

  if (!hasContent) {
    laneContainer.innerHTML = '<div class="empty-timeline"><h2>No entries in this view</h2><p>Try a wider date range or change the filters.</p>' +
      '<button type="button" class="pill" data-show-all>Show all groups and regions</button></div>';
    updateSelection();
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
      '<div class="lane-heading">' + icon(lanes[lane].icon) + '<div><h2 id="heading-' + lane +
      '"' + (title.length > 10 ? ' class="long-heading"' : "") + '>' + escape(title) +
      '</h2><p title="' + escape(area) + '">(' + escape(area) + ')</p></div></div><div class="plot"></div></section>';
  }).join("");

  const metrics = getComputedStyle(workspace);
  const barSize = {
    top: parseFloat(metrics.getPropertyValue("--period-top")),
    height: parseFloat(metrics.getPropertyValue("--period-height")),
    step: parseFloat(metrics.getPropertyValue("--period-step")),
  };
  const plots = Array.from(laneContainer.querySelectorAll(".plot"));
  visibleRows.forEach(({ lane, list, bars }, index) => {
    const plot = plots[index];
    const markerMarkup = layoutMarkers(lane, list);
    let showList = "";
    if (list.length > 1 && (span() > 950 || (viewport < 480 && list.length > 3))) {
      const key = lane + "-all";
      clusterEvents.set(key, list);
      showList = '<button class="more-events" type="button" data-cluster="' + key + '">' + list.length + " events</button>";
    }
    plot.innerHTML = '<div class="selection-line" aria-hidden="true" hidden></div>' + bars.map(periodBar).join("") + markerMarkup + showList;
  });
  visibleRows.forEach(({ bars }, index) => {
    const plot = plots[index];
    const minimumHeight = plot.parentElement.classList.contains("roomy") ? 123 : 110;
    positionMilestones(plot, bars, minimumHeight, barSize);
  });
  laneContainer.scrollTop = laneScroll;
  updateSelection();
  if (focused) laneContainer.querySelector('button[data-event="' + CSS.escape(focused) + '"]')?.focus({ preventScroll: true });
}

function renderDetail() {
  const chosen = currentSelection();
  if (!chosen) {
    detailExpanded = false;
    detail.classList.remove("detail-expanded");
    detail.innerHTML = '<div class="detail-empty"><h2>Event details</h2><p>Select an event on the timeline.</p></div>';
    return;
  }
  const category = groups[chosen.group];
  const context = chosen.context ?? headingAt(chosen.lane, chosen.year)[1];
  const googleSearch = new URL("https://www.google.com/search");
  googleSearch.searchParams.set("q", [chosen.title, eventDate(chosen), chosen.place].join(" "));
  const searchLabel = "Search Google for " + chosen.title + " (opens in a new tab)";
  detail.innerHTML =
    '<button class="detail-toggle" type="button" aria-controls="event-details-body" aria-expanded="' + detailExpanded + '">' +
    '<span class="detail-toggle-title">' + escape(chosen.title) + '</span><span class="detail-toggle-date">' + escape(eventDate(chosen)) +
    '</span>' + icon("chevron-down") + '</button><div class="detail-body" id="event-details-body">' +
    '<div class="detail-hero ' + chosen.lane + (chosen.portrait ? " portrait" : "") + '">' +
    '<div class="ridge" aria-hidden="true"></div><div class="ridge near" aria-hidden="true"></div>' +
    '<div class="detail-art" aria-hidden="true"></div>' + (chosen.portrait ? "" : '<span class="hero-symbol">' + icon(lanes[chosen.lane].icon) + "</span>") +
    '<button class="close-detail" type="button" aria-label="Close event details">' + icon("close") + "</button></div>" +
    '<div class="detail-content"><div class="event-heading"><h2 id="event-title" tabindex="-1">' + escape(chosen.title) +
    '</h2><a class="google-search" href="' + escape(googleSearch.href) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
    escape(searchLabel) + '" title="' + escape(searchLabel) + '"><span aria-hidden="true">G</span></a></div><div class="date-chip">' + escape(eventDate(chosen)) +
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
  const size = origin === "search" ? Math.min(span(), 400) : span();
  const centeredRange = fitRange(axis - size / 2, axis + size / 2, limits);
  const needsTimelineUpdate = centeredRange.start !== state.range.start || centeredRange.end !== state.range.end || !matchesFilters(event);
  if (origin === "search") {
    state.groups.add(event.group);
    if (state.region !== "all" && state.region !== event.region) state.region = "all";
  }
  state.range = centeredRange;
  state.event = event.id;
  detailExpanded = compactDetail.matches;
  renderDetail();
  if (needsTimelineUpdate) renderTimeline();
  else updateSelection();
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
  renderDetail();
  updateSelection();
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
