# World History Timeline (เส้นเวลาประวัติศาสตร์โลก)

An interactive bilingual (**Thai / English**) world history timeline for exploring and comparing civilizations, empires, religions, philosophies, science, technology, and space exploration from the ancient world to the present.

**Live site:** https://aorjoa.github.io/world-history-timeline/

![World History Timeline Preview](./docs/preview.png)

On phones, the [timeline](./docs/mobile-timeline.png) opens as a single chronological list. Tap an entry to [read it full screen](./docs/mobile-article.png). Use [Filters](./docs/mobile-filters.png) to choose regions, topics, or a side-by-side comparison.

## Highlights

- **1,193 illustrated milestones** spanning approximately 3.48 billion years, from early microbial traces to the present across 7 categories: Empires, Religions, Philosophy, Civilizations, Science, Technology, and Space Exploration.
- **Complete bilingual deep-dive reading**: Every milestone includes an expanded article in both English and Thai (500+ words per language) with curated HTTPS references.
- **Multi-column comparative layout**: Group columns automatically or switch perspectives by region, category, or topic, with synchronized chronological scaling and optional space optimization.
- **Search, filtering & sharing**: Instant bilingual search across titles, people, places, and dates; regional/time-range filters; adjustable font sizing; and shareable view links.
- **Interactive maps & routes**: Built-in historical journey maps and zoomable regional views for key milestones.

## Humanity Timeline

Select **Civilizations → Humanity Timeline** (อารยธรรม → เส้นเวลามนุษยชาติ) to explore 185 events in twelve periods. [Open the first milestone locally](http://127.0.0.1:8736/?lang=th&groups=civilizations&topics=civilizations%3Ahumanity&from=-3500000000&to=-40000000&event=humanity-earliest-known-life-forms). [Explore 61 dinosaur milestones](http://127.0.0.1:8736/?lang=th&groups=civilizations&topics=civilizations%3Ahumanity&from=-232000000&to=-66000000&event=humanity-eoraptor) from the Triassic, Jurassic and Cretaceous. Dinosaur articles use attributed Wikipedia excerpts with machine-assisted Thai translations. The default compact view skips large empty intervals. Range inputs accept ages up to 3.5 billion years (e.g. `3.48 พันล้านปีก่อน`, `66 Ma`, `5 หมื่นปีก่อน`) as well as calendar years. Prehistoric ages are approximate, and uncertain or geographically dispersed events use representative map pins.

The readings in `dist/content-long/humanity-*.json` include excerpts adapted from English and Thai Wikipedia under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), including the [November 2023 Thai snapshot](https://huggingface.co/datasets/wikimedia/wikipedia). The two languages cover the same milestone and may draw on different background material. Each article links to its sources for author histories. The 185 timeline illustrations and 102 biographical portraits were created with OpenAI ImageGen. The [dinosaur-era prompts](docs/dinosaur-image-prompts.json) and [remaining illustration and portrait prompts](docs/timeline-image-prompts.json) are keyed by milestone ID. These are interpretive illustrations. Colours, anatomy, clothing, settings and historical likenesses may differ from the evidence. WebP variants in `dist/assets/milestones/` include an 80 px thumbnail and 480, 768 and 1200 px landscape images. The Oceania relief map uses [Natural Earth I](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-1/).

## People who shaped history

The **Civilizations** filter includes 102 milestones under **People who shaped history** (บุคคลสำคัญในประวัติศาสตร์). Each date marks an event in a person's life. Map pins show representative locations. Each portrait is labelled as an AI illustration in both languages.

The bilingual biographical readings in `dist/content-long/life-*.json` contain selected and adapted excerpts from [English Wikipedia](https://en.wikipedia.org/) and [Thai Wikipedia](https://th.wikipedia.org/) (Thai snapshot from the [November 2023 Wikimedia dataset](https://huggingface.co/datasets/wikimedia/wikipedia)). The readings are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Each reading links to both source articles for contributor histories.

## Local Development

Serve the static `dist/` directory with any local HTTP server:

```bash
python3 -m http.server 8000 --directory dist
```

Then open http://localhost:8000 in your browser.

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

See [the memory regression test](./scripts/README.md#browser-memory) for optional desktop and mobile checks in Chrome.

## Deployment

Pushing to `main` triggers [`.github/workflows/pages.yml`](./.github/workflows/pages.yml), which validates timeline alignment, expanded reading behavior, and complete bilingual article coverage before deploying `dist/` to GitHub Pages.
