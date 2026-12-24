# World History Timeline (เส้นเวลาประวัติศาสตร์โลก)

An interactive bilingual (**Thai / English**) world history timeline for exploring and comparing civilizations, empires, religions, philosophies, science, technology, and space exploration from the ancient world to the present.

**Live site:** https://aorjoa.github.io/world-history-timeline/

![World History Timeline Preview](./docs/preview.png)

On phones, the [timeline](./docs/mobile-timeline.png) opens as a single chronological list. Tap an entry to [read it full screen](./docs/mobile-article.png). Use [Filters](./docs/mobile-filters.png) to choose regions, topics, or a side-by-side comparison.

## Highlights

- **906 illustrated milestones** spanning 4000 BCE to the present across 7 categories: Empires, Religions, Philosophy, Civilizations, Science, Technology, and Space Exploration.
- **Complete bilingual deep-dive reading**: Every milestone includes an expanded article in both English and Thai (500+ words per language) with curated HTTPS references.
- **Multi-column comparative layout**: Group columns automatically or switch perspectives by region, category, or topic, with synchronized chronological scaling and optional space optimization.
- **Search, filtering & sharing**: Instant bilingual search across titles, people, places, and dates; regional/time-range filters; adjustable font sizing; and shareable view links.
- **Interactive maps & routes**: Built-in historical journey maps and zoomable regional views for key milestones.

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
