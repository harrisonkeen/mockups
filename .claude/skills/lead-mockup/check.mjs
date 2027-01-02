// Check for a lead mockup. Usage: node check.mjs <url> <output folder>
// Exit 1 = at least one ERROR. Passing is not "done": open every screenshot it saves.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [url, out = '/tmp/mockup-check'] = process.argv.slice(2);
if (!url) { console.error('usage: check.mjs <url> <output folder>'); process.exit(2); }
mkdirSync(out, { recursive: true });
const SIZES = [[320, 568], [360, 740], [390, 844], [430, 932], [768, 1024], [1366, 650], [1440, 900], [1920, 1080]];
const errors = new Set(), heroImages = {}, colour = {};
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
  // Wait for every shown image, so a slow download isn't reported as a broken one.
  await page.evaluate(() => Promise.race([new Promise((r) => setTimeout(r, 8000)),
    Promise.all([...document.images].filter((i) => i.checkVisibility()).map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }))]));
  heroImages[w] = await page.evaluate(() => [...document.querySelectorAll('.hero img')].filter((i) => i.checkVisibility()).map((i) => i.currentSrc.split('/').pop()));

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
    // Review layouts and labels Harrison has already rejected.
    for (const q of document.querySelectorAll('blockquote'))
      for (const e of [q, q.parentElement])
        if (parseFloat(getComputedStyle(e).borderLeftWidth) >= 3 && !parseFloat(getComputedStyle(e).borderRightWidth)) bad.push(`quote with a coloured left bar: ${name(q)}`);
    for (const t of document.querySelectorAll('h1,h2,h3')) {
      const e = t.previousElementSibling;
      if (!e || !shown(e) || e.matches('h1,h2,h3') || e.querySelector('img') || e.textContent.trim().length > 40) continue;
      const c = getComputedStyle(e);
      if (c.textTransform === 'uppercase' && parseFloat(c.letterSpacing) > 0) bad.push(`small label above a heading: ${name(e)}`);
    }
    // Calls and directions have to be easy to tap.
    if (phone) for (const e of document.querySelectorAll('main a[href^="tel:"], main a[href*="google.com/maps"]')) {
      const r = e.getBoundingClientRect();
      if (shown(e) && r.height < 43.5) bad.push(`link ${name(e)} is ${Math.round(r.height)}px tall, needs 44`);
    }
    // Contrast, only where the background is a plain colour (never guessed over photos or gradients).
    const rgb = (v) => { const m = v.match(/^rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(',').map(Number); return a[3] === undefined ? [...a, 1] : a; };
    const lum = (c) => { const [r, g, b] = c.map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const plainBack = (e) => {
      for (let p = e; p; p = p.parentElement) {
        const c = getComputedStyle(p), b = rgb(c.backgroundColor);
        if (c.backgroundImage !== 'none' || ['absolute', 'fixed'].includes(c.position) || !b) return null;
        if (b[3] === 1) return b.slice(0, 3);
        if (b[3] > 0 || [...p.children].some((k) => !k.contains(e) && getComputedStyle(k).position === 'absolute')) return null;
      }
      return [255, 255, 255];
    };
    const ruler = document.createElement('canvas').getContext('2d');
    // Text: too small, invisible, cut off, low contrast, or covered by something else.
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      const e = n.parentElement;
      if (!n.textContent.trim() || e.closest('script,style,[aria-hidden="true"]') || !shown(e)) continue;
      const px = parseFloat(getComputedStyle(e).fontSize);
      if (px < 14) bad.push(`${name(e)} is ${px}px, minimum is 14px`);
      let o = 1; for (let p = e; p; p = p.parentElement) o *= +getComputedStyle(p).opacity;
      if (o < 0.1) { bad.push(`${name(e)} never became visible`); continue; }
      const cs = getComputedStyle(e), fg = rgb(cs.color), bg = plainBack(e);
      if (fg?.[3] === 1 && bg && o > 0.99) {
        const [a, b] = [lum(fg.slice(0, 3)), lum(bg)].sort((x, y) => y - x), ratio = (a + 0.05) / (b + 0.05), need = px > 24 ? 3 : 4.5;
        if (ratio < need) bad.push(`${name(e)} has ${ratio.toFixed(1)}:1 contrast, needs ${need}:1`);
      }
      if (/hidden|clip/.test(cs.overflowY) && e.clientHeight) { // tails of g, y, f sliced off by a tight line height
        ruler.font = `${cs.fontStyle} ${cs.fontWeight} ${px}px ${cs.fontFamily}`;
        const m = ruler.measureText(n.textContent.trim()), line = parseFloat(cs.lineHeight) || px * 1.2;
        const base = (line - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
        const room = line + parseFloat(cs.paddingBottom), up = parseFloat(cs.paddingTop);
        if (base + m.actualBoundingBoxDescent > room + 1 || base - m.actualBoundingBoxAscent < -up - 1) bad.push(`letters are cut off in ${name(e)}`);
      }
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
  // Reduced motion for the full-page picture: Chromium drops animated text from it otherwise, which looks like a blank area.
  // It also proves that visitors with reduced motion see everything. Anything blank in this picture is a real fault.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${w}-full.png`, fullPage: true });
  await page.emulateMedia({ reducedMotion: null });

  if (w === 390) { // open the phone menu and use it
    const btn = page.locator('nav button[aria-controls]').first();
    if (!(await btn.count()) || !(await btn.isVisible())) at('no Menu button');
    else {
      await btn.click(); await page.waitForTimeout(400);
      await page.screenshot({ path: `${out}/390-menu-open.png` });
      const panel = page.locator('#' + await btn.getAttribute('aria-controls'));
      const tapped = await panel.locator('a[href^="#"]').nth(1).click({ timeout: 3000 }).then(() => true, () => false);
      await page.waitForTimeout(1200);
      if (!tapped) at('the links in the open menu cannot be tapped');
      else if (await panel.isVisible()) at('menu stays open after a link is tapped');
    }
  }
  if (w === 1440) {
    // Colour: the main button's colour is the accent, and it belongs to things people can click.
    Object.assign(colour, await page.evaluate(() => {
      const rgb = (v) => { const m = v.match(/^rgba?\(([^)]+)\)/); const a = m?.[1].split(',').map(Number); return a && (a[3] ?? 1) > 0.5 ? a.slice(0, 3) : null; };
      const back = (e) => rgb(getComputedStyle(e).backgroundColor);
      const main = [...document.querySelectorAll('.hero a')].filter((a) => a.checkVisibility() && back(a))[0];
      if (!main) return { accent: null, used: [] };
      const accent = back(main), near = (c) => c && Math.hypot(...c.map((v, i) => v - accent[i])) < 48;
      const used = [];
      for (const e of document.body.querySelectorAll('*')) {
        if (!e.checkVisibility() || e.closest('a,button,script,style')) continue;
        const r = e.getBoundingClientRect(), c = getComputedStyle(e);
        const words = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        const how = near(back(e)) && r.width * r.height > 900 ? 'background' : words && near(rgb(c.color)) ? 'text' : null;
        if (how) used.push(`${how}: ${(e.textContent.trim().replace(/\s+/g, ' ') || e.className).slice(0, 28)}`);
      }
      return { accent: accent.join(','), used: [...new Set(used)] };
    }));
    if (!colour.accent) at('the hero has no solid button, so nothing stands out as the next step');
    if (colour.used.length > 1) at(`button colour used on ${colour.used.length} things nobody can click: ${colour.used.slice(0, 5).join(' | ')}`);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const flat = await page.screenshot({ fullPage: true, style: 'img,picture,video{opacity:0!important}' }), real = await page.screenshot({ fullPage: true });
    await page.emulateMedia({ reducedMotion: null });
    const lab = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await lab.setContent(`<body style="margin:0"><img id="r" style="width:100%;display:block;filter:blur(14px)" src="data:image/png;base64,${real.toString('base64')}">`);
    await lab.screenshot({ path: `${out}/1440-squint.png`, fullPage: true }); // what the eye lands on first
    colour.vivid = await lab.evaluate(async (src) => {
      const i = new Image(); i.src = src; await i.decode();
      const c = Object.assign(document.createElement('canvas'), { width: 360, height: Math.round(i.height / 4) }), g = c.getContext('2d');
      g.drawImage(i, 0, 0, c.width, c.height);
      const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0;
      for (let k = 0; k < d.length; k += 4) if (Math.max(d[k], d[k + 1], d[k + 2]) - Math.min(d[k], d[k + 1], d[k + 2]) > 110) n++;
      return Math.round((400 * n) / d.length);
    }, `data:image/png;base64,${flat.toString('base64')}`);
    await lab.close();
    const head = await page.evaluate(() => ({
      noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'),
      concept: document.body.innerText.includes('Concept mockup by HK websites'),
      og: ['og:title', 'og:description', 'og:image'].filter((p) => !document.querySelector(`meta[property="${p}"]`)?.content),
      unsure: [...document.querySelectorAll('main *')].filter((e) => !e.children.length && /\bto confirm\b|\bto be confirmed\b|\bTBC\b/i.test(e.textContent)).map((e) => e.textContent.trim()),
      phones: Object.entries([...document.body.innerText.matchAll(/\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}/g)].reduce((a, [t]) => ({ ...a, [t]: (a[t] ?? 0) + 1 }), {})).filter(([, k]) => k > 4),
      icon: !!document.querySelector('link[rel~="icon"]'),
      repeats: [...document.images].map((i) => i.getAttribute('src')).filter((s, i, a) => a.indexOf(s) !== i),
    }));
    if (!head.noindex) at('noindex missing');
    if (!head.concept) at('concept footer line missing');
    if (head.og.length) at(`link preview tags missing: ${head.og.join(', ')}`);
    if (!head.icon) at('no favicon');
    for (const t of head.unsure) at(`unfinished note on the page: "${t}"`);
    for (const [t, k] of head.phones) at(`phone number ${t} is written ${k} times, 4 at most including the menu`);
    if (head.repeats.length) at(`image used twice: ${head.repeats.join(', ')}`);
  }
  await page.close();
}));
await browser.close();
// A phone hero needs its own generated picture, not the desktop one cropped.
for (const f of heroImages[390] ?? []) if (f.startsWith('gen-') && heroImages[1440]?.includes(f)) errors.add(`[390px] phone hero reuses the desktop image ${f}`);
// One line per problem, with every width it happens at.
const list = new Map();
for (const e of errors) { const [, w, m] = e.match(/^\[(\d+)px\] (.*)$/s); list.set(m, [...(list.get(m) ?? []), +w]); }
console.log(list.size ? [...list].map(([m, ws]) => `ERROR ${m} [at ${ws.sort((x, y) => x - y).join(', ')}px]`).join('\n') : 'No errors found.');
console.log(`\nColour: ${colour.vivid}% of the page is strong colour, not counting photos. Aim for about 10%, and explain anything over 20%.`);
console.log(`\nNow open every screenshot in ${out}. The script cannot judge design or fake-looking images.`);
process.exit(list.size ? 1 : 0);
