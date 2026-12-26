// Build the complete Pages artifact from the standalone timeline and its source data.
import { cpSync, copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { events } from "../dist/milestone-index.js";
import { groups } from "../dist/timeline-metadata.js";
import { topicFor } from "../dist/topics.js";
import { icon } from "../dist/icons.js";
import { localizeEvent, localizeDate, phrase, translate } from "../dist/i18n.js";
import { ageLabel, eventDate } from "../dist/dates.js";
import { article, category, directory, homepage } from "../dist/site-paths.js";

const base = "https://aorjoa.github.io/world-history-timeline/";
const output = "_site/world-history-timeline/";
const template = readFileSync("dist/index.html", "utf8");
const sitemap = new Set();
const escape = text => String(text).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[c]);
const jsonLd = data => '<script type="application/ld+json">' +
  JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c") + "</script>";
const imagePath = event => "assets/milestones/" + (event.image ?? event.id);
const rootFor = path => "../".repeat(path.split("/").length - 1) || "./";
const alternate = lang => lang === "en" ? "th" : "en";
const label = (group, lang) => phrase(groups[group].label, lang);
const date = (event, lang) => lang === "th" && event.year <= -13000 && event.year > -1000000
  ? "ราว " + ageLabel(event.year, lang) : localizeDate(eventDate(event), lang);
const covers = {
  empires: "taj-mahal-construction", religions: "mansa-musa-pilgrimage",
  philosophies: "birth-of-confucius", civilizations: "egypt-unification-narmer",
  science: "galileo-jupiter-moons", technology: "gutenberg-bible-printed", space: "apollo-11-moon-landing",
};
const strings = {
  en: {
    browse: "Browse historical milestones", open: "Open in timeline", related: "Related milestones",
    contents: "In this article", categories: "Browse by category", breadcrumb: "Breadcrumb",
    timeline: "Interactive timeline", other: "ไทย", articles: "articles",
    preview: "World History Timeline showing Galileo’s observations of Jupiter’s moons",
    license: "Adapted from the Wikipedia sources listed above. Text shared under",
    intro: "Explore illustrated articles in English and Thai, arranged by date within each category.",
    description: name => "Explore " + name + " through illustrated historical milestones in chronological order. Read the stories, their significance and sources.",
  },
  th: {
    browse: "สำรวจเหตุการณ์สำคัญในประวัติศาสตร์", open: "เปิดในเส้นเวลา", related: "เหตุการณ์ที่เกี่ยวข้อง",
    contents: "สารบัญ", categories: "เลือกตามหมวด", breadcrumb: "เส้นทางนำทาง",
    timeline: "เส้นเวลาประวัติศาสตร์", other: "English", articles: "บทความ",
    preview: "เส้นเวลาประวัติศาสตร์โลกแสดงการสังเกตดวงจันทร์ของดาวพฤหัสบดีโดยกาลิเลโอ",
    license: "ดัดแปลงจากบทความวิกิพีเดียที่อ้างอิงข้างต้น เผยแพร่เนื้อหาภายใต้สัญญาอนุญาต",
    intro: "อ่านบทความประวัติศาสตร์พร้อมภาพประกอบทั้งภาษาไทยและภาษาอังกฤษ เรียงตามเวลาในแต่ละหมวด",
    description: name => "สำรวจเหตุการณ์สำคัญทางประวัติศาสตร์ในหมวด" + name + "ตามลำดับเวลา พร้อมภาพประกอบ ความสำคัญ และแหล่งอ้างอิง",
  },
};

function writePage(path, html) {
  if (sitemap.has(path) || !/^(?:[a-z0-9-]+\/)*$/.test(path)) throw Error("Invalid or duplicate path " + path);
  sitemap.add(path);
  mkdirSync(output + path, { recursive: true });
  writeFileSync(output + path + "index.html", html);
}

function metadata(lang, route, title, description, event) {
  const url = base + route(lang);
  const image = base + (event ? imagePath(event) + ".webp" : "assets/preview.png");
  const alt = event ? event.title : strings[lang].preview;
  const site = translate("appTitle", lang);
  const tags = {
    "og:type": event ? "article" : "website", "og:site_name": site, "og:url": url,
    "og:title": title, "og:description": description, "og:locale": lang === "en" ? "en_US" : "th_TH",
    "og:locale:alternate": lang === "en" ? "th_TH" : "en_US",
    "og:image": image, "og:image:alt": alt, "og:image:type": event ? "image/webp" : "image/png",
    "twitter:card": "summary_large_image", "twitter:title": title, "twitter:description": description,
    "twitter:image": image, "twitter:image:alt": alt,
  };
  return [
    `<title>${escape(title)}</title>`, `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${url}">`,
    ...["en", "th", "x-default"].map(code =>
      `<link rel="alternate" hreflang="${code}" href="${base + route(code === "th" ? "th" : "en")}">`),
    ...Object.entries(tags).map(([key, value]) =>
      `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escape(value)}">`),
    jsonLd({
      "@type": event ? "Article" : route === homepage ? "WebSite" : "CollectionPage",
      name: route === homepage ? site : title, description, image, url, inLanguage: lang,
      ...(event && { headline: event.title, articleSection: label(event.group, lang), mainEntityOfPage: url }),
    }),
  ].join("\n  ");
}

