# World History Timeline (เส้นเวลาประวัติศาสตร์โลก)

An interactive bilingual (**Thai / English**) world history timeline for exploring and comparing civilizations, empires, religions, philosophies, science, technology, and space exploration from the ancient world to the present.

**Live site:** https://aorjoa.github.io/world-history-timeline/

Browse the [English articles](https://aorjoa.github.io/world-history-timeline/en/milestones/) or [บทความภาษาไทย](https://aorjoa.github.io/world-history-timeline/th/milestones/). Each article includes an illustration, historical context, sources, and an **Open in timeline** link. The articles work without JavaScript.

![World History Timeline Preview](./docs/preview.png)

On phones, the [timeline](./docs/mobile-timeline.png) opens as a single chronological list. Tap an entry to [read it full screen](./docs/mobile-article.png). Use [Filters](./docs/mobile-filters.png) to choose regions, topics, or a side-by-side comparison.

## Highlights

- **1,441 illustrated milestones** spanning approximately 3.48 billion years, from early microbial traces to the present across 7 categories: Empires, Religions, Philosophy, Civilizations, Science, Technology, and Space Exploration.
- **Complete bilingual deep-dive reading**: Every milestone includes an expanded article in both English and Thai (500+ words per language) with curated HTTPS references.
- **Multi-column comparative layout**: Group columns automatically or switch perspectives by region, category, or topic, with synchronized chronological scaling and optional space optimization.
- **Search, filtering & sharing**: Instant bilingual search across titles, people, places, and dates; regional/time-range filters; adjustable font sizing; and shareable view links.
- **Interactive maps & routes**: Built-in historical journey maps and zoomable regional views for key milestones.

## Paths to independence

Select **Civilizations → Paths to independence** (อารยธรรม → เส้นทางสู่เอกราช) to explore [54 transitions across five continents](docs/independence.md) from 1945 to 2011. The articles distinguish declarations, transfers of sovereignty and United Nations admission. Each reading links to three cases for comparison. The locator maps use present-day [Natural Earth boundaries](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/). English historical passages include edited Wikipedia excerpts under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) with article-specific attribution.

## Humanity Timeline

