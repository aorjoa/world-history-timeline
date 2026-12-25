// Run against the generated site with the same Chrome setup as test-browser-memory.cjs.
const assert = require("node:assert/strict");
const puppeteer = require("puppeteer-core");
const root = process.argv[2] || "http://127.0.0.1:8000/world-history-timeline/";
const galileo = "galileo-jupiter-moons";
const dinosaur = "humanity-tyrannosaurus";

async function checkSharing(browser, mobile) {
  const page = await browser.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", res => { if (res.status() >= 400) errors.push(res.url()); });
  await page.setViewport({ width: mobile ? 390 : 1440, height: 900, isMobile: mobile, hasTouch: mobile });
  const lang = mobile ? "th" : "en";
  const home = root + (mobile ? "th/" : "");
  const id = mobile ? dinosaur : galileo;
  const prefix = root + lang + "/milestones/";
  const article = prefix + id + "/";
  const visit = async url => {
    await page.goto(url, { waitUntil: "domcontentloaded" }).catch(error => {
      if (!error.message.includes("ERR_ABORTED")) throw error;
    });
    await page.waitForFunction(expected => location.href.startsWith(expected) &&
      document.querySelector("#groups button"), {}, url === article || url.includes("#timeline?") ? home : root);
    assert.equal(await page.evaluate(() => document.documentElement.lang), lang);
    assert.equal(await page.$eval(".directory-link", a => a.href), prefix);
  };

  await page.setJavaScriptEnabled(false);
  await page.goto(article);
  assert((await page.$$eval(".prose section", nodes => nodes.length)) >= 5);
  assert.equal(await page.$eval(".switch", a => a.href), root + (mobile ? "en" : "th") + "/milestones/" + id + "/");
  const title = await page.$eval("h1", el => el.textContent);
  const timeline = await page.$eval(".open-timeline", a => a.href);
  await page.setJavaScriptEnabled(true);
  const selected = async () => {
    await page.waitForFunction(expected => document.querySelector("#event-title")?.textContent === expected, {}, title);
    if (mobile) await page.waitForSelector("#mobile-reader[open]");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  };
  await visit(timeline);
  await selected();
  if (!mobile) await page.waitForSelector('.has-selection [data-event="' + id + '"]');
  const filters = mobile ?
    { from: "-232000000", to: "-66000000", groups: "civilizations", topics: "civilizations:humanity", region: "all" } :
    { from: "1604", to: "1622", groups: "science,technology", topics: "science:astronomy", region: "Europe", perspective: "categories", optimize: "0" };
  const params = new URLSearchParams({ lang, event: id, ...filters });
  // Exercise old query-only links and the actual Share button.
  await visit(root + "?" + params);
  await selected();
  await page.click("#share");
  await page.waitForSelector("#share-dialog[open]");
  const shared = await page.$eval("#share-link", input => input.value);
  assert(shared.startsWith(article + "#timeline?"), shared);
  const saved = new URLSearchParams(new URL(shared).hash.slice("#timeline?".length));
  for (const [key, value] of params) {
    if (key !== "from" && key !== "to") assert.equal(saved.get(key), value, key);
  }
  await visit(shared);
  await selected();
  const restored = new URL(page.url());
  assert.equal(restored.origin + restored.pathname, home);
  assert.deepEqual(Object.fromEntries(restored.searchParams), Object.fromEntries(saved));
  assert.equal(await page.$eval("#optimize-space", el => el.getAttribute("aria-checked")), String(mobile));
  if (!mobile) {
    await visit(root + "?event=&lang=en");
    await page.click("#share");
    const generic = new URL(await page.$eval("#share-link", el => el.value));
    assert.equal(generic.origin + generic.pathname, root);
    assert.equal(generic.searchParams.get("event"), "");
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log(lang, "article, legacy link, timeline selection and shared filters passed.");
}

(async () => {
  const browser = await puppeteer.launch({ channel: "chrome", headless: true });
  try {
    await checkSharing(browser, false);
    await checkSharing(browser, true);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
