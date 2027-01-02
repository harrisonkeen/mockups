// Put mockups side by side and measure how alike they are. Usage: node compare.mjs <output folder> <new slug or url> <other slug> ...
// Exit 1 = the new page shares a layout Harrison would call a template. Open both pictures either way.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [out, ...names] = process.argv.slice(2);
if (names.length < 2) { console.error('usage: compare.mjs <output folder> <new slug or url> <other slug> ...'); process.exit(2); }
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

const shots = await Promise.all(names.map(async (n) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await page.goto(n.includes('://') ? n : `https://harrisonkeen.github.io/mockups/${n}/`, { waitUntil: 'load' });
  await page.evaluate(() => Promise.race([new Promise((r) => setTimeout(r, 8000)),
    Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }))]));
  await page.waitForTimeout(600);
  const look = await page.evaluate(() => {
    const box = (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height, mid: r.left + r.width / 2 }; };
    const side = (b) => (b.w > 1300 ? 'full width' : b.mid < 600 ? 'left' : b.mid > 840 ? 'right' : 'centre');
    const text = (e) => { const r = document.createRange(); r.selectNodeContents(e); return box(r); };
    const hero = document.querySelector('.hero'), photo = [...hero.querySelectorAll('img')].map(box).sort((a, b) => b.w * b.h - a.w * a.h)[0];
    const buttons = [...hero.querySelectorAll('a')].filter((a) => a.checkVisibility()).length;
    const quotes = [...document.querySelectorAll('blockquote')].map(box);
    const rows = new Set(quotes.map((q) => Math.round(q.y / 40))).size, cols = new Set(quotes.map((q) => Math.round(q.x / 40))).size;
    const beside = [...document.querySelectorAll('blockquote')].filter((q) => { // a big word to the left of the quote
      const b = box(q);
      return [...q.closest('section').querySelectorAll('p,h3,b,strong,span')].some((e) => { const l = box(e);
        return !q.contains(e) && !e.contains(q) && l.x + l.w <= b.x + 4 && Math.abs(l.y - b.y) < 40 && parseFloat(getComputedStyle(e).fontSize) >= 22; });
    }).length;
    return {
      hero: `name ${side(text(hero.querySelector('h1')))}, ${photo ? `photo ${side(photo)}` : 'no photo'}, ${buttons} links`,
      reviews: beside >= 2 ? 'big word left, quote right, in rows' : `${quotes.length} quotes in ${rows} rows, ${cols} columns`,
      fonts: [...new Set([...document.querySelectorAll('h1,h2')].map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '')))].join(' + '),
      order: [...document.querySelectorAll('h2')].map((e) => e.textContent.trim()).join(' > '),
    };
  });
  const first = await page.screenshot({ type: 'jpeg', quality: 80 });
  const full = await page.screenshot({ type: 'jpeg', quality: 70, fullPage: true });
  await page.close();
  return { n, look, first: first.toString('base64'), full: full.toString('base64') };
}));

for (const [kind, width] of [['first', 720], ['full', 420]]) {
  const page = await browser.newPage({ viewport: { width: width * Math.min(names.length, kind === 'first' ? 3 : 6), height: 800 } });
  await page.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;align-items:flex-start;background:#777;font:16px sans-serif">${
    shots.map((s) => `<div style="width:${width}px;padding:4px;box-sizing:border-box"><b>${s.n}</b><img style="width:100%;display:block" src="data:image/jpeg;base64,${s[kind]}"></div>`).join('')}`);
  await page.screenshot({ path: `${out}/compare-${kind}.png`, fullPage: true });
}
await browser.close();

for (const s of shots) console.log(`${s.n}\n  hero:    ${s.look.hero}\n  reviews: ${s.look.reviews}\n  fonts:   ${s.look.fonts}\n  order:   ${s.look.order}`);
const [mine, ...others] = shots;
const same = others.flatMap((o) => ['hero', 'reviews', 'fonts'].filter((k) => mine.look[k] === o.look[k]).map((k) => `ERROR same ${k} layout as ${o.n}: ${mine.look[k]}`.replace('fonts layout', 'fonts')));
console.log(`\n${same.length ? same.join('\n') : 'No measured match.'}\nNow open compare-first.png and compare-full.png in ${out}. Hours, services and section order you judge by eye.`);
process.exit(same.length ? 1 : 0);