function buildHome(lang) {
  const t = key => escape(translate(key, lang));
  let html = template.replace(/  <meta name="description".*\n  <title>.*<\/title>/,
    () => "  " + metadata(lang, homepage, translate("pageTitle", lang), translate("description", lang)))
    .replace('      <div class="top-actions">', `      <a class="directory-link" href="${directory(lang)}" data-i18n-title="directory" title="${t("directory")}">
        ${icon("book")}<span data-i18n="directory">${t("directory")}</span>
      </a>
      <div class="top-actions">`);
  if (lang === "th") {
    // Resolve all the app's existing relative assets from the project root.
    html = html.replace('<html lang="en">', '<html lang="th">')
      .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="../">')
      .replace('href="#history"', 'href="th/#history"')
      .replace(/(data-i18n="(\w+)">)[^<]*/g, (_, prefix, key) => prefix + t(key))
      .replace(/(aria-label|placeholder|title|alt)="[^"]*" data-i18n-\1="(\w+)"/g,
        (_, attr, key) => `${attr}="${t(key)}" data-i18n-${attr}="${key}"`)
      .replace(/(data-current-language="(en|th)" aria-hidden="true")( hidden)?>/g,
        (_, prefix, code) => prefix + (code === lang ? ">" : " hidden>"))
      .replace(/(data-language="(en|th)"[^>]+aria-checked=")\w+/g, (_, prefix, code) => prefix + (code === lang))
      .replace(/(<span class="group-caption-text">)([^<]+)/g, (_, prefix, name) => prefix + escape(phrase(name, lang)))
      .replace('id="perspective-value">Automatic', 'id="perspective-value">' + t("perspectiveAuto"))
      .replace('id="region-value">All Regions', 'id="region-value">' + t("allRegions"))
      .replace("800 BCE – 400 BCE", "800 – 400 ปีก่อน ค.ศ.");
  }
  writePage(homepage(lang), html);
}

function page(lang, route, title, description, crumbs, body, event) {
  const path = route(lang);
  const root = rootFor(path);
  const s = strings[lang];
  const other = alternate(lang);
  const site = translate("appTitle", lang);
  const trail = [[site, homepage(lang)], ...crumbs];
  const breadcrumb = jsonLd({
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, relative], index) =>
      ({ "@type": "ListItem", position: index + 1, name, item: base + relative })),
  });
  writePage(path, `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${metadata(lang, route, title + " | " + site, description, event)}
  ${breadcrumb}
  <link rel="icon" href="${root}assets/temple.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}articles.css">
  ${event ? `<script defer src="${root}article-link.js"></script>` : ""}
</head>
<body>
<header><div class="wrap">
  <a class="brand" href="${root + homepage(lang)}">${icon("temple")}${site}</a>
  <a class="switch" lang="${other}" hreflang="${other}" href="${root + route(other)}">${icon("globe")}${s.other}</a>
</div></header>
<main class="wrap">
  <nav class="trail" aria-label="${s.breadcrumb}">${trail.slice(0, -1).map(([name, href], i) =>
    `<a href="${root + href}">${i === 0 ? s.timeline : escape(name)}</a>`).join(icon("chevron-right"))}</nav>
  ${body}
</main>
</body>
</html>
`);
}

function list(lang, root, items) {
  return `<ol class="events">${items.map(event =>
    `<li><a href="${root + article(lang, event.id)}"><span class="when">${escape(date(event, lang))}</span>
      <img loading="lazy" src="${root + imagePath(event)}-thumb.webp" width="64" height="64" alt="">
      <span>${escape(event.title)}</span>${icon("chevron-right")}</a></li>`).join("\n")}</ol>`;
}

function buildDirectories(lang, byGroup) {
  const s = strings[lang];
  const root = rootFor(directory(lang));
  const categories = Object.keys(groups).map(group => {
    const items = byGroup[group];
    const cover = items.find(e => e.id === covers[group]) ?? items[0];
    const name = label(group, lang);
    const route = code => category(code, group);
    const here = rootFor(route(lang));
    page(lang, route, name, s.description(name), [[s.browse, directory(lang)], [name, route(lang)]],
      `<h1 class="category">${icon(groups[group].icon)}${name}</h1>
      <p class="count">${items.length} ${s.articles}</p>${list(lang, here, items)}`);
    return `<li><a href="${root + route(lang)}">
      <img src="${root + imagePath(cover)}-480.webp" alt="" width="240" height="120">
      <span class="subject" style="color:${groups[group].color}">${icon(groups[group].icon)}</span>
      <span>${name}<small>${items.length} ${s.articles}</small></span>${icon("chevron-right")}
    </a></li>`;
  });
  page(lang, directory, s.browse, s.intro, [[s.browse, directory(lang)]],
    `<h1>${s.browse}</h1><p class="intro">${s.intro}</p>
    <ul class="subjects" aria-label="${s.categories}">${categories.join("\n")}</ul>`);
}

