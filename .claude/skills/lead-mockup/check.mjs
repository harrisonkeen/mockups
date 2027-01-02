// Check for a lead mockup. Usage: node check.mjs <url> <output folder>
// Exit 1 = at least one ERROR. Passing is not "done": open every screenshot it saves.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [url, out = '/tmp/mockup-check'] = process.argv.slice(2);
if (!url) { console.error('usage: check.mjs <url> <output folder>'); process.exit(2); }
mkdirSync(out, { recursive: true });
const SIZES = [[320, 568], [360, 740], [390, 844], [430, 932], [768, 1024], [1440, 900]];
const errors = new Set();
const browser = await chromium.launch();

await Promise.all(SIZES.map(async ([w, h]) => {
  const phone = w < 700, at = (m) => errors.add(`[${w}px] ${m}`);
  const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1 });
  page.on('pageerror', (e) => at(`script error: ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) at(`${r.status()} ${r.url()}`); });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(2500); // hero load animation
  await page.screenshot({ path: `${out}/${w}-first-screen.png` });

  // Scroll the whole page so lazy images load and scroll reveals run, like a visitor.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += h * 0.6) {
    await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(1100);

  const found = await page.evaluate(({ w, h, phone }) => {
    const bad = [], root = document.documentElement;
    const shown = (e) => e.checkVisibility({ visibilityProperty: true }) && e.getBoundingClientRect().width > 0;
    const name = (e) => `"${(e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
    scrollTo({ top: 0, behavior: 'instant' });
    if (root.scrollWidth > w) bad.push(`page scrolls sideways (${root.scrollWidth}px wide)`);
    const nav = document.querySelector('nav');
    if (!nav) bad.push('no <nav>');
    else {
      for (const e of nav.querySelectorAll('a,button')) {
        if (!shown(e)) continue;
        const r = e.getBoundingClientRect();
        if (r.left < -1 || r.right > w + 1) bad.push(`menu item ${name(e)} runs off the screen`);
        if (phone && (r.height < 43.5 || r.width < 43.5)) bad.push(`menu item ${name(e)} is ${Math.round(r.width)}x${Math.round(r.height)}, needs 44x44`);
      }
      for (const e of [nav, ...nav.querySelectorAll('*')])
        if (/auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 1) bad.push('menu is a sideways-scrolling row');
    }
    const hero = document.querySelector('.hero');
    if (!hero) bad.push('no .hero');
    else {
      const b = Math.round(hero.getBoundingClientRect().bottom);
      if (b > h + 4 && (h >= 740)) bad.push(`hero ends at ${b}px, screen is ${h}px`);
      const cta = hero.querySelector('a');
      if (cta && cta.getBoundingClientRect().bottom > h) bad.push('main button is below the first screen');
    }
    // Text: too small, invisible, or covered by something else.
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      const e = n.parentElement;
      if (!n.textContent.trim() || e.closest('script,style,[aria-hidden="true"]') || !shown(e)) continue;
      const px = parseFloat(getComputedStyle(e).fontSize);
      if (px < 14) bad.push(`${name(e)} is ${px}px, minimum is 14px`);
      let o = 1; for (let p = e; p; p = p.parentElement) o *= +getComputedStyle(p).opacity;
      if (o < 0.1) { bad.push(`${name(e)} never became visible`); continue; }
      if (e.closest('nav')) continue;
      const range = document.createRange(); range.selectNodeContents(n);
      const r0 = range.getBoundingClientRect();
      scrollTo({ top: scrollY + r0.top - h / 2, behavior: 'instant' });
      const r = range.getBoundingClientRect();
      const hit = document.elementFromPoint(Math.min(w - 2, r.left + Math.min(r.width / 2, 40)), r.top + Math.min(r.height, px * 1.4) / 2);
      if (hit && hit.tagName === 'IMG' && !e.contains(hit)) bad.push(`${name(e)} is covered by ${hit.src.split('/').pop()}`);
    }
    for (const i of document.images) if (shown(i) && !i.naturalWidth) bad.push(`image did not load: ${i.src}`);
    scrollTo({ top: 0, behavior: 'instant' });
    return [...new Set(bad)];
  }, { w, h, phone });
  found.forEach(at);
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${out}/${w}-full.png`, fullPage: true });

  if (w === 390) { // open the phone menu and use it
    const btn = page.locator('nav button[aria-controls]').first();
    if (!(await btn.count()) || !(await btn.isVisible())) at('no Menu button');
    else {
      await btn.click(); await page.waitForTimeout(400);
      await page.screenshot({ path: `${out}/390-menu-open.png` });
      const panel = page.locator('#' + await btn.getAttribute('aria-controls'));
      await panel.locator('a[href^="#"]').nth(1).click(); await page.waitForTimeout(1200);
      if (await panel.isVisible()) at('menu stays open after a link is tapped');
    }
  }
  if (w === 1440) {
    const head = await page.evaluate(() => ({
      noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'),
      concept: document.body.innerText.includes('Concept mockup by HK websites'),
      og: ['og:title', 'og:description', 'og:image'].filter((p) => !document.querySelector(`meta[property="${p}"]`)?.content),
      icon: !!document.querySelector('link[rel~="icon"]'),
      repeats: [...document.images].map((i) => i.getAttribute('src')).filter((s, i, a) => a.indexOf(s) !== i),
    }));
    if (!head.noindex) at('noindex missing');
    if (!head.concept) at('concept footer line missing');
    if (head.og.length) at(`link preview tags missing: ${head.og.join(', ')}`);
    if (!head.icon) at('no favicon');
    if (head.repeats.length) at(`image used twice: ${head.repeats.join(', ')}`);
  }
  await page.close();
}));
await browser.close();
// One line per problem, with every width it happens at.
const list = new Map();
for (const e of errors) { const [, w, m] = e.match(/^\[(\d+)px\] (.*)$/s); list.set(m, [...(list.get(m) ?? []), +w]); }
console.log(list.size ? [...list].map(([m, ws]) => `ERROR ${m} [at ${ws.sort((x, y) => x - y).join(', ')}px]`).join('\n') : 'No errors found.');
console.log(`\nNow open every screenshot in ${out}. The script cannot judge design or fake-looking images.`);
process.exit(list.size ? 1 : 0);
