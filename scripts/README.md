# Image delivery

After adding or replacing milestone JPEGs, run `python3 scripts/optimize-images.py` with Pillow, fonttools and brotli installed. Originals remain intact. The script creates 80px thumbnails, 480px and 768px detail images, and up-to-1200px WebP images for high-density displays; unchanged milestone images are skipped. It also exports WOFF2 font files from the original TTFs.

The timeline uses thumbnails for event cards and responsive images for the details panel. Keep the `srcset` widths in `dist/timeline.js` consistent with these variants.

Column banners use separate 640px exports under `dist/assets/banners/optimized/`. Original banners are preserved. Use `--force` when changing encoder settings.

# Expanded milestone reading

Each `dist/content-long/<milestone-id>.json` contains `en` and `th` articles. Each language has `sections` (a heading and a paragraph array) and `sources` (label and HTTPS URL). Write event-specific historical context, developments and consequences, with clear qualifications for uncertain dates or traditions.

Articles need at least 500 words per language, excluding headings and references. Counts use `Intl.Segmenter` with the appropriate language, including Thai word segmentation. Run `node scripts/validate-long-content.mjs` to require full milestone coverage, valid article structure, word counts and references, and reject repeated long paragraphs. During authoring, `--partial` reports missing articles without rejecting incompleteness. Never use that option as a publication check.

Run `node scripts/test-expanded-reading.mjs` to check article rendering, lazy loading, cancelled requests, language switching and retry behavior. The browser fetches only the selected milestone when its detail panel is expanded.

To keep writing context small, first run `node scripts/authoring-queue.mjs --limit 10` for a short list of unfinished IDs. Then run `node scripts/authoring-queue.mjs --id <milestone-id>` to see only that milestone's dates, existing summary, Thai title, original source and article word counts. For an assigned set, pass `--ids-file <one-id-per-line.txt>` and optional `--from` and `--to` indices. This reads the website's event data directly, so authoring notes do not duplicate all 608 full records.
