const escape = (text) => String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function articleWordCount(article, language) {
  const text = article.sections.flatMap((section) => section.paragraphs).join(" ");
  let count = 0;
  for (const word of new Intl.Segmenter(language, { granularity: "word" }).segment(text)) {
    if (word.isWordLike) count++;
  }
  return count;
}

export function validateArticle(article, language) {
  if (!article || !Array.isArray(article.sections) || article.sections.length < 3) throw new Error("Missing article sections");
  for (const section of article.sections) {
    if (typeof section.heading !== "string" || !section.heading.trim() || !Array.isArray(section.paragraphs) || !section.paragraphs.length || section.paragraphs.some((text) => typeof text !== "string" || !text.trim())) throw new Error("Invalid section");
  }
  if (articleWordCount(article, language) < 500) throw new Error("Article below 500 words");
  if (!Array.isArray(article.sources) || article.sources.length < 2) throw new Error("Missing article references");
  const references = new Set();
  for (const source of article.sources) {
    if (typeof source.label !== "string" || !source.label.trim() || new URL(source.url).protocol !== "https:") throw new Error("Invalid article reference");
    references.add(source.url);
  }
  if (references.size < 2) throw new Error("Missing distinct article references");
}

export function renderArticle(article, labels) {
  return '<h3 class="expanded-reading-title">' + escape(labels.heading) + '</h3>' +
    article.sections.map((section) => '<section class="reading-section"><h4>' + escape(section.heading) + '</h4>' +
      section.paragraphs.map((text) => '<p>' + escape(text) + '</p>').join("") + '</section>').join("") +
    '<section class="reading-references"><h4>' + escape(labels.references) + '</h4><ul>' +
    article.sources.map((source) => '<li><a href="' + escape(source.url) + '" target="_blank" rel="noopener noreferrer">' + escape(source.label) + '</a></li>').join("") + '</ul></section>';
}

// Only fetch the selected article when its panel is expanded; cancel stale selections.
export function createExpandedReading({ container, selection, language, expanded, labels }) {
  const MAX_CACHE = 3;
  const cache = new Map();
  let controller;
  let revision = 0;
  function cancel() { revision++; controller?.abort(); controller = undefined; }
  function cacheGet(id) {
    if (!cache.has(id)) return undefined;
    const value = cache.get(id);
    cache.delete(id);
    cache.set(id, value);
    return value;
  }
  function cacheSet(id, value) {
    if (cache.has(id)) cache.delete(id);
    else if (cache.size >= MAX_CACHE) cache.delete(cache.keys().next().value);
    cache.set(id, value);
  }
  async function update() {
    cancel();
    const target = container.querySelector(".expanded-reading");
    const chosen = selection();
    if (!target || !chosen || chosen.kind === "era") return;
    target.hidden = !expanded();
    if (target.hidden) { target.innerHTML = ""; target.removeAttribute("aria-busy"); return; }
    const currentRevision = revision;
    const lang = language();
    const text = labels();
    target.setAttribute("lang", lang);
    const cached = cacheGet(chosen.id);
    if (cached) {
      target.removeAttribute("aria-busy");
      target.innerHTML = renderArticle(cached[lang], text);
      return;
    }
    target.setAttribute("aria-busy", "true");
    target.innerHTML = '<p class="reading-status" role="status">' + escape(text.loading) + '</p>';
    controller = new AbortController();
    try {
      const url = new URL('./content-long/' + encodeURIComponent(chosen.id) + '.json', import.meta.url);
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error("Article unavailable");
      const entry = await response.json();
      if (currentRevision !== revision) return;
      validateArticle(entry.en, "en");
      validateArticle(entry.th, "th");
      cacheSet(chosen.id, entry);
      target.innerHTML = renderArticle(entry[lang], text);
    } catch (error) {
      if (error.name === "AbortError" || currentRevision !== revision) return;
      target.innerHTML = '<p class="reading-status" role="status">' + escape(text.unavailable) + '</p><button type="button" class="pill reading-retry">' + escape(text.retry) + '</button>';
    } finally {
      if (currentRevision === revision) target.removeAttribute("aria-busy");
    }
  }
  container.addEventListener("click", (event) => { if (event.target.closest(".reading-retry")) update(); });
  return { update, cancel };
}
