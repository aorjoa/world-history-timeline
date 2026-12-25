import { measureLanes, positionLane, renderWindow } from "./virtual-lanes.js";
import { milestoneGroup, milestoneGroupById, milestoneGroupDates, milestoneGroupPanels } from "./milestone-groups.js?v=africa";
import { createExpandedReading } from "./expanded-reading.js?v=long-content";
import { migrateLegacySpaceView } from "./view-migrations.js?v=maritime-empires";
import { groups, lanes, present, earliestYear } from "./timeline-metadata.js";
import { article, directory, homepage } from "./site-paths.js";
import { eras } from "./eras.js?v=era-details";
import { topics, topicFor } from "./topics.js?v=africa";
import { toAxis, toYear, ageLabel, ageRange, yearNumber, yearLabel as englishYearLabel, eventDate as englishEventDate, rangeLabel as englishRangeLabel, parseYear, fitRange } from "./dates.js?v=stable-grid";
import { icon, mountIcons } from "./icons.js?v=maritime-empires";
import { readLanguage, translate, phrase, localizeDate, localizePeriod, localizeEvent, eventHeadline } from "./i18n.js?v=long-content";
import { createRangeMotion } from "./range-motion.js?v=vertical-atlas";
import { createRuler } from "./ruler.js?v=compact-milestones";
import { createLinearScale, createTimelineScale, minCompactPixelsPerUnit, maxCompactPixelsPerUnit } from "./timeline-scale.js?v=expanded-groups";
import { events, mapFor } from "./milestone-index.js";
import { milestoneRoute } from "./milestone-routes.js?v=voyage-routes";
import { mountMinimap } from "./journey-map-controls.js?v=all-map-zoom";
import { validPerspective, columnMode, columnId, columnDefinitions } from "./timeline-columns.js?v=africa";

const fontStorageKey = "world-history-timeline-font-size";
let fontSize = 100;
try {
  const saved = Number(localStorage.getItem(fontStorageKey));
  if (Number.isFinite(saved) && saved >= 80 && saved <= 200) fontSize = Math.round(saved / 10) * 10;
} catch { /* Use the default when storage is unavailable. */ }
document.documentElement.style.fontSize = fontSize + "%";

const viewStorageKey = "world-history-timeline-view";
const directoryLink = document.querySelector(".directory-link");
const linkParams = new URLSearchParams(location.search);
if (!linkParams.has("lang") && document.documentElement.lang === "th") linkParams.set("lang", "th");
const rememberedView = readRememberedView();
const initialParams = rememberedView ? new URLSearchParams(rememberedView.query) : linkParams;
// Automatically saved views include the old default even when no language was chosen.
let language = readLanguage(linkParams);
const t = (key, values) => translate(key, language, values);
const yearLabel = (year) => localizeDate(englishYearLabel(year), language);
const eventDate = (event) => language === "th" && event.year <= -13000 && event.year > -1000000
  ? "ราว " + ageLabel(event.year, language)
  : localizeDate(englishEventDate(event), language);
const rangeLabel = (range) => {
  const from = toYear(range.start);
  const to = toYear(range.end);
  if (to <= -13000) return ageRange(from, to, language);
  if (from <= -13000) return ageLabel(from, language, true) + " – " + yearLabel(to);
  if (from === to) return yearLabel(from);
  if (language === "th" && from < 0 && to < 0) return yearNumber(from) + " – " + yearNumber(to) + " ปีก่อน ค.ศ.";
  if (language === "th" && from > 0 && to > 0) return "ค.ศ. " + from + " – " + to;
  return localizeDate(englishRangeLabel(range), language);
};

const $ = (selector) => document.querySelector(selector);
const timeline = $("#timeline");
const ruler = $("#ruler");
const laneContainer = $("#lanes");
const timelineScroll = $("#timeline-scroll");
const chronology = $("#chronology");
const emptyTimeline = $("#timeline-empty");
const detail = $("#detail");
const contentWidthToggle = $("#content-width-toggle");
const search = $("#event-search");
const searchResults = $("#search-results");
const groupControls = $("#groups");
const region = $("#region");
const regionChooser = $("#region-chooser");
const regionOptions = $("#region-options");
const perspective = $("#column-perspective");
const perspectiveChooser = $("#perspective-chooser");
const perspectiveOptions = $("#perspective-options");
const optimizeSpace = $("#optimize-space");
const rangeDialog = $("#range-dialog");
const eventDialog = $("#event-dialog");
const threeKingdomsMapDialog = $("#three-kingdoms-map");
const shareDialog = $("#share-dialog");
const languageControl = $("#language");
const languageTrigger = $("#language-trigger");
const languageMenu = $("#language-menu");
const languageOptions = Array.from(languageMenu.querySelectorAll("[data-language]"));
const byId = new Map([...events, ...eras].map((entry) => [entry.id, entry]));
const religionEvents = events.filter((event) => event.group === "religions");
const defaultGroups = Object.keys(groups).filter((name) => name !== "others");
const regions = [...new Set([...byId.values()].map((entry) => entry.region))].sort();
const openingRange = { start: toAxis(-800), end: toAxis(-400) };
const limits = { start: toAxis(earliestYear), end: toAxis(present) };
const openingEvent = "birth-of-confucius";
const compactDetail = matchMedia("(max-width: 680px), (max-width: 960px) and (pointer: coarse)");
const compactToolbar = matchMedia("(max-width: 790px)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const wheelZoomSensitivity = .0015;
let axisInset = 20;
let headerHeight = 60;
const cardGap = 6;
const escaping = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => escaping[character]);
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(value, maximum));

let state = readView(initialParams);
let axisScale = createTimelineScale(limits);
let axisDepth = 490;
let pixelsPerUnit = 1;
let viewUnits = span();
let scrollFrame = 0;
let renderedScrollTop;
let viewSaveTimer = 0;
let lastSavedView = "";
let detailExpanded = false;
let contentWide = true;
$("#history").classList.toggle("content-wide", contentWide);
let contentWidthChanging = false;
let contentWidthTimer;
function renderContentWidthToggle() {
  const label = t(contentWide ? "restoreContentWidth" : "expandContentWidth");
  contentWidthToggle.setAttribute("aria-expanded", String(contentWide));
  contentWidthToggle.setAttribute("aria-label", label);
  contentWidthToggle.title = label;
  const image = detail.querySelector(".milestone-image");
  if (image) image.sizes = contentImageSizes();
}
function contentImageSizes() {
  if (compactDetail.matches) return "100vw";
  return contentWide
    ? "(max-width: 680px) calc(100vw - 32px), 44vw"
    : "(max-width: 680px) calc(100vw - 32px), (max-width: 1080px) 278px, 356px";
}
contentWidthToggle.addEventListener("click", () => {
  contentWidthChanging = !reducedMotion.matches && !compactDetail.matches;
  clearTimeout(contentWidthTimer);
  contentWide = !contentWide;
  $("#history").classList.toggle("content-wide", contentWide);
  renderContentWidthToggle();
  expandedReading.update();
  contentWidthTimer = setTimeout(finishContentWidthChange, contentWidthChanging ? 560 : 0);
});
function finishContentWidthChange() {
  clearTimeout(contentWidthTimer);
  contentWidthChanging = false;
  scheduleRender();
}
$("#history").addEventListener("transitionend", (event) => {
  if (event.target.id === "history" && event.propertyName === "grid-template-columns") finishContentWidthChange();
});
let frame = 0;
let toastTimer = 0;
let matches = [];
let searchInputTimer = 0;
let listedEvents = [];
let activeMatch = -1;
let drag = null;
let wheelGesture = null;
let wheelFrame = 0;
let clusterEvents = new Map();
const expandedReading = createExpandedReading({
  container: detail,
  selection: currentSelection,
  language: () => language,
  expanded: () => compactDetail.matches ? detailExpanded : contentWide,
  labels: () => ({ heading: t("expandedReading"), references: t("readingReferences"), loading: t("readingLoading"), unavailable: t("readingUnavailable"), retry: t("readingRetry") }),
});
// Reuse the desktop controls so filters, keyboard shortcuts and shared links
// always read the same state, including across orientation changes.
const mobileControls = $("#mobile-controls");
const reader = $("#mobile-reader");
const masthead = $(".masthead");
const zoomControls = $(".zoom");
const shareButton = $("#share");
const mobileSlots = [
  [$("#range").closest(".filter-field"), $("#mobile-date")],
  [$(".filter-bar"), $("#mobile-options")],
  [optimizeSpace, $("#mobile-spacing")],
  [zoomControls, $("#mobile-tools")],
  [shareButton, $("#mobile-tools")],
].map(([element, destination]) => {
  const marker = document.createComment("desktop control");
  element.before(marker);
  return { element, destination, marker };
});

function mobileSearch(open) {
  masthead.classList.toggle("search-open", open);
  $("#mobile-search").setAttribute("aria-expanded", String(open));
  if (open) {
    search.focus();
    search.select();
  }
  else closeSearch();
}

function arrangeControls() {
  const mobile = compactDetail.matches;
  if (!mobile) {
    mobileControls.close();
    reader.close();
    detailExpanded = false;
    $("#history").append(detail);
    mobileSearch(false);
  }
  for (const { element, destination, marker } of mobileSlots) {
    if (mobile) destination.append(element);
    else marker.after(element);
  }
}
if (compactDetail.matches) arrangeControls();
compactDetail.addEventListener("change", () => {
  arrangeControls();
  renderPerspectiveOptions();
  renderDetail();
  scheduleRender();
});
$("#mobile-filters").addEventListener("click", () => mobileControls.showModal());
mobileControls.addEventListener("click", event => {
  if (event.target === mobileControls && event.clientY < mobileControls.getBoundingClientRect().top) mobileControls.close();
});
$("#mobile-search").addEventListener("click", () => mobileSearch(true));
$("#mobile-search-close").addEventListener("click", () => {
  mobileSearch(false);
  $("#mobile-search").focus();
});
reader.addEventListener("close", () => {
  if (reader.open || !compactDetail.matches) return;
  detailExpanded = false;
  $("#history").append(detail);
  $("#mobile-tools").append(zoomControls, shareButton);
  renderDetail();
});

function readingMode() {
  return compactDetail.matches && state.perspective === "auto" && state.optimizeSpace;
}

const rulerView = createRuler({ container: ruler, limits, formatYear(year) {
  if (year <= -13000) return ageLabel(year, language, true);
  return yearLabel(year);
} });
const rangeMotion = createRangeMotion({
  readRange: () => ({ start: axisScale.toUnits(state.range.start), end: axisScale.toUnits(state.range.end) }),
  reducedMotion: () => reducedMotion.matches,
  onFrame(range, finished) {
    scrollToUnits(range.start);
    if (finished) {
      revealMilestone();
      rememberView();
    }
  },
});
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) rangeMotion.finish();
});

