import { groups } from "./history.js?v=maritime-empires";
import { continents, continentFor, topics, topicFor, topicBanners } from "./topics.js?v=africa";

const overviewModes = ["auto", "continents", "regions", "categories", "topics"];
const religionStyles = {
  buddhism: { theme: "buddhism", glyph: "lotus" },
  christianity: { theme: "rome", glyph: "cross" },
  islam: { theme: "connections", glyph: "crescent" },
  hinduism: { theme: "buddhism", glyph: "temple" },
  judaism: { theme: "persia", glyph: "menorah" },
  jainism: { theme: "buddhism", glyph: "temple" },
  sikhism: { theme: "china", glyph: "khanda" },
};

export function validPerspective(value, activeGroups) {
  return overviewModes.includes(value) || activeGroups.has(value) ? value : "auto";
}

export function columnMode(perspective, activeGroups) {
  const mode = validPerspective(perspective, activeGroups);
  if (mode !== "auto") return mode;
  return activeGroups.size === 1 ? activeGroups.values().next().value : "continents";
}

const categoryId = (group) => "category-" + group;
const regionId = (region) => "region-" + region.toLowerCase().replaceAll(" ", "-");
const topicId = (group, topic) => "topic-" + group + "-" + topic;

export function columnId(entry, mode) {
  if (mode === "continents") return continentFor(entry);
  if (mode === "regions") return regionId(entry.region);
  if (mode === "topics" || mode === entry.group) {
    const topic = topicFor(entry);
    if (topic) return topicId(entry.group, topic);
  }
  return categoryId(entry.group);
}

function categoryColumn(group) {
  return { id: categoryId(group), name: groups[group].label, glyph: groups[group].icon };
}

function topicColumns(group) {
  return Object.entries(topics[group]).map(([topic, labels]) => ({
    id: topicId(group, topic), labels, glyph: groups[group].icon, banner: topicBanners[topic],
    ...(group === "religions" ? religionStyles[topic] : {}),
  }));
}

export function columnDefinitions(mode, regions) {
  if (mode === "continents") return Object.entries(continents).map(([id, { name, color: theme, image: banner }]) =>
    ({ id, name, theme, banner, glyph: "globe" }));
  if (mode === "regions") return regions.map((name) => ({ id: regionId(name), name, glyph: "pin" }));
  const groupIds = Object.keys(groups);
  if (mode === "topics") return groupIds.flatMap((group) => [...topicColumns(group), categoryColumn(group)]);
  return [...(Object.hasOwn(groups, mode) ? topicColumns(mode) : []), ...groupIds.map(categoryColumn)];
}
