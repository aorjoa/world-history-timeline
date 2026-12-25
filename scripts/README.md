# Image delivery

After adding or replacing milestone JPEGs, run `python3 scripts/optimize-images.py` with Pillow, fonttools and brotli installed. Originals remain intact. The script creates 80px thumbnails, 480px and 768px detail images, and up-to-1200px WebP images for high-density displays; unchanged milestone images are skipped. It also exports WOFF2 font files from the original TTFs.

The timeline uses thumbnails for event cards and responsive images for the details panel. Keep the `srcset` widths in `dist/timeline.js` consistent with these variants.

Column banners use separate 640px exports under `dist/assets/banners/optimized/`. Original banners are preserved. Use `--force` when changing encoder settings.

# Expanded milestone reading

Each `dist/content-long/<milestone-id>.json` contains `en` and `th` articles. Each language has `sections` (a heading and a paragraph array) and `sources` (label and HTTPS URL). Write event-specific historical context, developments and consequences, with clear qualifications for uncertain dates or traditions.

Articles need at least 500 words per language, excluding headings and references. Counts use `Intl.Segmenter` with the appropriate language, including Thai word segmentation. Run `node scripts/validate-long-content.mjs` to require full milestone coverage, valid article structure, word counts and references, and reject repeated long paragraphs. During authoring, `--partial` reports missing articles without rejecting incompleteness. Never use that option as a publication check.

Run `node scripts/test-expanded-reading.mjs` to check article rendering, lazy loading, cancelled requests, language switching and retry behavior. The browser fetches only the selected milestone when its detail panel is expanded.

To keep writing context small, first run `node scripts/authoring-queue.mjs --limit 10` for a short list of unfinished IDs. Then run `node scripts/authoring-queue.mjs --id <milestone-id>` to see only that milestone's dates, existing summary, Thai title, original source and article word counts. For an assigned set, pass `--ids-file <one-id-per-line.txt>` and optional `--from` and `--to` indices. This reads the website's event data directly, so authoring notes do not duplicate all 608 full records.

# Browser memory

The timeline measures wrapped titles in small batches without downloading images. It keeps coordinates for every matching milestone and mounts cards around the visible rows and columns. Selected and focused items can stay mounted outside that window. Column headers stay available for navigation and reordering.

Edit the original history, translation and map modules. Run `bun scripts/build-assets.mjs` to regenerate the compact bilingual catalog in the bundle and 64 versioned detail chunks under `dist/content-details/`. The browser retains the selected summary and up to three long articles. Run `node scripts/test-milestone-catalog.mjs` to compare the generated details with the source records.

For an optional browser check, serve `dist/` locally as described in the main README. With Google Chrome installed and `puppeteer-core` available to Node, run the following command from the repository root.

```sh
node scripts/test-browser-memory.cjs http://127.0.0.1:8000/
```

The check uses fresh desktop and mobile-sized pages, scrolls in both directions, checks wrapped card heights and group labels, and searches for a distant milestone. On phones it also checks reading width, filter access, article loading and return to the previous scroll position. It reports node counts, JavaScript heap use and Chrome's embedder heap use after garbage collection. These measurements exclude other browser memory such as GPU resources. Compare runs using the same browser version and viewport.

### Article and sharing checks

Build and [serve the complete site](../README.md#preview-the-complete-site). With the same Chrome setup, run the following checks.

```sh
node scripts/test-browser-site.cjs http://127.0.0.1:8000/world-history-timeline/
node scripts/test-browser-memory.cjs http://127.0.0.1:8000/world-history-timeline/
```

The sharing test checks readable articles without JavaScript, language links, milestone selection, legacy query links, and sharing from the desktop timeline and Thai mobile reader.