mountIcons();
function updateSearchPlaceholder() {
  search.placeholder = t(compactToolbar.matches ? "searchCompact" : "searchPlaceholder");
}
function applyLanguage() {
  renderContentWidthToggle();
  document.documentElement.lang = language;
  document.title = t("pageTitle");
  if (directoryLink) directoryLink.href = new URL(directory(language), document.baseURI);
  document.querySelector('meta[name="description"]').content = t("description");
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = t(node.dataset.i18n);
  for (const attribute of ["aria-label", "title", "placeholder", "alt"]) {
    for (const node of document.querySelectorAll("[data-i18n-" + attribute + "]")) {
      node.setAttribute(attribute, t(node.getAttribute("data-i18n-" + attribute)));
    }
  }
  const languageName = language === "th" ? "ไทย" : "English";
  languageTrigger.setAttribute("aria-label", t("language") + ": " + languageName);
  languageTrigger.title = languageName;
  for (const flag of languageControl.querySelectorAll("[data-current-language]")) {
    flag.hidden = flag.dataset.currentLanguage !== language;
  }
  for (const option of languageOptions) option.setAttribute("aria-checked", String(option.dataset.language === language));
  renderRegionOptions();
  renderPerspectiveOptions();
  groupControls.innerHTML = Object.entries(groups).map(([key, group]) => {
    const name = phrase(group.label, language);
    const menuId = "topics-" + key;
    const options = Object.entries(topics[key]).map(([value, labels]) =>
      '<label class="topic-option"><input type="checkbox" data-topic="' + value + '">' +
      '<span>' + escape(labels[language === "th" ? 1 : 0]) + '</span></label>').join("");
    const shortcutName = key === "religions" ? phrase(group.singular, language) : name;
    const shortcut = '<button type="button" class="topic-shortcut" data-only-group="' + key + '" popovertarget="' + menuId +
      '" popovertargetaction="hide">' + escape(t("onlyGroup", { name: shortcutName })) + '</button>';
    return '<div class="group-button" style="--group-color:' + group.color + '">' +
      '<button type="button" class="group-caption" popovertarget="' + menuId + '">' + icon(group.icon) +
      '<span class="group-caption-text"></span>' + icon("chevron-down") + '</button>' +
      '<button type="button" class="group-toggle" data-group="' + key + '" aria-pressed="false" aria-label="' + escape(name) + '">' +
      '<span class="group-check" aria-hidden="true">' + icon("check") + '</span></button>' +
      '<div class="topic-menu" id="' + menuId + '" popover data-topic-group="' + key + '">' + shortcut + '<fieldset>' +
      '<legend class="sr-only">' + escape(t("topicFilter", { name })) + '</legend>' +
      '<label class="topic-option topic-all"><input type="checkbox" data-topic-all><span>' +
      escape(t("allTopics", { name })) + '</span></label>' + options + '</fieldset>' +
      '<button type="button" class="mobile-only topic-done" popovertarget="' + menuId + '" popovertargetaction="hide">' +
      t("done") + '</button></div></div>';
  }).join("");
  updateGroupControls();
  updateSearchPlaceholder();
}
function renderPerspectiveOptions() {
  const card = (value, title, description, glyph) => '<label class="perspective-card">' +
    '<input type="radio" name="perspective" value="' + value + '" aria-labelledby="perspective-option-' + value +
    '" aria-describedby="perspective-description-' + value + '" data-glyph="' + glyph + '">' +
    '<span class="perspective-card-icon" aria-hidden="true">' + icon(glyph) + '</span>' +
    '<span class="perspective-card-copy"><strong id="perspective-option-' + value + '">' + escape(title) +
    '</strong><small id="perspective-description-' + value + '">' + escape(description) + '</small></span>' +
    '<span class="perspective-check" aria-hidden="true">' + icon("check") + '</span></label>';
  const section = (label, cards, detail = "") => '<section class="perspective-section"><h3>' + t(label) + '</h3>' +
    (detail ? '<p>' + t(detail) + '</p>' : "") + '<div class="perspective-cards">' + cards.join("") + '</div></section>';
  const overview = (id, key, glyph) => card(id, t("perspective" + key), t("perspective" + key + "Detail"), glyph);
  const focus = Object.entries(groups).map(([id, group]) => {
    const examples = Object.values(topics[id]).map((labels) => labels[language === "th" ? 1 : 0]);
    const [first, second] = examples;
    const description = examples.length === 1 ? first :
      t(examples.length > 2 ? "perspectiveFocusMore" : "perspectiveFocusExamples", { first, second });
    return card(id, phrase(group.label, language), description, group.icon);
  });
  const mobile = compactDetail.matches;
  $("#perspective-label").textContent = t(mobile ? "mobilePerspective" : "perspectiveLabel");
  $("#perspective-title").textContent = t(mobile ? "mobilePerspective" : "perspectiveTitle");
  $(".perspective-header p").textContent = t(mobile ? "mobilePerspectiveIntro" : "perspectiveIntro");
  const automatic = mobile ? card("auto", t("chronological"), t("chronologicalDetail"), "calendar") : overview("auto", "Auto", "rosette");
  perspectiveOptions.innerHTML = '<div class="perspective-auto">' + automatic + '</div>' +
    section("perspectiveGeography", [overview("continents", "Continents", "globe"), overview("regions", "Regions", "pin")]) +
    section("perspectiveComparison", [overview("categories", "Categories", "layers"), overview("topics", "Topics", "temple")]) +
    section("perspectiveFocus", focus, "perspectiveFocusDetail") +
    '<p class="perspective-inactive">' + t("perspectiveInactive") + '</p>';
  updatePerspectiveControl();
}

function updatePerspectiveControl() {
  for (const option of perspectiveOptions.querySelectorAll("input")) {
    option.disabled = Object.hasOwn(groups, option.value) && !state.groups.has(option.value);
    option.checked = option.value === state.perspective;
    if (option.checked) {
      const title = document.getElementById(option.getAttribute("aria-labelledby")).textContent;
      const current = compactDetail.matches && option.value === "auto" && !state.optimizeSpace ? t("perspectiveAuto") : title;
      if ($("#perspective-value").textContent !== current) $("#perspective-value").textContent = current;
      const symbol = perspective.querySelector(".perspective-trigger-icon");
      if (symbol.dataset.glyph !== option.dataset.glyph) {
        symbol.dataset.glyph = option.dataset.glyph;
        symbol.innerHTML = icon(option.dataset.glyph);
      }
    }
  }
  perspectiveOptions.querySelector(".perspective-inactive").hidden = state.groups.size === Object.keys(groups).length;
}

compactToolbar.addEventListener("change", updateSearchPlaceholder);
applyLanguage();

function readRememberedView() {
  try {
    // The current tab's view takes precedence on reload. A newly opened link
    // with its own settings takes precedence over the browser's saved view.
    const shared = ["from", "to", "region", "groups", "topics", "event", "era", "lang", "optimize", "perspective"]
      .some((name) => linkParams.has(name));
    const raw = history.state?.[viewStorageKey] ?? (shared ? null : localStorage.getItem(viewStorageKey));
    const saved = JSON.parse(raw);
    return typeof saved?.query === "string" ? saved : null;
  } catch {
    return null;
  }
}

function readView(params) {
  params = migrateLegacySpaceView(params);
  const from = parseYear(params.get("from") ?? "");
  const to = parseYear(params.get("to") ?? "");
  const validRange = from !== null && to !== null && from >= earliestYear && to <= present && from < to;
  const savedRange = rememberedView?.range;
  const exactRange = Number.isFinite(savedRange?.start) && Number.isFinite(savedRange?.end) &&
    savedRange.start >= limits.start && savedRange.end <= limits.end && savedRange.start < savedRange.end;
  const savedRegion = params.get("region");
  const savedGroups = params.has("groups")
    ? params.get("groups").split(",").filter((name) => Object.hasOwn(groups, name))
    : params.get("preview") === "religion-comparison" ? ["religions"] : defaultGroups;
  const activeGroups = new Set(savedGroups);
  const savedTopics = new Map();
  for (const value of (params.get("topics") ?? "").split(",")) {
    const [group, topic] = value.split(":");
    if (!Object.hasOwn(topics, group) || !Object.hasOwn(topics[group], topic)) continue;
    if (!savedTopics.has(group)) savedTopics.set(group, new Set());
    savedTopics.get(group).add(topic);
  }
  const event = params.get("era") ?? (params.has("event") ? params.get("event") : compactDetail.matches ? null : openingEvent);
  return {
    range: exactRange ? { ...savedRange } : validRange ? { start: toAxis(from), end: toAxis(to) } : { ...openingRange },
    region: regions.includes(savedRegion) ? savedRegion : "all",
    groups: activeGroups,
    perspective: validPerspective(params.get("perspective"), activeGroups),
    topics: savedTopics,
    event: byId.has(event) ? event : null,
    optimizeSpace: params.get("optimize") !== "0",
  };
}

function currentSelection() {
  const event = byId.get(state.event);
  if (!event || !matchesFilters(event)) return null;
  if (event.kind === "era") {
    return { ...event, ...(language === "th" ? event.th : event.en),
      title: phrase(event.title, language), place: phrase(event.region, language) };
  }
  return localizeEvent(event, language);
}

function matchesFilters(event) {
  const selected = state.topics.get(event.group);
  return state.groups.has(event.group) && (!selected || selected.has(topicFor(event))) &&
    (state.region === "all" || state.region === event.region);
}

function singleGroup() {
  return state.groups.size === 1 ? state.groups.values().next().value : null;
}

function columnFor(entry) {
  return readingMode() ? "reading" : columnId(entry, columnMode(state.perspective, state.groups));
}

function religionsToCompare() {
  if (!state.groups.has("religions")) return [];
  const selected = state.topics.get("religions");
  if (selected ? selected.size < 2 : columnMode(state.perspective, state.groups) !== "religions") return [];
  return Object.keys(topics.religions).filter((topic) => !selected || selected.has(topic)).map((topic) => ({
    topic,
    milestones: religionEvents.filter((event) => topicFor(event) === topic && matchesFilters(event)),
  }));
}

function fitReligionComparison() {
  const rows = religionsToCompare().filter(({ milestones }) => milestones.length);
  if (rows.length < 2 || rows.every(({ milestones }) => milestones.some((event) => inView(toAxis(event.year))))) return;
  if (state.optimizeSpace) {
    startAtFirstMilestone();
    return;
  }
  const midpoint = (state.range.start + state.range.end) / 2;
  let best;
  for (const event of rows.flatMap(({ milestones }) => milestones)) {
    const start = toAxis(event.year);
    const next = rows.map(({ milestones }) => milestones.find((milestone) => toAxis(milestone.year) >= start));
    if (next.some((milestone) => !milestone)) continue;
    const end = Math.max(...next.map((milestone) => toAxis(milestone.year)));
    const width = end - start;
    const center = (end + start) / 2;
    if (!best || width < best.width || (width === best.width && Math.abs(center - midpoint) < Math.abs(best.center - midpoint))) {
      best = { width, center };
    }
  }
  if (!best) return;
  const size = Math.max(span(), best.width + 2 * Math.max(20, Math.ceil(best.width * .12)));
  state.range = fitRange(best.center - size / 2, best.center + size / 2, limits);
}

function startAtFirstMilestone() {
  const first = events.find(matchesFilters);
  if (!first) return;
  const firstYear = readingMode() ? Math.min(first.year, ...eras.filter(matchesFilters).map(era => era.from)) : first.year;
  const start = Math.min(toAxis(firstYear), limits.end - 1);
  const comparisons = religionsToCompare().flatMap(({ milestones }) => milestones.slice(0, 1));
  const end = Math.max(start + Math.max(1, span()), ...comparisons.map(({ year }) => toAxis(year)));
  state.range = { start, end: Math.min(limits.end, end) };
}

function span() {
  return state.range.end - state.range.start;
}

function inView(axis) {
  return axis >= state.range.start - 1e-7 && axis <= state.range.end + 1e-7;
}

function rangeFromUnits(start, size) {
  const first = clamp(start, 0, Math.max(0, axisScale.total - size));
  return { start: axisScale.toAxis(first), end: axisScale.toAxis(first + size) };
}

function viewUnitLimits() {
  // Leave headroom below browser scroll-height limits on the seven-million-year linear axis.
  if (!axisScale.landmarks.length) return [axisScale.total * Math.min(1, axisDepth / 15000000), axisScale.total];
  return [Math.min(axisScale.total, axisDepth / maxCompactPixelsPerUnit),
    Math.min(axisScale.total, axisDepth / minCompactPixelsPerUnit)];
}

function visibleDateRange() {
  if (!axisScale.landmarks.length) return state.range;
  if (readingMode() && layouts.length) {
    // An entire screen can show one year. Use the visible rows instead of
    // interpolating a fictitious date between consecutive year anchors.
    const top = timelineScroll.scrollTop;
    const bottom = top + timelineScroll.clientHeight;
    const points = layouts[0].points;
    const first = points.find(item => item.top + item.height > top + 8);
    const last = points.findLast(item => item.top < bottom - 8);
    if (first && last) return { start: first.axis, end: last.axis };
  }
  const { start, end } = state.range;
  const first = axisScale.yearIsCovered(start) ? start : axisScale.landmarks.find(inView);
  const last = axisScale.yearIsCovered(end) ? end : axisScale.landmarks.findLast(inView);
  return first === undefined || last === undefined ? state.range : { start: first, end: last };
}

function axisY(axis) {
  return axisInset + axisScale.toUnits(axis) * pixelsPerUnit;
}

function showStatus(message) {
  const node = $("#status");
  node.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.textContent = ""; }, 3300);
}

