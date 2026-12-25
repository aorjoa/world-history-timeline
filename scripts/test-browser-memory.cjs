// Optional local regression test. Serve dist/ and make puppeteer-core available.
const assert = require("node:assert/strict");
const puppeteer = require("puppeteer-core");
const url = process.argv[2] || "http://127.0.0.1:8000/";
const frame = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

async function testViewport(browser, width, height, mobile) {
  const page = await browser.newPage();
  const errors = [];
  const requests = [];
  page.on("pageerror", error => errors.push(error));
  page.on("request", request => {
    if (/content-(details|long)\//.test(request.url())) requests.push(request.url());
  });
  await page.setViewport({ width, height, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 3 : 1 });
  await page.goto(url, { waitUntil: "networkidle0" });
  assert.equal(await page.evaluate(() => document.documentElement.lang), "en");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(frame);
  const session = await page.createCDPSession();
  async function measure(stage) {
    await session.send("HeapProfiler.collectGarbage");
    const heap = await session.send("Runtime.getHeapUsage");
    const { nodes } = await session.send("Memory.getDOMCounters");
    const cards = await page.$$eval(".event-button", buttons => buttons.length);
    console.log({ width, stage, cards, nodes, jsBytes: heap.usedSize, embedderBytes: heap.embedderHeapUsedSize });
    assert(cards > 0 && cards < 100, "The compact view should keep a small window of cards");
    return nodes;
  }
  const initial = await measure("initial");
  if (mobile) {
    assert.equal(requests.length, 0, "Collapsed mobile detail fetched content");
    assert(await page.evaluate(() => {
      const scroller = document.querySelector("#timeline-scroll");
      return scroller.clientHeight > innerHeight * .8 && scroller.scrollWidth === scroller.clientWidth;
    }), "Default mobile timeline should be full width with compact navigation");
    await page.tap("#mobile-filters");
    await page.waitForSelector("#mobile-controls[open]");
    await page.tap(".show-timeline");
    await page.tap(".reading-lane [data-event]");
    await page.waitForSelector("#mobile-reader[open]");
  }
  await page.waitForSelector(".reading-section");
  assert.equal(requests.length, 2, "Expected one detail chunk and one long article");
  if (mobile) {
    await page.tap("#back-timeline");
    await page.waitForFunction(() => !document.querySelector(".detail-body img"));
  }

  const seen = new Set();
  for (const y of [0, .25, .5, .75, 1, 0]) {
    for (const x of [0, .5, 1, 0]) {
      await page.evaluate((x, y) => {
        const scroll = document.querySelector("#timeline-scroll");
        scroll.scrollTo((scroll.scrollWidth - scroll.clientWidth) * x, (scroll.scrollHeight - scroll.clientHeight) * y);
      }, x, y);
      await page.evaluate(frame);
      const keys = await page.evaluate(() => Array.from(document.querySelectorAll(".event-point"), point => {
        const button = point.firstElementChild;
        const label = button.getAttribute("aria-describedby");
        if (label && !document.getElementById(label)) throw new Error("Missing panel for " + point.dataset.key);
        const size = key => parseFloat(point.style.getPropertyValue(key));
        const height = 2 * (size("--card-center") - size("--card-top"));
        if (Math.abs(height - button.offsetHeight) > .01) throw new Error("Incorrect height for " + point.dataset.key);
        return point.dataset.key;
      }));
      assert(keys.length < 100);
      keys.forEach(key => seen.add(key));
    }
  }
  assert(seen.size > 40, "Scrolling did not mount new milestones");
  const after = await measure("after scrolling");
  assert(after < initial + 500, "Detached or offscreen nodes accumulated");

  if (mobile) await page.tap("#mobile-search");
  await page.type("#event-search", "Apollo 11");
  await page.waitForSelector(".search-option");
  await page.keyboard.press("Enter");
  await page.waitForSelector('.has-selection [data-event="apollo-11-moon-landing"]');
  await page.waitForFunction(() => document.querySelector("#event-title")?.textContent.includes("Apollo 11"));
  await page.evaluate(frame);
  assert(await page.evaluate(() => {
    const box = document.querySelector("#timeline-scroll").getBoundingClientRect();
    const card = document.querySelector(".has-selection .event-button").getBoundingClientRect();
    return card.bottom > box.top && card.top < box.bottom && card.right > box.left && card.left < box.right;
  }), "Search should reveal a distant milestone");
  if (mobile) {
    const position = await page.$eval("#timeline-scroll", element => element.scrollTop);
    await page.tap("#back-timeline");
    await page.evaluate(frame);
    assert.equal(await page.$eval("#timeline-scroll", element => element.scrollTop), position);
  }
  assert.deepEqual(errors, []);
  await page.close();
}

(async () => {
  const browser = await puppeteer.launch({ channel: "chrome", headless: true });
  try {
    await testViewport(browser, 1440, 900, false);
    await testViewport(browser, 390, 844, true);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