Select **Civilizations → Humanity Timeline** (อารยธรรม → เส้นเวลามนุษยชาติ) to explore 379 events in twelve periods. [Open the first milestone locally](http://127.0.0.1:8736/?lang=th&groups=civilizations&topics=civilizations%3Ahumanity&from=-3500000000&to=-40000000&event=humanity-earliest-known-life-forms). [Explore 61 dinosaur milestones](http://127.0.0.1:8736/?lang=th&groups=civilizations&topics=civilizations%3Ahumanity&from=-232000000&to=-66000000&event=humanity-eoraptor) from the Triassic, Jurassic and Cretaceous. Dinosaur articles use attributed Wikipedia excerpts with machine-assisted Thai translations. The default compact view skips large empty intervals. Range inputs accept ages up to 3.5 billion years (e.g. `3.48 พันล้านปีก่อน`, `66 Ma`, `5 หมื่นปีก่อน`) as well as calendar years. Prehistoric ages are approximate, and uncertain or geographically dispersed events use representative map pins.

The readings in `dist/content-long/humanity-*.json` include excerpts adapted from English and Thai Wikipedia under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), including the [November 2023 Thai snapshot](https://huggingface.co/datasets/wikimedia/wikipedia). The two languages cover the same milestone and may draw on different background material. Each article links to its sources for author histories. The 379 timeline illustrations and 102 biographical portraits were created with OpenAI ImageGen. The [dinosaur-era prompts](docs/dinosaur-image-prompts.json), [original illustration and portrait prompts](docs/timeline-image-prompts.json) and [additional timeline prompts](docs/humanity-image-prompts.json) are keyed by milestone ID. These are interpretive illustrations. Colours, anatomy, clothing, settings and historical likenesses may differ from the evidence. WebP variants in `dist/assets/milestones/` include an 80 px thumbnail and 480, 768 and 1200 px landscape images. The Oceania relief map uses [Natural Earth I](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-1/).

The [Humanity coverage review](docs/humanity-coverage.md) maps 288 historical entries to 94 existing matches across the catalog and 194 new milestones under Humanity Timeline. It excludes the four forecasts. Where the evidence is uncertain, dates are approximate and the summaries distinguish traditional accounts, estimates and dated finds. The additional readings use attributed Wikipedia excerpts, including Thai material from the November 2023 snapshot and machine-assisted translations from English. The source lists identify the material used for each reading.

## People who shaped history

The **Civilizations** filter includes 102 milestones under **People who shaped history** (บุคคลสำคัญในประวัติศาสตร์). Each date marks an event in a person's life. Map pins show representative locations. Each portrait is labelled as an AI illustration in both languages.

The bilingual biographical readings in `dist/content-long/life-*.json` contain selected and adapted excerpts from [English Wikipedia](https://en.wikipedia.org/) and [Thai Wikipedia](https://th.wikipedia.org/) (Thai snapshot from the [November 2023 Wikimedia dataset](https://huggingface.co/datasets/wikimedia/wikipedia)). The readings are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Each reading links to both source articles for contributor histories.

## Local Development

Serve the static `dist/` directory with any local HTTP server:

```bash
python3 -m http.server 8000 --directory dist
```

Then open http://localhost:8000 in your browser.

### Preview the complete site

Serving `dist/` alone runs the interactive timeline with its original query links. To include the article directories, localized homepages, sitemap, and milestone previews, use Node.js 24 and Python 3.10 or newer from the repository root.

```bash
node scripts/build-site.mjs
python3 scripts/test-site.py
python3 -m http.server 8000 --directory _site
```

Open [the English homepage](http://localhost:8000/world-history-timeline/), [the Thai homepage](http://localhost:8000/world-history-timeline/th/), or [Galileo’s article](http://localhost:8000/world-history-timeline/en/milestones/galileo-jupiter-moons/). The generator replaces `_site/world-history-timeline/` on each run. Edit the source files and rebuild to see changes.

Direct article links open the reading. **Share** on a selected milestone adds a `#timeline?` fragment with the view settings. Readers with JavaScript enabled return to that interactive view. Preview crawlers and readers without JavaScript receive the localized article. Eras and views without a selected milestone use the homepage preview. Older query links still work.

## Building & Validation

The production page loads `dist/timeline.bundle.js` and `dist/timeline.min.css`. The build also generates `dist/content-details/*.json` for on-demand summaries and maps. Keep these files together when deploying. After editing `dist/timeline.js`, `dist/timeline.css`, or any data modules, rebuild and run the validation suite:

```bash
# Rebuild minified JS bundle and CSS
bun scripts/build-assets.mjs

# Run timeline scale, expanded reading, and bilingual content checks
bun scripts/test-timeline-scale.mjs
bun scripts/test-expanded-reading.mjs
bun scripts/test-milestone-catalog.mjs
bun scripts/test-antiquity.mjs
bun scripts/validate-long-content.mjs
```

See [the browser tests](./scripts/README.md#browser-memory) for optional desktop and mobile checks in Chrome.

## Deployment

Pushing to `main` triggers [the Pages workflow](./.github/workflows/pages.yml). It validates the timeline and bilingual readings, generates the complete site, and checks static HTML, links, metadata, sitemap coverage, and artifact size before publishing. Generated articles stay out of Git.

After deployment, open [Google Search Console](https://search.google.com/search-console/), select or verify the URL-prefix property `https://aorjoa.github.io/world-history-timeline/`, and submit `sitemap.xml` under **Sitemaps**. The [published sitemap](https://aorjoa.github.io/world-history-timeline/sitemap.xml) lists canonical pages in both languages. Use URL Inspection to check sample English and Thai articles.