function updateGroupControls() {
  for (const menu of groupControls.querySelectorAll("[data-topic-group]")) {
    const group = menu.dataset.topicGroup;
    const active = state.groups.has(group);
    const selected = state.topics.get(group);
    const control = menu.closest(".group-button");
    const trigger = control.querySelector(".group-caption");
    const caption = control.querySelector(".group-caption-text");
    const options = [...menu.querySelectorAll("[data-topic]")];
    const checked = [];
    for (const option of options) {
      option.checked = active && (!selected || selected.has(option.dataset.topic));
      if (option.checked) checked.push(option.nextElementSibling.textContent);
    }
    const all = menu.querySelector("[data-topic-all]");
    all.checked = checked.length === options.length;
    all.indeterminate = checked.length > 0 && !all.checked;
    const groupName = phrase(groups[group].label, language);
    let name = groupName;
    if (all.indeterminate) {
      name = checked.length === 1 ? checked[0] : groupName + " (" + checked.length + ")";
    }
    if (caption.textContent !== name) {
      caption.textContent = name;
    }
    trigger.title = all.indeterminate ? checked.join(", ") : groupName;
    trigger.setAttribute("aria-label", name + ": " + t("topicFilter", { name: groupName }) + " (" + checked.length + "/" + options.length + ")");
    control.classList.toggle("topic-selected", all.indeterminate);
    control.querySelector("[data-group]").setAttribute("aria-pressed", all.indeterminate ? "mixed" : String(active));
  }
}

function updateToolbar() {
  const count = defaultGroups.filter(group => !state.groups.has(group) || state.topics.has(group)).length +
    Number(state.region !== "all") + Number(state.perspective !== "auto") + Number(!state.optimizeSpace);
  $("#filter-count").hidden = !count;
  $("#filter-count").textContent = count;
  updateRegionControl();
  updatePerspectiveControl();
  optimizeSpace.setAttribute("aria-checked", String(state.optimizeSpace));
  const fontLabel = fontSize + "%";
  $("#font-reset").textContent = fontLabel;
  $("#font-reset").setAttribute("aria-label", t("fontSize") + ": " + fontLabel + ", " + t("fontReset"));
  $("#font-larger").disabled = fontSize >= 200;
  $("#font-smaller").disabled = fontSize <= 80;
  updateRangeControls();
}

function updateRangeControls() {
  const label = rangeLabel(chronology.hidden ? state.range : visibleDateRange());
  if ($("#range-value").textContent !== label) $("#range-value").textContent = label;
  $("#earlier").disabled = axisScale.toUnits(state.range.start) * pixelsPerUnit <= .5;
  $("#later").disabled = (axisScale.total - axisScale.toUnits(state.range.end)) * pixelsPerUnit <= .5;
}

function headingAt(lane, year, locale = language) {
  const [from, title, area] = lanes[lane].headings.findLast(([from]) => year >= from) ?? lanes[lane].headings[0];
  return [from, phrase(title, locale), phrase(area, locale)];
}

function periodBand({ era, level, top, bottom }) {
  const title = localizePeriod(era.name, language);
  const button = document.createElement("button");
  button.className = "period-band";
  button.type = "button";
  button.dataset.era = era.id;
  button.style.cssText = "--period-y:" + top + "px;--period-length:" + (bottom - top) + "px;--level:" + level;
  button.title = title;
  button.setAttribute("aria-controls", "detail");
  button.setAttribute("aria-pressed", String(state.event === era.id));
  button.setAttribute("aria-label", t("readEra", { title }));
  button.innerHTML = '<span aria-hidden="true">' + escape(title.split(" (")[0]) + "</span>";
  return button;
}

function markerGroups(list, clusterNearby) {
  if (state.optimizeSpace) return list.map((event) => ({ axis: toAxis(event.year), events: [event] }));
  const markers = [];
  for (const event of list) {
    const axis = toAxis(event.year);
    const group = milestoneGroup(event);
    const previous = markers.at(-1);
    const distance = previous ? axisY(axis) - axisY(previous.axis) : Infinity;
    if (previous && milestoneGroup(previous.events[0]) === group &&
        (distance === 0 || (clusterNearby && distance < 16))) previous.events.push(event);
    else markers.push({ axis, events: [event] });
  }
  return markers;
}

const columnOrderStorageKey = "world-history-timeline-column-order";
let columnOrders = {};
try {
  const savedOrders = JSON.parse(localStorage.getItem(columnOrderStorageKey) || "{}");
  if (savedOrders && typeof savedOrders === "object") columnOrders = savedOrders;
} catch { /* Ignore unavailable or invalid stored column order. */ }
function saveColumnOrders() {
  try { localStorage.setItem(columnOrderStorageKey, JSON.stringify(columnOrders)); } catch { /* Ignore storage failures. */ }
}
function applyColumnOrder(mode, columns) {
  const saved = Array.isArray(columnOrders[mode]) ? columnOrders[mode] : null;
  if (!saved?.length) return columns;
  const rank = new Map(saved.map((id, index) => [id, index]));
  return columns
    .map((column, index) => ({ column, index, order: rank.has(column.id) ? rank.get(column.id) : saved.length + index }))
    .sort((a, b) => a.order - b.order || a.index - b.index)
    .map((entry) => entry.column);
}
let preserveColumnScrollLeft = false;
function commitColumnOrder(mode, orderedIds) {
  columnOrders[mode] = orderedIds;
  saveColumnOrders();
  preserveColumnScrollLeft = true;
  renderTimeline(state.range);
  preserveColumnScrollLeft = false;
}

function makeLane({ id, theme, glyph }) {
  const lane = document.createElement("section");
  lane.dataset.lane = id;
  lane.className = "lane " + theme;
  lane.setAttribute("aria-labelledby", "heading-" + id);
  lane.innerHTML = '<div class="lane-heading" draggable="true"><img class="lane-art" alt="" width="640" height="427" loading="lazy" decoding="async" fetchpriority="low">' + icon(glyph) +
    '<div><h2 id="heading-' + id + '"></h2></div>' +
    '<div class="lane-order-controls" role="group">' +
    '<button type="button" class="lane-move-btn" data-move-column="-1">‹</button>' +
    '<button type="button" class="lane-move-btn" data-move-column="1">›</button>' +
    '</div></div>' +
    '<div class="lane-plot"><div class="lane-rail" aria-hidden="true"></div><div class="periods"></div><div class="milestone-groups"></div>' +
    '<div class="selection-line" hidden></div><div class="date-anchors" aria-hidden="true"></div><div class="milestones"></div></div>';
  return lane;
}

let layouts = [];
let fontRevision = 0;

function prepareLane(lane, { id, title, image, list, bars }, clusterNearby) {
  const art = lane.querySelector(".lane-art");
  const heading = lane.querySelector("h2");
  if (heading.textContent !== title) heading.textContent = title;
  const trackEnds = [];
  const bands = bars.map(era => {
    const openTrack = trackEnds.findIndex(end => end <= era.from);
    const level = openTrack < 0 ? trackEnds.length : openTrack;
    trackEnds[level] = era.to;
    return { era, level, start: Math.max(toAxis(era.from), limits.start), end: Math.min(toAxis(era.to), limits.end) };
  });
  lane.style.setProperty("--period-tracks", trackEnds.length);
  const layer = lane.querySelector(".milestones");
  const groupLayer = lane.querySelector(".milestone-groups");
  const periodLayer = lane.querySelector(".periods");
  layer.replaceChildren();
  groupLayer.replaceChildren();
  periodLayer.replaceChildren();
  const markers = markerGroups(list, clusterNearby);
  const membership = id === "reading" ? new Map() : milestoneGroupPanels(markers);
  const panels = [];
  const points = markers.map(({ axis, events }, index) => {
    const event = events[0];
    const clustered = events.length > 1;
    const key = clustered ? id + "-group-" + event.id : event.id;
    if (clustered) clusterEvents.set(key, events);
    const panel = membership.get(index);
    const beforePanel = panel?.first === index;
    if (beforePanel) {
      panel.labelId = "milestone-group-" + id + "-" + panel.group.id + "-" + index;
      panel.dates = milestoneGroupDates(panel.group, event.year, markers[panel.last].events.at(-1).year, language);
      panels.push(panel);
    }
    const headline = clustered ? "+" + events.length : eventHeadline(event, language);
    return { key, event, axis, clustered, headline, panel, beforePanel };
  });
  const anchors = lane.querySelector(".date-anchors");
  anchors.replaceChildren();
  return { lane, layer, groupLayer, periodLayer, anchors, points, panels, bands, art, image, tracks: trackEnds.length };
}

function makePanel({ group, labelId, dates, top, bottom }) {
  const section = document.createElement("section");
  section.className = "milestone-group";
  section.dataset.group = group.id;
  section.setAttribute("aria-labelledby", labelId);
  const hasMap = group.id === "three-kingdoms";
  const action = hasMap ? t("openThreeKingdomsMap") : t("openMilestoneGroup", { title: group.title[language] });
  section.innerHTML = '<h3 id="' + labelId + '"><span class="milestone-group-name">' +
    icon(hasMap ? "pin" : "layers") + escape(group.title[language]) +
    '</span><small>' + escape(dates) + '</small><button class="milestone-group-trigger" type="button" ' +
    (hasMap ? 'data-three-kingdoms-map aria-controls="three-kingdoms-map"' : 'data-milestone-group="' + group.id + '" aria-controls="event-dialog"') +
    ' aria-haspopup="dialog" title="' + escape(action) + '" aria-label="' + escape(action) + '"></button></h3>';
  if (top !== undefined) {
    section.style.setProperty("--group-top", top + "px");
    section.style.setProperty("--group-height", bottom - top + "px");
  }
  return section;
}

// The measuring pass uses identical text and an empty thumbnail slot.
function readingRow(button, event, measure = false) {
  const era = event.kind === "era";
  const entry = era ? event : localizeEvent(event, language);
  const title = era ? phrase(entry.title, language) : entry.title;
  const date = eventDate(entry);
  const category = groups[entry.group];
  const regionLabel = phrase(entry.region, language);
  const thumb = measure || entry.noImage ? "" : '<img src="./assets/milestones/' +
    (entry.image ?? entry.id) + '-thumb.webp" alt="" width="76" height="76" loading="lazy" decoding="async">';
  button.innerHTML = '<span class="row-copy"><span class="row-date">' + escape(date) +
    '</span><strong>' + escape(title) + '</strong><span class="row-meta">' +
    (measure ? '<span class="icon"></span>' : icon(category.icon)) + escape(phrase(category.label, language)) +
    ' · ' + escape(regionLabel) + '</span></span><span class="row-art">' + thumb + '</span>';
  if (measure) return;
  button.dataset[era ? "era" : "event"] = event.id;
  button.setAttribute("aria-haspopup", "dialog");
  button.title = [title, date, regionLabel].join(", ");
}

function makePoint({ key, event, clustered, headline, panel, top, height, y }) {
  const point = document.createElement("div");
  point.className = "event-point";
  point.dataset.key = key;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "event-button";
  if (readingMode()) readingRow(button, event);
  else if (clustered) {
    button.classList.add("cluster-button");
    button.dataset.cluster = key;
    button.textContent = headline;
    button.title = headline + ", " + t("nearbyEvents", { count: clusterEvents.get(key).length });
  } else {
    event = localizeEvent(event, language);
    button.dataset.event = event.id;
    button.innerHTML = (event.noImage ? '' : '<span class="milestone-media"><img src="./assets/milestones/' + (event.image ?? event.id) +
      '-thumb.webp" alt="" width="40" height="40" loading="lazy" decoding="async" fetchpriority="low"></span>') +
      '<span class="milestone-copy"></span>';
    button.lastElementChild.textContent = headline;
    button.title = headline + ", " + eventDate(event) + (headline !== event.title ? ", " + event.title : "");
  }
  if (panel) button.setAttribute("aria-describedby", panel.labelId);
  button.setAttribute("aria-label", button.title);
  point.append(button);
  const center = top + height / 2;
  point.style.setProperty("--event-y", y + "px");
  point.style.setProperty("--card-top", top + "px");
  point.style.setProperty("--card-center", center + "px");
  if (!readingMode() && Math.abs(center - y) >= 7) {
    const dateMark = document.createElement("span");
    dateMark.className = "event-date-mark";
    dateMark.setAttribute("aria-hidden", "true");
    point.style.setProperty("--date-connector-top", Math.min(y, center) + "px");
    point.style.setProperty("--date-connector-height", Math.abs(center - y) + "px");
    point.append(dateMark);
  }
  return point;
}

