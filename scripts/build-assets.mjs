import path from "node:path";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { buildCatalog } from "./milestone-catalog.mjs";

const catalog = buildCatalog();
const timelinePlugin = {
  name: "timeline-catalog",
  setup(build) {
    build.onLoad({ filter: /[/\\]milestone-index\.js$/ }, () => ({
      contents: catalog.module, loader: "js",
    }));
    build.onResolve({ filter: /\?v=/ }, (args) => {
      const clean = args.path.replace(/\?.*$/, "");
      return { path: path.resolve(path.dirname(args.importer), clean) };
    });
  },
};

const jsResult = await Bun.build({
  entrypoints: ["./dist/timeline.js"],
  outdir: "./dist",
  naming: "timeline.bundle.js",
  target: "browser",
  format: "esm",
  minify: true,
  plugins: [timelinePlugin],
});

if (!jsResult.success) {
  console.error("JS bundle failed:", jsResult.logs);
  process.exit(1);
}

await mkdir("./dist/content-details", { recursive: true });
await Promise.all(catalog.files.map(({ name, contents }) =>
  writeFile("./dist/content-details/" + name, contents)));

// Minify CSS using Bun's built-in CSS bundler/minifier (keeping asset URLs external)
const cssResult = await Bun.build({
  entrypoints: ["./dist/timeline.css"],
  outdir: "./dist",
  naming: "timeline.min.css",
  target: "browser",
  minify: true,
  external: ["./assets/*"],
});

if (!cssResult.success) {
  // Fallback lightweight CSS minifier if Bun CSS bundler rejects any relative asset
  const rawCss = await readFile("./dist/timeline.css", "utf8");
  const minCss = rawCss
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>~])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
  await writeFile("./dist/timeline.min.css", minCss + "\n");
  console.log("CSS minified via fallback:", minCss.length, "bytes");
} else {
  console.log("CSS bundled & minified successfully.");
}

const jsSize = (await readFile("./dist/timeline.bundle.js")).length;
const cssSize = (await readFile("./dist/timeline.min.css")).length;
console.log(`Built dist/timeline.bundle.js (${(jsSize / 1024).toFixed(1)} KB) and dist/timeline.min.css (${(cssSize / 1024).toFixed(1)} KB)`);
