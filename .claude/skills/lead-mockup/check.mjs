// Phone-width check for a lead mockup.
// Usage: node .claude/skills/lead-mockup/check.mjs <url> <screenshot.png>
// Prints JSON: viewport width vs page scrollWidth (sideways overflow), noindex present,
// concept footer present, console/page errors. Saves a full-page screenshot to look at.
import { chromium } from 'playwright';

const [url, out = '/tmp/mockup-390.png'] = process.argv.slice(2);
if (!url) { console.error('usage: check.mjs <url> <screenshot.png>'); process.exit(2); }

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
});
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500); // let the hero's load animation finish
const r = await page.evaluate(() => ({
  innerWidth, scrollWidth: document.documentElement.scrollWidth,
  heroHeight: document.querySelector('header, section')?.getBoundingClientRect().height ?? null,
  noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'),
  concept: document.body.innerText.includes('Concept mockup by HK websites'),
  build: document.querySelector('meta[name="mockup-build"]')?.content ?? null,
}));
await page.screenshot({ path: out, fullPage: true });
await browser.close();

const ok = r.scrollWidth <= r.innerWidth && r.noindex && r.concept && errors.length === 0;
console.log(JSON.stringify({ ok, ...r, errors, screenshot: out }, null, 2));
process.exit(ok ? 0 : 1);