let renderedScrollLeft;
function mountViewport() {
  renderedScrollLeft = timelineScroll.scrollLeft;
  renderWindow(layouts, timelineScroll, state.event, makePoint, makePanel, periodBand);
}

function updateSelection() {
  const selected = currentSelection();
  // Keep the selected button mounted for search, shared links and horizontal reveal.
  for (const layout of layouts) {
    layout.selected = selected && (readingMode() || selected.kind !== "era") && layout.lane.dataset.lane === columnFor(selected)
      ? layout.points.find(item => item.event.id === selected.id ||
          (item.clustered && clusterEvents.get(item.key).some(event => event.id === selected.id)))
      : undefined;
  }
  mountViewport();
  for (const prevEra of laneContainer.querySelectorAll('[data-era][aria-pressed="true"]')) {
    if (selected?.id !== prevEra.dataset.era) prevEra.setAttribute("aria-pressed", "false");
  }
  if (selected?.kind === "era") {
    const nextEra = laneContainer.querySelector('[data-era="' + CSS.escape(selected.id) + '"]');
    if (nextEra) nextEra.setAttribute("aria-pressed", "true");
  }
  for (const prevPoint of laneContainer.querySelectorAll(".event-point.has-selection")) {
    prevPoint.classList.remove("has-selection");
    const prevBtn = prevPoint.firstElementChild;
    if (prevBtn.dataset.event) prevBtn.setAttribute("aria-pressed", "false");
    else prevBtn.removeAttribute("aria-description");
  }
  const point = layouts.find(layout => layout.selected)?.selected.node;
  const center = point?.style.getPropertyValue("--event-y");
  if (point) {
    point.classList.add("has-selection");
    const button = point.firstElementChild;
    if (button.dataset.event || button.dataset.era) button.setAttribute("aria-pressed", "true");
    else button.setAttribute("aria-description", t("selectedEvent", { title: selected.title }));
  }

  const date = ruler.querySelector(".ruler-selection");
  for (const line of chronology.querySelectorAll(".selection-line")) line.hidden = !center;
  date.hidden = !center;
  if (!center) return;
  chronology.style.setProperty("--selection-y", center);
  const label = date.querySelector("strong");
  const caption = eventDate(selected);
  if (label.textContent !== caption) label.textContent = caption;
}

function revealMilestone() {
  const selected = currentSelection();
  if (!selected || chronology.hidden || (!readingMode() && !inView(toAxis(selected.year)))) return;
  const layout = layouts.find(layout => layout.selected);
  if (!layout) return;
  const { lane, selected: item } = layout;
  const target = item.node.firstElementChild;
  const frame = timelineScroll.getBoundingClientRect();
  const bounds = target.getBoundingClientRect();
  const availableLeft = frame.left + ruler.clientWidth + 4;
  const availableRight = frame.left + timelineScroll.clientWidth - 6;
  const groupLabel = document.getElementById(target.getAttribute("aria-describedby"));
  const groupHeight = groupLabel?.offsetHeight ?? 0;
  const availableTop = frame.top + lane.firstElementChild.offsetHeight + groupHeight + 4;
  const availableBottom = frame.top + timelineScroll.clientHeight - 8;
  const dx = bounds.left < availableLeft ? bounds.left - availableLeft : Math.max(0, bounds.right - availableRight);
  const dy = bounds.top < availableTop ? bounds.top - availableTop : Math.max(0, bounds.bottom - availableBottom);
  if (dx || dy) {
    timelineScroll.scrollTo({
      left: timelineScroll.scrollLeft + dx,
      top: timelineScroll.scrollTop + dy,
      behavior: "instant",
    });
    syncViewportToScroll();
  }
}

function renderViewport(units) {
  state.range = rangeFromUnits(units, viewUnits);
  if (!state.optimizeSpace && (state.range.start < axisScale.linearStart - .001 ||
      state.range.end > axisScale.linearEnd + .001)) {
    const center = axisScale.toAxis(clamp(units + viewUnits / 2, 0, axisScale.total));
    state.range = fitRange(center - viewUnits / 2, center + viewUnits / 2, limits);
    renderTimeline();
    return;
  }
  updateRangeControls();
  if (chronology.hidden) return;
  mountViewport();
  if (readingMode()) return;
  const range = { start: axisScale.toAxis(units), end: axisScale.toAxis(units + viewUnits) };
  rulerView.render(range, {
    depth: axisDepth,
    top: axisInset + units * pixelsPerUnit,
    position: axisY,
    scale: axisScale,
  });
}

function scrollToUnits(units) {
  const start = clamp(units, 0, Math.max(0, axisScale.total - viewUnits));
  const top = start * pixelsPerUnit;
  if (!chronology.hidden && Math.abs(timelineScroll.scrollTop - top) > .5) timelineScroll.scrollTop = top;
  // A programmatic scroll can be rounded by the browser. Keep the requested years
  // for zoom, links and the final frame of a selection animation.
  renderedScrollTop = timelineScroll.scrollTop;
  renderViewport(start);
}

function syncViewportToScroll() {
  const top = timelineScroll.scrollTop;
  if (chronology.hidden) return;
  if (top === renderedScrollTop) {
    if (timelineScroll.scrollLeft !== renderedScrollLeft) mountViewport();
    return;
  }
  renderedScrollTop = top;
  renderViewport(top / pixelsPerUnit);
  clearTimeout(viewSaveTimer);
  viewSaveTimer = setTimeout(rememberView, 250);
}

timelineScroll.addEventListener("scroll", () => {
  if (scrollFrame || chronology.hidden) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    syncViewportToScroll();
  });
}, { passive: true });

function renderTimeline(fittedRange = state.range) {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  // Resolve rem-based heading height to pixels for the shared timeline axis.
  state.perspective = validPerspective(state.perspective, state.groups);
  const reading = readingMode();
  headerHeight = reading ? 0 : parseFloat(getComputedStyle(document.documentElement).fontSize) * 3.75;
  updateGroupControls();
  const scrollLeft = timelineScroll.scrollLeft;
  const matchingEvents = events.filter(matchesFilters);
  const matchingEras = eras.filter(matchesFilters).sort((a, b) => a.from - b.from || b.to - a.to);
  // On phones an era is a readable row at its starting year. Keep the full
  // period band and shared cross-column ruler in explicit comparison views.
  if (reading) {
    for (const era of matchingEras) matchingEvents.push({ ...era, year: era.from });
    matchingEvents.sort((a, b) => a.year - b.year);
    matchingEras.length = 0;
  }
  axisScale = state.optimizeSpace ? createTimelineScale(limits, matchingEvents, matchingEras) : createLinearScale(limits, fittedRange);
  axisDepth = Math.max(1, timelineScroll.clientHeight - headerHeight - axisInset * 2);
  const fittedStart = axisScale.toUnits(clamp(fittedRange.start, axisScale.start, axisScale.end));
  const fittedEnd = axisScale.toUnits(clamp(fittedRange.end, axisScale.start, axisScale.end));
  const [minUnits, maxUnits] = viewUnitLimits();
  viewUnits = clamp(fittedEnd - fittedStart, minUnits, maxUnits);
  pixelsPerUnit = Math.min(axisDepth / viewUnits, axisScale.landmarks.length ? maxCompactPixelsPerUnit : Infinity);
  const mode = reading ? "reading" : columnMode(state.perspective, state.groups);
  const columns = [];
  if (reading && matchingEvents.length) {
    columns.push({ id: mode, title: t("chronological"), glyph: "calendar", theme: "reading-lane", list: matchingEvents, bars: [] });
  }
  for (const definition of reading ? [] : columnDefinitions(mode, regions)) {
    const { id, name, labels, glyph, banner } = definition;
    const list = matchingEvents.filter((event) => columnId(event, mode) === id);
    const bars = matchingEras.filter((era) => columnId(era, mode) === id);
    if (!list.length && !bars.length) continue;
    const title = labels ? labels[language === "th" ? 1 : 0] : phrase(name, language);
    const theme = definition.theme ?? (list[0] ?? bars[0]).lane;
    const image = banner
      ? "./assets/banners/optimized/" + banner + ".webp"
      : "./assets/milestones/" + (list[0]?.image ?? list[0]?.id ?? bars[0].image) + "-480.webp";
    columns.push({ id, title, image, list, bars, theme, glyph });
  }
  const orderedColumns = applyColumnOrder(mode, columns);
  columns.splice(0, columns.length, ...orderedColumns);
  clusterEvents = new Map();
  chronology.hidden = !columns.length;
  emptyTimeline.hidden = Boolean(columns.length);
  if (!columns.length) {
    layouts = [];
    laneContainer.replaceChildren();
    emptyTimeline.innerHTML = '<h2>' + t("noEntries") + '</h2><p>' + t("widerRange") + '</p>' +
      '<button type="button" class="pill" data-show-all>' + t("showAll") + '</button>';
    updateToolbar();
    return;
  }

  chronology.style.setProperty("--columns", columns.length);
  chronology.dataset.columnMode = mode;
  chronology.dataset.columnCount = columns.length;
  const totalDepth = axisScale.total * pixelsPerUnit;
  chronology.style.setProperty("--axis-depth", totalDepth + "px");

  const existing = new Map(Array.from(laneContainer.children, (lane) => [lane.dataset.lane, lane]));
  const columnsChanged = !preserveColumnScrollLeft && (columns.length !== existing.size ||
    columns.some(({ id }, index) => laneContainer.children[index]?.dataset.lane !== id));
  const previous = new Map(layouts.map(layout => [layout.lane, layout]));
  const focusedKey = document.activeElement?.closest(".event-point")?.dataset.key;
  layouts = columns.map((column, index) => {
    const { id } = column;
    const lane = existing.get(id) ?? makeLane(column);
    lane.className = "lane " + column.theme;
    const header = lane.querySelector(".lane-heading");
    header.draggable = columns.length > 1;
    header.title = columns.length > 1 ? t("dragColumn") : "";
    const controls = lane.querySelector(".lane-order-controls");
    if (controls) {
      controls.hidden = columns.length <= 1;
      const [leftBtn, rightBtn] = controls.children;
      const leftLabel = t("moveColumnLeft", { title: column.title });
      const rightLabel = t("moveColumnRight", { title: column.title });
      leftBtn.disabled = index === 0;
      leftBtn.setAttribute("aria-label", leftLabel);
      leftBtn.title = leftLabel;
      rightBtn.disabled = index === columns.length - 1;
      rightBtn.setAttribute("aria-label", rightLabel);
      rightBtn.title = rightLabel;
    }
    if (laneContainer.children[index] !== lane) laneContainer.insertBefore(lane, laneContainer.children[index] ?? null);
    existing.delete(id);
    return prepareLane(lane, column, fittedRange.end - fittedRange.start > 600);
  });
  for (const lane of existing.values()) lane.remove();

  // Reuse measured heights on zoom and filter changes only if typography,
  // column geometry, cluster count and any group heading still match.
  const origin = chronology.getBoundingClientRect().left;
  const narrow = matchMedia("(max-width: 480px)").matches && mode === "religions" && columns.length === 2;
  for (const layout of layouts) {
    const bounds = layout.lane.getBoundingClientRect();
    layout.left = bounds.left - origin;
    layout.right = bounds.right - origin;
    layout.metrics = [bounds.width, layout.tracks, language, fontSize, fontRevision, narrow].join("/");
    const old = previous.get(layout.lane);
    if (old?.metrics !== layout.metrics) continue;
    const sizes = new Map(old.points.map(item => [item.key, item]));
    for (const item of layout.points) {
      const cached = sizes.get(item.key);
      if (cached && cached.headline === item.headline && cached.beforePanel === item.beforePanel &&
          (!item.beforePanel || (cached.panel.group === item.panel.group && cached.panel.dates === item.panel.dates))) {
        item.height = cached.height;
        item.before = cached.before;
      }
    }
  }
  measureLanes(layouts, makePanel, cardGap, reading ? readingRow : null);
  const columnsOfPoints = layouts.map(layout => layout.points);
  // Wrapped cards and multiple milestones in one year determine space on the
  // common ruler. Every column and era must use the resulting coordinates.
  axisInset = reading ? columnsOfPoints[0][0].height / 2 + cardGap : Math.max(20, ...columnsOfPoints.flatMap((points) => points.map(({ height, before, axis }) => height / 2 + 6 + (axis === axisScale.start ? before : 0))));
  chronology.style.setProperty("--axis-inset", axisInset + "px");
  if (state.optimizeSpace) {
    axisScale = createTimelineScale(limits, matchingEvents, matchingEras, columnsOfPoints, cardGap);
  }
  axisDepth = Math.max(1, timelineScroll.clientHeight - headerHeight - axisInset * 2);
  const [minFittedUnits, maxFittedUnits] = viewUnitLimits();
  viewUnits = clamp(axisScale.toUnits(clamp(fittedRange.end, axisScale.start, axisScale.end)) -
    axisScale.toUnits(clamp(fittedRange.start, axisScale.start, axisScale.end)), minFittedUnits, maxFittedUnits);
  pixelsPerUnit = Math.min(axisDepth / viewUnits, axisScale.landmarks.length ? maxCompactPixelsPerUnit : Infinity);
  if (reading) {
    pixelsPerUnit = minCompactPixelsPerUnit;
    viewUnits = Math.min(axisScale.total, axisDepth / pixelsPerUnit);
  }
  chronology.style.setProperty("--axis-depth", axisScale.total * pixelsPerUnit + "px");
  const milestoneBottoms = layouts.map(layout => positionLane(layout, axisY, axisInset, cardGap) + 12);
  const contentHeight = Math.max(axisInset * 2 + axisScale.total * pixelsPerUnit, ...milestoneBottoms);
  chronology.style.setProperty("--lane-height", headerHeight + contentHeight + "px");
  timelineScroll.scrollLeft = columnsChanged ? 0 : scrollLeft;
  updateToolbar();
  scrollToUnits(axisScale.toUnits(fittedRange.start));
  updateSelection();
  if (focusedKey) laneContainer.querySelector('[data-key="' + CSS.escape(focusedKey) + '"] button')?.focus({ preventScroll: true });
}

