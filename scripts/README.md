# Image delivery

After adding or replacing milestone JPEGs, run `python3 scripts/optimize-images.py` with Pillow, fonttools and brotli installed. Originals remain intact. The script creates 80px thumbnails, 480px and 768px detail images, and up-to-1200px WebP images for high-density displays; unchanged milestone images are skipped. It also exports WOFF2 font files from the original TTFs.

The timeline uses thumbnails for event cards and responsive images for the details panel. Keep the `srcset` widths in `dist/timeline.js` consistent with these variants.

Column banners use separate 640px exports under `dist/assets/banners/optimized/`. Original banners are preserved. Use `--force` when changing encoder settings.