function buildArticle(lang, event, reading, peers, repeated) {
  const s = strings[lang];
  const t = key => escape(translate(key, lang));
  const route = code => article(code, event.id);
  const root = rootFor(route(lang));
  const name = label(event.group, lang);
  const illustration = root + imagePath(event);
  const timeline = root + homepage(lang) + "?lang=" + lang + "&amp;event=" + event.id;
  const topic = topicFor(event);
  const comparisons = articles.get(event.id).related;
  const related = comparisons
    ? peers.filter(other => comparisons.includes(other.id))
    : peers.filter(other => other.id !== event.id)
      .sort((a, b) => Number(topicFor(b) === topic) - Number(topicFor(a) === topic) ||
        Math.abs(a.year - event.year) - Math.abs(b.year - event.year)).slice(0, 3).sort((a, b) => a.year - b.year);
  if (comparisons && related.length !== comparisons.length) throw new Error("Invalid related milestone for " + event.id);
  const sources = new Map([[event.source[1], event.source[0]]]);
  for (const source of reading.sources) sources.set(source.url, source.label);
  const attributed = /^(humanity|life)-/.test(event.id) || (topic === "independence" && lang === "en");
  const title = event.title + (repeated ? " · " + name : "");
  const crumbs = [[s.browse, directory(lang)], [name, category(lang, event.group)], [event.title, route(lang)]];
  page(lang, route, title, event.summary, crumbs, `<article>
    <div class="lead">
      <div>
        <div class="dateline"><strong>${escape(date(event, lang))}</strong><span>${icon("pin")}${escape(event.place)}</span></div>
        <h1>${escape(event.title)}</h1>
        <p class="summary">${escape(event.summary)}</p>
        <a class="open-timeline" href="${timeline}">${icon("calendar")}${s.open}</a>
      </div>
      <figure><img src="${illustration}.webp" srcset="${illustration}-480.webp 480w, ${illustration}-768.webp 768w, ${illustration}.webp 1200w" sizes="(max-width: 850px) 94vw, (max-width: 1240px) 49vw, 600px" fetchpriority="high" width="1200" height="800" alt="${escape(translate("illustration", lang, { title: event.title }))}">
        ${event.imageCaption ? `<figcaption>${escape(event.imageCaption)}</figcaption>` : ""}</figure>
    </div>
    <div class="reading">
      <nav aria-label="${s.contents}"><strong>${s.contents}</strong>
        <a href="#significance">${t("significance")}</a>
        ${reading.sections.map(({ heading }, i) => `<a href="#section-${i}">${escape(heading)}</a>`).join("\n")}
        <a href="#sources">${t("readingReferences")}</a>
      </nav>
      <div class="prose">
        <section id="significance"><h2>${t("significance")}</h2>
          <ul>${event.significance.map(text => `<li>${escape(text)}</li>`).join("")}</ul>
          ${event.note ? `<p class="note">${escape(event.note)}</p>` : ""}</section>
        ${reading.sections.map(({ heading, paragraphs }, i) => `<section id="section-${i}"><h2>${escape(heading)}</h2>
          ${paragraphs.map(text => `<p>${escape(text)}</p>`).join("\n")}</section>`).join("\n")}
        <section id="sources"><h2>${t("readingReferences")}</h2>
          <ul>${[...sources].map(([url, text]) => `<li><a href="${escape(url)}">${escape(text)}</a></li>`).join("\n")}</ul>
          ${attributed ? `<p>${s.license} <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>` : ""}
        </section>
      </div>
    </div>
  </article>
  <section class="related"><h2>${s.related}</h2>${list(lang, root, related)}</section>`, event);
}

rmSync(output, { force: true, recursive: true });
cpSync("dist", output, { recursive: true });
copyFileSync("docs/preview.png", output + "assets/preview.png");
const articles = new Map(events.map(e => [e.id, JSON.parse(readFileSync("dist/content-long/" + e.id + ".json", "utf8"))]));
for (const lang of ["en", "th"]) {
  const localized = events.map(event => localizeEvent(event, lang)).sort((a, b) => a.year - b.year);
  const byGroup = Object.groupBy(localized, event => event.group);
  const byTitle = Object.groupBy(localized, event => event.title);
  buildHome(lang);
  buildDirectories(lang, byGroup);
  for (const event of localized) {
    buildArticle(lang, event, articles.get(event.id)[lang], byGroup[event.group], byTitle[event.title].length > 1);
  }
}
writeFileSync(output + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...sitemap].map(path => `  <url><loc>${base + path}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`Built ${sitemap.size} pages in ${output}`);