let unmountMinimap;

function mapViewport({ label, height, graphic, focus }) {
  const focusAttributes = focus ? ' data-map-x="' + focus.x + '" data-map-y="' + focus.y + '"' : "";
  return '<div class="detail-route-toolbar" role="group" aria-label="' + t("minimapZoom") +
    '"><button type="button" data-route-zoom="out" aria-label="' + t("zoomOut") +
    '" disabled>−</button><button type="button" data-route-zoom="in" aria-label="' + t("zoomIn") +
    '">+</button><button type="button" data-route-zoom="reset" disabled>' + t("journeyResetMap") +
    '</button></div><div class="detail-route-viewport" role="region" tabindex="0" aria-label="' + escape(label) +
    '" aria-describedby="minimap-help" style="aspect-ratio:720/' + height + '"><div class="detail-route-scene detail-map-graphic"' +
    focusAttributes + '>' + graphic + '</div></div>';
}

function renderJourneyMap(route) {
  const { image, height, title, source, points, outbound, inbound, outboundLine, inboundLine } = route;
  const path = (line, name) => '<polyline class="detail-route-' + name + '" points="' +
    line.map(({ x, y }) => x + "," + y).join(" ") + '"/>';
  const stopName = (point) => point.uncertain ? t("journeyApproximateStop", { place: point.name }) : point.name;
  const stopLink = (point, content, attributes = "") => '<a href="' + escape(point.url.href) +
    '" target="_blank" rel="noopener noreferrer" aria-label="' + escape(t("openPlaceInMaps", { place: stopName(point) })) +
    '"' + attributes + '>' + content + '</a>';
  const placed = [];
  const leaders = [];
  const offsets = Array.from({ length: 25 }, (_, index) => [index % 5 - 2, Math.floor(index / 5) - 2])
    .sort(([ax, ay], [bx, by]) => Math.hypot(ax, ay) - Math.hypot(bx, by));
  const stopOrder = [...new Set([...outbound, ...inbound])];
  const stopNumbers = new Map(stopOrder.map((id, index) => [id, index + 1]));
  const pins = stopOrder.map((id) => {
    const point = points[id];
    const { x, y } = point;
    const positions = offsets.map(([dx, dy]) => [x + dx * 6, y + dy * 9]);
    const [left, top] = positions.find(([px, py]) => px > 3 && px < 97 && py > 5 && py < 95 &&
      placed.every(([ax, ay]) => Math.hypot((px - ax) / 6, (py - ay) / 9) >= 1)) ?? positions[0];
    placed.push([left, top]);
    if (left !== x || top !== y) leaders.push('<polyline class="detail-route-leader" points="' + x + ',' + y + ' ' + left + ',' + top + '"/>');
    return stopLink(point, '<span class="detail-route-number" aria-hidden="true">' + stopNumbers.get(id) +
      '</span><span class="detail-route-label" aria-hidden="true">' + escape(point.name) + '</span>', ' draggable="false" class="detail-route-pin' + (point.uncertain ? ' detail-route-pin-approximate' : '') + '" title="' + escape(stopName(point)) +
      '" style="left:' + left + '%;top:' + top + '%"');
  }).join("");
  const stopList = (ids, label) => '<strong>' + t(label) + '</strong><ol>' +
    ids.map((id) => '<li value="' + stopNumbers.get(id) + '">' + stopLink(points[id], escape(stopName(points[id]))) + '</li>').join("") + '</ol>';
  const graphic = '<img src="./assets/maps/' + image + '" width="720" height="' + height + '" loading="lazy" alt="">' +
    '<svg class="detail-route-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
    path(inboundLine, "return") + path(outboundLine, "outbound") + leaders.join("") + '</svg>' + pins;
  return '<figure class="detail-map detail-map-interactive detail-route">' + mapViewport({ label: t(title), height, graphic }) +
    '<figcaption><strong>' + t(title) + '</strong>' +
    '<div class="detail-route-key"><span class="detail-route-key-outbound">' + t("journeyOutbound") +
    '</span><span class="detail-route-key-return">' + t("journeyReturn") + '</span></div>' +
    '<small id="minimap-help">' + t("journeyMapHelp") + '</small>' +
    '<small>' + t("journeyApproximate") + (Object.values(points).some((point) => point.uncertain) ?
      " " + t("journeyApproximatePin") : "") + '</small>' +
    '<details><summary>' + t("journeyStops") + '</summary>' + stopList(outbound, "journeyOutbound") +
    stopList(inbound, "journeyReturn") + '</details>' +
    '<a class="detail-map-action" href="' + escape(source) + '" target="_blank" rel="noopener noreferrer">' +
    t("journeySource") + '</a></figcaption></figure>';
}

function renderMilestoneMap(event) {
  const route = milestoneRoute(event.id, language);
  if (route) return renderJourneyMap(route);
  const map = mapFor(event);
  if (!map) return "";
  const continent = map.region === "antarctica" ? t("antarcticMapName") : phrase(map.name, language);
  const isLumbiniBirth = event.id === "birth-of-siddhartha-gautama";
  const place = isLumbiniBirth ? t("lumbiniMapPlace") : map.pin ? (language === "th" ? map.pin.th : map.query) : event.place;
  const alt = isLumbiniBirth ? t("lumbiniMapAlt") : t("milestoneMapAlt", { continent, place });
  const image = isLumbiniBirth ? "./assets/lumbini-asia.webp" : "./assets/maps/" + map.region + (map.region === "antarctica" ? ".svg" : ".webp");
  const marker = isLumbiniBirth
    ? '<span class="detail-map-india" aria-hidden="true">' + phrase("India", language) +
      '</span><span class="detail-map-china" aria-hidden="true">' + phrase("China", language) + '</span>'
    : '<span class="detail-map-pin" aria-hidden="true" style="left:' + map.x + '%;top:' + map.y + '%">' + icon("pin") + '</span>';
  const note = [map.representative ? t("representativeLocation", { place: map.pin ? place : (map.query ?? t("sampleCollectionSite")) }) : "",
    t(map.region === "moon" ? "lunarMapCredit" : ["antarctica", "oceania"].includes(map.region) ? "naturalEarthCredit" : "presentDayBorders")].filter(Boolean).join(" · ");
  const link = ' href="' + escape(map.url.href ?? map.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
    escape(t("openPlaceInMaps", { place })) + '"';
  const graphic = '<a class="detail-map-surface-link" draggable="false"' + link +
    '><img src="' + image + '" width="720" height="' + map.height + '" loading="lazy" decoding="async" alt="' +
    escape(alt) + '"><span class="detail-map-continent" aria-hidden="true">' + escape(continent) + '</span>' +
    marker + '</a>';
  const pinSource = map.pin?.source ?? (map.pin ? event.source?.[1] : undefined);
  const sourceLink = pinSource
    ? '<a class="detail-map-action" href="' + escape(pinSource) + '" target="_blank" rel="noopener noreferrer">' + t("pinSource") + '</a>' : "";
  return '<figure class="detail-map detail-map-interactive">' +
    mapViewport({ label: alt, height: map.height, graphic, focus: map }) +
    '<figcaption><strong>' + escape(map.pin ? place : event.place) + '</strong><small>' + escape(note) + '</small>' +
    '<small id="minimap-help">' + t("minimapHelp") + '</small>' +
    '<a class="detail-map-action"' + link + '>' + t("openInMaps") + '</a>' + sourceLink + '</figcaption></figure>';
}

let detailRequest;
let cachedDetail;

async function renderDetail(focus = false) {
  detailRequest?.abort();
  detailRequest = undefined;
  expandedReading.cancel();
  unmountMinimap?.();
  unmountMinimap = undefined;
  let chosen = currentSelection();
  detail.setAttribute("aria-label", t(chosen?.kind === "era" ? "eraDetails" : "details"));
  if (compactDetail.matches && detailExpanded && chosen && !reader.open) {
    $("#reader-tools").append(zoomControls, shareButton);
    reader.append(detail);
    reader.showModal();
  }
  if (!chosen) {
    if (reader.open) reader.close();
    cachedDetail = undefined;
    detailExpanded = false;
    detail.innerHTML = '<div class="detail-empty"><h2>' + t("details") + '</h2><p>' + t("selectEvent") + '</p></div>';
    return;
  }
  if (compactDetail.matches && !detailExpanded) {
    cachedDetail = undefined;
    detail.replaceChildren();
    return;
  }
  const body = document.createElement("div");
  body.className = "detail-body";
  body.id = "event-details-body";
  detail.replaceChildren(body);
  const previousFocus = document.activeElement;
  if (chosen.detailFile) {
    if (cachedDetail?.id !== chosen.id) {
      cachedDetail = undefined;
      body.innerHTML = '<p class="reading-status" role="status">' + escape(t("detailLoading")) + '</p>';
      const request = new AbortController();
      detailRequest = request;
      try {
        const url = new URL("./content-details/" + chosen.detailFile, import.meta.url);
        const response = await fetch(url, { signal: request.signal });
        if (!response.ok) throw new Error("Details unavailable");
        const record = (await response.json())[chosen.id];
        if (request.signal.aborted) return;
        if (!record?.en?.source || !record.en.significance || !record.th) throw new Error("Invalid milestone");
        cachedDetail = { id: chosen.id, ...record };
      } catch {
        if (request.signal.aborted) return;
        body.innerHTML = '<p class="reading-status" role="status">' + escape(t("detailUnavailable")) +
          '</p><button type="button" class="pill detail-retry">' + escape(t("readingRetry")) + '</button>';
        return;
      } finally {
        if (detailRequest === request) detailRequest = undefined;
      }
    }
    chosen = { ...chosen, ...cachedDetail.en, ...cachedDetail[language], map: cachedDetail.map };
  } else {
    cachedDetail = undefined;
  }
  renderDetailBody(chosen, body);
  if (focus && document.activeElement === previousFocus) $("#event-title")?.focus({ preventScroll: true });
}

function renderDetailBody(chosen, body) {
  const category = groups[chosen.group];
  const illustrationLabel = chosen.imageCaption && !chosen.image?.endsWith("-scene")
    ? chosen.imageCaption
    : t(chosen.kind === "era" ? "eraIllustration" : "illustration", { title: chosen.title });
  const context = chosen.context ? phrase(chosen.context, language) : headingAt(chosen.lane, chosen.year)[1];
  const milestonePanel = milestoneGroup(chosen);
  const googleSearch = new URL("https://www.google.com/search");
  googleSearch.searchParams.set("q", [chosen.title, eventDate(chosen), chosen.place].join(" "));
  googleSearch.searchParams.set("hl", language);
  const searchLabel = t("google", { title: chosen.title });
  body.innerHTML =
    '<div class="detail-hero ' + chosen.lane + '">' +
    (chosen.noImage ? '' : '<img class="milestone-image" src="./assets/milestones/' + (chosen.image ?? chosen.id) + '.webp" srcset="./assets/milestones/' + (chosen.image ?? chosen.id) + '-480.webp 480w, ./assets/milestones/' + (chosen.image ?? chosen.id) + '-768.webp 768w, ./assets/milestones/' + (chosen.image ?? chosen.id) + '.webp 1200w" sizes="' + contentImageSizes() + '" alt="' +
    escape(illustrationLabel) + '" width="1200" height="800" decoding="async" fetchpriority="high">') +
    '<a class="google-search hero-google" href="' + escape(googleSearch.href) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
    escape(searchLabel) + '" title="' + escape(searchLabel) + '">' +
    '<svg class="google-logo" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>' +
    '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>' +
    '<path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/>' +
    '<path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/>' +
    '</svg></a></div>' +
    '<div class="detail-content">' + (chosen.imageCaption ? '<p class="detail-image-caption">' + escape(chosen.imageCaption) + '</p>' : '') +
    '<div class="event-heading"><h2 id="event-title" tabindex="-1">' + escape(chosen.title) +
    '</h2></div><div class="date-chip">' + escape(eventDate(chosen)) +
    '</div>' + (milestonePanel
      ? '<button type="button" class="detail-milestone-group" data-milestone-group="' + milestonePanel.id +
        '" aria-controls="event-dialog" aria-haspopup="dialog" title="' +
        escape(t("openMilestoneGroup", { title: milestonePanel.title[language] })) + '">' +
        icon("layers") + escape(milestonePanel.title[language]) + '</button>'
      : "") + '<div class="detail-meta"><span>' + icon("temple") + "<span>" + escape(context) + '</span></span><span class="meta-category">' +
    icon(chosen.group === "philosophies" ? "lotus" : category.icon) + "<span>" + escape(phrase(category.singular, language)) + "</span></span><span>" + icon("pin") +
    "<span>" + escape(chosen.place) + '</span></span></div><p class="detail-summary">' + escape(chosen.summary) + "</p>" +
    (chosen.note ? '<p class="detail-note">' + escape(chosen.note) + "</p>" : "") +
    (readingMode() && milestonePanel?.id === "three-kingdoms" ? '<button type="button" class="pill" data-three-kingdoms-map>' +
      icon("pin") + escape(t("openThreeKingdomsMap")) + '</button>' : "") +
    '<section class="significance" aria-label="' + t(chosen.kind === "era" ? "eraHighlights" : "significance") + '"><h3>' +
    t(chosen.kind === "era" ? "eraHighlights" : "significance") + '</h3><ul>' +
    chosen.significance.map((item) => "<li>" + escape(item) + "</li>").join("") +
    '</ul></section><a class="source-link" href="' + escape(chosen.source[1]) + '" target="_blank" rel="noopener noreferrer">' +
    t("source") + " · " + escape(chosen.source[0]) + '</a>' + renderMilestoneMap(chosen) +
    '<article class="expanded-reading" aria-label="' + t("expandedReading") + '" hidden></article>' +
    '</div><div class="detail-landscape" aria-hidden="true"></div>';
  unmountMinimap = mountMinimap(detail.querySelector(".detail-map-interactive"));
  expandedReading.update();
}

function updateAll() {
  rangeMotion.cancel();
  cancelWheelGesture();
  renderDetail();
  renderTimeline();
  rememberView();
}

function scheduleRender() {
  if (!frame) frame = requestAnimationFrame(() => {
    syncViewportToScroll();
    renderTimeline();
  });
}

function setRange(start, end) {
  rangeMotion.cancel();
  cancelWheelGesture();
  state.range = fitRange(start, end, limits);
  renderTimeline();
  rememberView();
}

function panToUnits(start) {
  rangeMotion.cancel();
  cancelWheelGesture();
  scrollToUnits(start);
  rememberView();
}

function move(direction) {
  syncViewportToScroll();
  panToUnits(axisScale.toUnits(state.range.start) + direction * viewUnits * .65);
}

function zoomRange(range, factor, ratio) {
  const start = axisScale.toUnits(range.start);
  const width = axisScale.toUnits(range.end) - start;
  const [minUnits, maxUnits] = viewUnitLimits();
  const nextWidth = clamp(width * factor, minUnits, maxUnits);
  const anchor = start + width * ratio;
  const next = rangeFromUnits(anchor - nextWidth * ratio, nextWidth);
  if (next.end - next.start >= 1) return next;
  const first = axisScale.toAxis(anchor) - ratio;
  return fitRange(first, first + 1, limits);
}

function selectEvent(event, origin = "timeline", focus = false) {
  if (!event) return;
  rangeMotion.cancel();
  cancelWheelGesture();
  const axis = toAxis(event.year);
  const searchRange = origin === "search" && !state.optimizeSpace && (span() > 400 || !inView(axis)) ? fitRange(axis - 200, axis + 200, limits) : null;
  const keepComparison = origin !== "search" && event.group === "religions" && religionsToCompare().length > 1 && inView(axis);
  const filtersChanged = !matchesFilters(event);
  if (origin === "search") {
    state.groups.add(event.group);
    const selected = state.topics.get(event.group);
    if (selected) {
      selected.add(topicFor(event));
      if (selected.size === Object.keys(topics[event.group]).length) state.topics.delete(event.group);
    }
    if (state.region !== "all" && state.region !== event.region) state.region = "all";
  }
  state.event = event.id;
  detailExpanded = compactDetail.matches;
  renderDetail(focus);
  if (origin !== "timeline" && (searchRange || filtersChanged)) renderTimeline(searchRange ?? state.range);
  else updateSelection();
  if (origin !== "timeline" && !keepComparison) {
    const center = searchRange ? axisScale.toUnits(searchRange.start) + viewUnits / 2 : axisScale.toUnits(axis);
    const start = clamp(center - viewUnits / 2, 0, Math.max(0, axisScale.total - viewUnits));
    if (Math.abs(start - axisScale.toUnits(state.range.start)) > 1e-7) scrollToUnits(start);
    revealMilestone();
  }
  rememberView();
}

function selectEra(era, focus = false) {
  if (!era) return;
  rangeMotion.cancel();
  cancelWheelGesture();
  state.event = era.id;
  detailExpanded = compactDetail.matches;
  renderDetail(focus);
  updateSelection();
  rememberView();
}

let listedMilestoneGroup;
function showEventList(list, open = true, milestonePanel) {
  listedEvents = list;
  listedMilestoneGroup = milestonePanel;
  $("#event-list-title").textContent = milestonePanel?.title[language] ?? t("eventsInView");
  $("#event-list").innerHTML = list.map((event) => localizeEvent(byId.get(event.id), language)).map((event) =>
    '<button type="button" data-list-event="' + event.id + '"><span>' + escape(event.title) + "</span><small>" + escape(eventDate(event)) + "</small></button>"
  ).join("");
  if (open) eventDialog.showModal();
}

function normalize(text) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[’']/g, "");
}

// Each row contains its titles once, followed by the other searchable fields.
// The line break preserves title priority without retaining a second title copy.
let searchableCache;
function getSearchable() {
  return searchableCache ??= events.map(event => {
    const thai = localizeEvent(event, "th");
    const group = milestoneGroup(event);
    const date = englishEventDate(event);
    const fields = [group?.title.en, group?.title.th, event.names, event.place, thai.place, event.region,
      phrase(event.region, "th"), date, localizeDate(date, "th"), headingAt(event.lane, event.year, "en")[1],
      headingAt(event.lane, event.year, "th")[1]];
    return normalize(event.title + " " + thai.title + "\n" + fields.join(" "));
  });
}

function renderMatches() {
  const query = normalize(search.value.trim());
  if (!query) {
    closeSearch();
    return;
  }
  const tokens = query.split(/\s+/);
  const index = getSearchable();
  const titles = [];
  const other = [];
  for (let i = 0; i < index.length && titles.length < 12; i++) {
    const row = index[i];
    if (!tokens.every(token => row.includes(token))) continue;
    const hit = row.indexOf(query);
    if (hit >= 0 && hit < row.indexOf("\n")) titles.push(events[i]);
    else if (other.length < 12) other.push(events[i]);
  }
  matches = titles.concat(other).slice(0, 12).map(event => localizeEvent(event, language));
  activeMatch = -1;
  search.removeAttribute("aria-activedescendant");
  searchResults.hidden = false;
  search.setAttribute("aria-expanded", "true");
  searchResults.innerHTML = matches.length
    ? matches.map((event, index) => '<div id="search-option-' + index + '" class="search-option" role="option" aria-selected="false" data-result="' +
      index + '"><span>' + escape(event.title) + "</span><small>" + escape(eventDate(event)) + "</small></div>").join("")
    : '<div class="search-empty" role="option" aria-disabled="true">' + t("noResults") + '</div>';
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
  clearTimeout(searchInputTimer);
  searchableCache = undefined;
  searchResults.replaceChildren();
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
  if (compactDetail.matches) mobileSearch(false);
  else closeSearch();
  selectEvent(event, "search", focus);
}

groupControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-group], [data-only-group]");
  if (!button) return;
  const onlyGroup = button.dataset.onlyGroup;
  const group = onlyGroup ?? button.dataset.group;
  syncViewportToScroll();
  if (onlyGroup) state.groups = new Set([group]);
  else if (state.groups.has(group)) state.groups.delete(group);
  else state.groups.add(group);
  if (!currentSelection()) state.event = null;
  if (group === "religions" || singleGroup() === "religions") fitReligionComparison();
  updateAll();
});

groupControls.addEventListener("change", (event) => {
  const menu = event.target.closest("[data-topic-group]");
  if (!menu) return;
  const group = menu.dataset.topicGroup;
  const options = [...menu.querySelectorAll("[data-topic]")];
  if (event.target.hasAttribute("data-topic-all")) {
    for (const option of options) option.checked = event.target.checked;
  }
  const selected = new Set(options.filter((option) => option.checked).map((option) => option.dataset.topic));
  syncViewportToScroll();
  if (selected.size) state.groups.add(group);
  else state.groups.delete(group);
  const allChanged = event.target.hasAttribute("data-topic-all");
  if (selected.size && (selected.size < options.length || (group === "religions" && !allChanged))) {
    state.topics.set(group, selected);
  }
  else state.topics.delete(group);
  if (!currentSelection()) state.event = null;
  const comparing = group === "religions" && religionsToCompare().length > 1;
  if (comparing) fitReligionComparison();
  updateAll();
  if (!comparing && event.target.checked && event.target.dataset.topic) revealTopic(group);
  positionTopicMenu();
});

function positionTopicMenu() {
  const menu = groupControls.querySelector(".topic-menu:popover-open");
  if (!menu) return;
  positionFilterPopover(menu, menu.closest(".group-button").querySelector(".group-caption"));
}

function positionFilterPopover(menu, trigger) {
  if (compactDetail.matches) {
    menu.removeAttribute("style");
    return;
  }
  const anchor = trigger.getBoundingClientRect();
  const margin = 8;
  const above = Math.max(0, anchor.top - margin * 2);
  const below = Math.max(0, document.documentElement.clientHeight - anchor.bottom - margin * 2);
  const openAbove = below < Math.min(menu.scrollHeight, above);
  menu.style.maxHeight = (openAbove ? above : below) + "px";
  menu.style.left = clamp(anchor.left, margin, document.documentElement.clientWidth - menu.offsetWidth - margin) + "px";
  menu.style.top = (openAbove ? anchor.top - menu.offsetHeight - margin : anchor.bottom + margin) + "px";
}

groupControls.addEventListener("toggle", positionTopicMenu, true);
window.addEventListener("resize", positionTopicMenu);
window.addEventListener("scroll", positionTopicMenu, { passive: true });

function revealTopic(group) {
  const midpoint = (state.range.start + state.range.end) / 2;
  let nearest;
  for (const entry of byId.values()) {
    if (entry.group !== group || !matchesFilters(entry)) continue;
    const axis = entry.kind === "era"
      ? clamp(midpoint, toAxis(entry.from), toAxis(entry.to))
      : toAxis(entry.year);
    if (!nearest || Math.abs(axis - midpoint) < Math.abs(nearest.axis - midpoint)) {
      nearest = { axis, lane: columnFor(entry) };
    }
  }
  if (!nearest) return;
  if (!inView(nearest.axis)) panToUnits(axisScale.toUnits(nearest.axis) - viewUnits / 2);
  const lane = laneContainer.querySelector('[data-lane="' + nearest.lane + '"]');
  if (!lane) return;
  const bounds = lane.getBoundingClientRect();
  const frame = timelineScroll.getBoundingClientRect();
  const left = frame.left + ruler.clientWidth;
  const right = frame.left + timelineScroll.clientWidth;
  if (bounds.left < left || bounds.right > right) timelineScroll.scrollLeft += bounds.left - left;
}

perspectiveOptions.addEventListener("change", (event) => {
  const option = event.target.closest("input");
  if (!option?.checked || option.disabled) return;
  syncViewportToScroll();
  state.perspective = validPerspective(option.value, state.groups);
  if (compactDetail.matches && state.perspective === "auto") state.optimizeSpace = true;
  rangeMotion.cancel();
  cancelWheelGesture();
  renderTimeline();
  rememberView();
});

function positionPerspectiveChooser() {
  if (perspectiveChooser.matches(":popover-open")) positionFilterPopover(perspectiveChooser, perspective);
}

perspectiveChooser.addEventListener("toggle", () => {
  const open = perspectiveChooser.matches(":popover-open");
  perspective.setAttribute("aria-expanded", String(open));
  if (open) {
    positionPerspectiveChooser();
    perspectiveOptions.querySelector(":checked")?.focus();
  }
});
window.addEventListener("resize", positionPerspectiveChooser);
window.addEventListener("scroll", positionPerspectiveChooser, { passive: true });

function closePerspectiveChooser() {
  perspectiveChooser.hidePopover();
  perspective.focus({ preventScroll: true });
}

perspectiveOptions.addEventListener("click", (event) => {
  const card = event.target.closest(".perspective-card");
  if (event.detail && card && !card.control.disabled && !event.target.matches("input")) {
    requestAnimationFrame(() => {
      if (perspectiveChooser.matches(":popover-open")) closePerspectiveChooser();
    });
  }
});
perspectiveOptions.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.matches("input")) {
    event.preventDefault();
    closePerspectiveChooser();
  }
});

function renderRegionOptions() {
  const descriptions = {
    "Africa": ["Nile, Sahara and African kingdoms", "ลุ่มไนล์ ซาฮารา และอาณาจักรแอฟริกา"],
    "Americas": ["North and South America", "อเมริกาเหนือและอเมริกาใต้"],
    "Europe": ["Mediterranean and European societies", "เมดิเตอร์เรเนียนและสังคมยุโรป"],
    "Central Asia": ["Silk Roads and the Central Asian interior", "เส้นทางสายไหมและดินแดนเอเชียกลาง"],
    "East Asia": ["China, Japan and Korea", "จีน ญี่ปุ่น และเกาหลี"],
    "South Asia": ["India, Nepal and the surrounding region", "อินเดีย เนปาล และพื้นที่ใกล้เคียง"],
    "Southeast Asia": ["Mainland and maritime Southeast Asia", "เอเชียตะวันออกเฉียงใต้ภาคพื้นทวีปและหมู่เกาะ"],
    "West Asia": ["Mesopotamia, Persia and Arabia", "เมโสโปเตเมีย เปอร์เซีย และอาระเบีย"],
  };
  const entries = [...byId.values()].filter((entry) => {
    const selected = state.topics.get(entry.group);
    return state.groups.has(entry.group) && (!selected || selected.has(topicFor(entry)));
  });
  const card = (value) => {
    const all = value === "all";
    const count = all ? entries.length : entries.filter((entry) => entry.region === value).length;
    const description = all ? t("regionEverywhere") : descriptions[value]?.[language === "th" ? 1 : 0] ?? "";
    return '<label class="region-card' + (all ? ' region-card-all' : '') + '">' +
      '<input type="radio" name="timeline-region" value="' + escape(value) + '"' + (state.region === value ? ' checked' : '') + '>' +
      '<span class="region-card-icon" aria-hidden="true">' + icon(all ? "globe" : "pin") + '</span>' +
      '<span class="region-card-copy"><strong>' + escape(all ? t("allRegions") : phrase(value, language)) +
      '</strong><small>' + escape(description) + '</small><span class="region-card-count">' +
      escape(t("regionItems", { count })) + '</span></span><span class="region-card-check" aria-hidden="true">' + icon("check") + '</span></label>';
  };
  const section = (title, values) => values.length ? '<div class="region-section"><h3>' + escape(t(title)) +
    '</h3><div class="region-grid">' + values.map(card).join("") + '</div></div>' : "";
  regionOptions.innerHTML = card("all") + section("regionWorld", regions.filter((name) => !name.endsWith("Asia"))) +
    section("regionAsia", regions.filter((name) => name.endsWith("Asia")));
  updateRegionControl();
}

function updateRegionControl() {
  $("#region-value").textContent = state.region === "all" ? t("allRegions") : phrase(state.region, language);
  region.querySelector(".region-trigger-icon").innerHTML = icon(state.region === "all" ? "globe" : "pin");
  for (const input of regionOptions.querySelectorAll("input")) input.checked = input.value === state.region;
}

function positionRegionChooser() {
  if (regionChooser.matches(":popover-open")) positionFilterPopover(regionChooser, region);
}
function closeRegionChooser() {
  regionChooser.hidePopover();
  region.focus({ preventScroll: true });
}
regionChooser.addEventListener("toggle", () => {
  const open = regionChooser.matches(":popover-open");
  region.setAttribute("aria-expanded", String(open));
  if (open) {
    renderRegionOptions();
    positionRegionChooser();
    regionOptions.querySelector(":checked")?.focus({ preventScroll: true });
  }
});
window.addEventListener("resize", positionRegionChooser);
window.addEventListener("scroll", positionRegionChooser, { passive: true });
regionOptions.addEventListener("change", (event) => {
  const input = event.target.closest('input[name="timeline-region"]');
  if (!input?.checked) return;
  syncViewportToScroll();
  state.region = input.value;
  if (!currentSelection()) state.event = null;
  fitReligionComparison();
  updateAll();
});
regionOptions.addEventListener("click", (event) => {
  if (event.detail && event.target.closest(".region-card")) {
    requestAnimationFrame(() => { if (regionChooser.matches(":popover-open")) closeRegionChooser(); });
  }
});
regionChooser.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeRegionChooser();
  }
});
regionOptions.addEventListener("keydown", (event) => {
  if (["Home", "End"].includes(event.key) && event.target.matches("input")) {
    event.preventDefault();
    const inputs = [...regionOptions.querySelectorAll("input")];
    const input = event.key === "Home" ? inputs[0] : inputs.at(-1);
    input.focus({ preventScroll: true });
    input.click();
  }
  if (event.key === "Enter" && event.target.matches("input")) {
    event.preventDefault();
    closeRegionChooser();
  }
});

search.addEventListener("input", () => {
  clearTimeout(searchInputTimer);
  searchInputTimer = setTimeout(renderMatches, 60);
});
search.addEventListener("focus", () => { if (search.value.trim()) renderMatches(); });
search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (compactDetail.matches) $("#mobile-search-close").click();
    else closeSearch();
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
  if (!languageControl.contains(event.target)) closeLanguageMenu();
});
document.addEventListener("focusin", (event) => {
  if (!languageControl.contains(event.target)) closeLanguageMenu();
});

$("#earlier").addEventListener("click", () => move(-1));
$("#later").addEventListener("click", () => move(1));
function setFontSize(value) {
  syncViewportToScroll();
  rangeMotion.cancel();
  cancelWheelGesture();
  fontSize = clamp(value, 80, 200);
  document.documentElement.style.fontSize = fontSize + "%";
  try { localStorage.setItem(fontStorageKey, String(fontSize)); } catch { /* Keep the setting for this session. */ }
  renderTimeline();
}
$("#font-larger").addEventListener("click", () => setFontSize(fontSize + 10));
$("#font-smaller").addEventListener("click", () => setFontSize(fontSize - 10));
$("#font-reset").addEventListener("click", () => setFontSize(100));
optimizeSpace.addEventListener("click", () => {
  syncViewportToScroll();
  rangeMotion.cancel();
  cancelWheelGesture();
  state.optimizeSpace = !state.optimizeSpace;
  if (state.optimizeSpace) startAtFirstMilestone();
  renderTimeline();
  rememberView();
});

function openMilestoneGroupFrom(target) {
  const trigger = target.closest("[data-milestone-group]");
  if (!trigger) return false;
  const group = milestoneGroupById(trigger.dataset.milestoneGroup);
  showEventList(group.members.map((id) => byId.get(id)).sort((a, b) => a.year - b.year || (a.sequence ?? 0) - (b.sequence ?? 0)), true, group);
  return true;
}

timeline.addEventListener("click", (event) => {
  if (openMilestoneGroupFrom(event.target)) return;
  if (event.target.closest("[data-three-kingdoms-map]")) {
    threeKingdomsMapDialog.showModal();
    return;
  }
  const target = event.target.closest("[data-event], [data-era], [data-cluster], [data-show-all]");
  if (!target) return;
  if (target.hasAttribute("data-show-all")) {
    state.region = "all";
    state.groups = new Set(Object.keys(groups));
    state.topics.clear();
    updateAll();
  } else if (target.dataset.era) {
    selectEra(byId.get(target.dataset.era), event.detail === 0);
  } else if (target.dataset.cluster) {
    const list = clusterEvents.get(target.dataset.cluster);
    if (list?.length) showEventList(list);
  } else {
    selectEvent(byId.get(target.dataset.event), "timeline", event.detail === 0);
  }
});

detail.addEventListener("click", (event) => {
  if (openMilestoneGroupFrom(event.target)) return;
  if (event.target.closest("[data-three-kingdoms-map]")) threeKingdomsMapDialog.showModal();
  if (event.target.closest(".detail-retry")) renderDetail(true);
});

eventDialog.addEventListener("close", () => {
  listedEvents = [];
  listedMilestoneGroup = undefined;
  $("#event-list").replaceChildren();
});

eventDialog.addEventListener("click", (event) => {
  const row = event.target.closest("[data-list-event]");
  if (!row) return;
  eventDialog.close();
  const milestone = byId.get(row.dataset.listEvent);
  selectEvent(milestone, matchesFilters(milestone) ? "list" : "search", event.detail === 0);
});

timeline.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  // Native Tab can skip unmounted milestones in a sparse column.
  if (event.key === "Tab" && event.target.matches(".event-button")) {
    const layout = layouts.find(layout => layout.layer.contains(event.target));
    if (!layout) return;
    const index = layout.points.findIndex(item => item.node === event.target.parentElement);
    const next = layout.points[index + (event.shiftKey ? -1 : 1)];
    if (next && !next.node) {
      event.preventDefault();
      timelineScroll.scrollTop = next.top - timelineScroll.clientHeight / 2;
      syncViewportToScroll();
      next.node?.firstElementChild.focus();
    }
    return;
  }
  if (event.target !== timeline && event.target !== timelineScroll) return;
  const actions = {
    PageUp: () => move(-1),
    PageDown: () => move(1),
    ArrowUp: () => move(-1),
    ArrowDown: () => move(1),
    "+": () => setFontSize(fontSize + 10),
    "=": () => setFontSize(fontSize + 10),
    "-": () => setFontSize(fontSize - 10),
    Home: () => panToUnits(0),
    End: () => panToUnits(axisScale.total - viewUnits),
  };
  if (event.target === timelineScroll && !["+", "=", "-"].includes(event.key)) return;
  if (Object.hasOwn(actions, event.key)) {
    event.preventDefault();
    actions[event.key]();
  }
});

timeline.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || !event.isPrimary) return;
  rangeMotion.cancel();
  cancelWheelGesture();
  if (event.pointerType !== "mouse" || !event.target.closest(".chronology") || event.target.closest("button, .lane-heading")) return;
  drag = { id: event.pointerId, y: event.clientY, scrollTop: timelineScroll.scrollTop, started: false };
});

// Column reordering: drag-and-drop headers or click left/right move buttons.
let draggedColumnId = null;
function clearColumnDropMarkers() {
  for (const lane of laneContainer.querySelectorAll(".is-dragging-column, .is-drop-before, .is-drop-after")) {
    lane.classList.remove("is-dragging-column", "is-drop-before", "is-drop-after");
  }
}
function currentColumnIds() {
  return Array.from(laneContainer.children, (lane) => lane.dataset.lane);
}
laneContainer.addEventListener("click", (event) => {
  const moveBtn = event.target.closest("[data-move-column]");
  if (!moveBtn || moveBtn.disabled) return;
  const lane = moveBtn.closest(".lane");
  const mode = chronology.dataset.columnMode;
  if (!lane || !mode) return;
  const ids = currentColumnIds();
  const from = ids.indexOf(lane.dataset.lane);
  const to = from + Number(moveBtn.dataset.moveColumn);
  if (from < 0 || to < 0 || to >= ids.length) return;
  const [moved] = ids.splice(from, 1);
  ids.splice(to, 0, moved);
  commitColumnOrder(mode, ids);
});
laneContainer.addEventListener("dragstart", (event) => {
  const heading = event.target.closest(".lane-heading[draggable='true']");
  if (!heading || event.target.closest("button")) {
    if (event.target.closest(".lane-heading")) event.preventDefault();
    return;
  }
  const lane = heading.closest(".lane");
  if (!lane) return;
  draggedColumnId = lane.dataset.lane;
  lane.classList.add("is-dragging-column");
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggedColumnId);
  }
});
laneContainer.addEventListener("dragover", (event) => {
  if (!draggedColumnId) return;
  const targetLane = event.target.closest(".lane");
  if (!targetLane || targetLane.dataset.lane === draggedColumnId) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
  const rect = targetLane.getBoundingClientRect();
  const after = event.clientX > rect.left + rect.width / 2;
  for (const lane of laneContainer.querySelectorAll(".is-drop-before, .is-drop-after")) {
    if (lane !== targetLane) lane.classList.remove("is-drop-before", "is-drop-after");
  }
  targetLane.classList.toggle("is-drop-before", !after);
  targetLane.classList.toggle("is-drop-after", after);
});
laneContainer.addEventListener("drop", (event) => {
  if (!draggedColumnId) return;
  const targetLane = event.target.closest(".lane");
  const mode = chronology.dataset.columnMode;
  const fromId = draggedColumnId;
  draggedColumnId = null;
  clearColumnDropMarkers();
  if (!targetLane || !mode || targetLane.dataset.lane === fromId) return;
  event.preventDefault();
  const rect = targetLane.getBoundingClientRect();
  const after = event.clientX > rect.left + rect.width / 2;
  const ids = currentColumnIds();
  const fromIndex = ids.indexOf(fromId);
  if (fromIndex < 0) return;
  ids.splice(fromIndex, 1);
  let targetIndex = ids.indexOf(targetLane.dataset.lane);
  if (targetIndex < 0) return;
  if (after) targetIndex += 1;
  ids.splice(targetIndex, 0, fromId);
  commitColumnOrder(mode, ids);
});
laneContainer.addEventListener("dragend", () => {
  draggedColumnId = null;
  clearColumnDropMarkers();
});
timeline.addEventListener("pointermove", (event) => {
  if (drag?.id !== event.pointerId) return;
  const dy = event.clientY - drag.y;
  if (!drag.started && Math.abs(dy) < 7) return;
  if (!drag.started) {
    drag.started = true;
    timeline.setPointerCapture(event.pointerId);
    timeline.classList.add("is-dragging");
  }
  timelineScroll.scrollTop = drag.scrollTop - dy;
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

function cancelWheelGesture() {
  if (wheelFrame) cancelAnimationFrame(wheelFrame);
  wheelFrame = 0;
  wheelGesture = null;
}

timeline.addEventListener("wheel", (event) => {
  rangeMotion.cancel();
  if (!event.ctrlKey || !event.deltaY || chronology.hidden) return;
  event.preventDefault();
  const time = performance.now();
  if (!wheelGesture || time - wheelGesture.time > 180 || state.range !== wheelGesture.appliedRange) {
    wheelGesture = { time, range: { ...state.range }, appliedRange: state.range };
  }
  wheelGesture.time = time;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? axisDepth : 1;
  const pixels = clamp(event.deltaY * unit, -100, 100);
  const range = wheelGesture.range;
  const viewport = timelineScroll.getBoundingClientRect();
  const ratio = clamp((event.clientY - viewport.top - headerHeight - axisInset) / axisDepth, 0, 1);
  // Keep fractional dates during a gesture so tiny trackpad movements add up evenly.
  wheelGesture.range = zoomRange(range, Math.exp(pixels * wheelZoomSensitivity), ratio);
  if (!wheelFrame) {
    wheelFrame = requestAnimationFrame(() => {
      wheelFrame = 0;
      if (state.range !== wheelGesture.appliedRange) return;
      state.range = wheelGesture.range;
      renderTimeline();
      wheelGesture.appliedRange = state.range;
      clearTimeout(viewSaveTimer);
      viewSaveTimer = setTimeout(rememberView, 250);
    });
  }
}, { passive: false });

function rangeInputLabel(year) {
  if (year <= -13000) {
    const label = ageLabel(year, language, true);
    if (parseYear(label) === year) return label;
  }
  return yearLabel(year);
}

$("#range").addEventListener("click", () => {
  const range = readingMode() && !chronology.hidden ? visibleDateRange() : state.range;
  const { start, end } = range.start === range.end ? fitRange(range.start, range.end + 1, limits) : range;
  $("#range-from").value = rangeInputLabel(toYear(start));
  $("#range-to").value = rangeInputLabel(toYear(end));
  $("#range-error").hidden = true;
  rangeDialog.showModal();
});
$("#range-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const from = parseYear($("#range-from").value);
  const to = parseYear($("#range-to").value);
  const error = $("#range-error");
  if (from === null || to === null || from < earliestYear || to > present || from >= to) {
    error.textContent = t("rangeError", { year: present });
    error.hidden = false;
    return;
  }
  rangeDialog.close();
  timelineScroll.scrollTop = 0;
  setRange(toAxis(from), toAxis(to));
});
$("#range-reset").addEventListener("click", () => {
  state = { range: { ...openingRange }, region: "all", groups: new Set(defaultGroups), perspective: "auto", topics: new Map(), event: compactDetail.matches ? null : openingEvent, optimizeSpace: true };
  startAtFirstMilestone();
  detailExpanded = false;
  rangeDialog.close();
  timelineScroll.scrollTop = 0;
  timelineScroll.scrollLeft = 0;
  updateAll();
});

for (const button of document.querySelectorAll("[data-close-dialog]")) {
  button.addEventListener("click", () => button.closest("dialog").close());
}

function rememberView() {
  clearTimeout(viewSaveTimer);
  viewSaveTimer = 0;
  const range = { start: Number(state.range.start.toFixed(7)), end: Number(state.range.end.toFixed(7)) };
  const snapshot = JSON.stringify({ query: viewParams().toString(), range });
  if (snapshot === lastSavedView) return;
  lastSavedView = snapshot;
  try { localStorage.setItem(viewStorageKey, snapshot); } catch { /* This tab can still remember its view. */ }
  try { history.replaceState({ ...history.state, [viewStorageKey]: snapshot }, ""); } catch { /* Browser storage can still restore the opening view. */ }
}

function viewParams() {
  const params = new URLSearchParams();
  const range = toYear(state.range.start) === toYear(state.range.end) ? fitRange(state.range.start, state.range.end, limits) : state.range;
  params.set("from", String(toYear(range.start)));
  params.set("to", String(toYear(range.end)));
  params.set("region", state.region);
  params.set("groups", [...state.groups].join(","));
  if (state.perspective !== "auto") params.set("perspective", state.perspective);
  if (state.topics.size) {
    const selected = [...state.topics].flatMap(([group, choices]) => [...choices].map((topic) => group + ":" + topic));
    params.set("topics", selected.join(","));
  }
  const selected = currentSelection();
  params.set("event", selected?.kind === "era" ? "" : selected?.id ?? "");
  if (selected?.kind === "era") params.set("era", selected.id);
  params.set("lang", language);
  if (!state.optimizeSpace) params.set("optimize", "0");
  return params;
}

function viewUrl() {
  const selected = currentSelection();
  if (directoryLink && selected && selected.kind !== "era") {
    const url = new URL(article(language, selected.id), document.baseURI);
    url.hash = "timeline?" + viewParams().toString();
    return url;
  }
  const url = directoryLink ? new URL("./" + homepage(language), document.baseURI) : new URL(location.href);
  url.search = viewParams().toString();
  url.hash = "";
  return url;
}

function setLanguage(nextLanguage) {
  if (!["th", "en"].includes(nextLanguage) || nextLanguage === language) return;
  syncViewportToScroll();
  const oldSelection = currentSelection();
  const searchWasSelection = search.value === oldSelection?.title;
  language = nextLanguage;
  if (linkParams.has("lang")) {
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(history.state, "", url);
  }
  try { localStorage.setItem("history-language", language); } catch { /* The view also stores the selected language. */ }
  applyLanguage();
  updateAll();
  if (searchWasSelection) search.value = currentSelection()?.title ?? "";
  if (!searchResults.hidden) renderMatches();
  if (eventDialog.open) showEventList(listedEvents, false, listedMilestoneGroup);
  if (rangeDialog.open) {
    $("#range-from").value = rangeInputLabel(toYear(state.range.start));
    $("#range-to").value = rangeInputLabel(toYear(state.range.end));
    $("#range-error").hidden = true;
  }
}

function closeLanguageMenu(restoreFocus = false) {
  languageMenu.hidden = true;
  languageTrigger.setAttribute("aria-expanded", "false");
  if (restoreFocus) languageTrigger.focus({ preventScroll: true });
}

function openLanguageMenu(index = languageOptions.findIndex((option) => option.dataset.language === language)) {
  languageMenu.hidden = false;
  languageTrigger.setAttribute("aria-expanded", "true");
  languageOptions[Math.max(0, index)]?.focus({ preventScroll: true });
}

languageTrigger.addEventListener("click", () => {
  if (languageMenu.hidden) openLanguageMenu();
  else closeLanguageMenu();
});

languageMenu.addEventListener("click", (event) => {
  const option = event.target.closest("[data-language]");
  if (!languageOptions.includes(option)) return;
  setLanguage(option.dataset.language);
  closeLanguageMenu(true);
});

languageControl.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    if (languageMenu.hidden) openLanguageMenu(direction === 1 ? 0 : languageOptions.length - 1);
    else {
      const current = languageOptions.indexOf(document.activeElement);
      languageOptions[(current + direction + languageOptions.length) % languageOptions.length]?.focus({ preventScroll: true });
    }
  } else if (!languageMenu.hidden && (event.key === "Home" || event.key === "End")) {
    event.preventDefault();
    languageOptions[event.key === "Home" ? 0 : languageOptions.length - 1]?.focus({ preventScroll: true });
  } else if (!languageMenu.hidden && event.key === "Escape") {
    event.preventDefault();
    closeLanguageMenu(true);
  } else if (event.key === "Tab") closeLanguageMenu();
});

$("#share").addEventListener("click", async () => {
  const url = viewUrl();
  const link = $("#share-link");
  link.value = url.href;
  shareDialog.showModal();
  link.select();
  try {
    await navigator.clipboard.writeText(url.href);
    showStatus(t("copied"));
  } catch {
    link.focus();
  }
});

new ResizeObserver(() => {
  if (!contentWidthChanging) scheduleRender();
}).observe(timelineScroll);
if (!rememberedView && (!initialParams.has("from") || !initialParams.has("to"))) {
  if (state.optimizeSpace) startAtFirstMilestone();
  else fitReligionComparison();
}
const linkedEvent = !rememberedView && initialParams.get("event") && currentSelection();
if (linkedEvent && !initialParams.has("from")) {
  // An article link has no saved viewport. Locate it like a search result.
  renderTimeline();
  selectEvent(linkedEvent, "search");
} else {
  if (linkedEvent && compactDetail.matches) detailExpanded = true;
  renderDetail();
  renderTimeline();
  if (linkedEvent) revealMilestone();
}
if (document.fonts) {
  const remeasure = () => { fontRevision++; scheduleRender(); };
  document.fonts.ready.then(remeasure);
  document.fonts.addEventListener("loadingdone", remeasure);
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden || (!scrollFrame && !viewSaveTimer && !rangeMotion.isAnimating())) return;
  syncViewportToScroll();
  rememberView();
});
