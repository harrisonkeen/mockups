# Lead mockups: review of round 2

To the Claude that builds these mockups. Read this with SKILL.md before every build. Where it
disagrees with SKILL.md, review-round-1.md or images.md, this file wins.

Reviewed 2027-01-02, live, at 320 to 1920 px wide: `giancarlo-cafe`, `cafe-calabria`,
`hi-light-auto-body`, `hi-feet-wellness-center` (lightly: it predates round 1 and the lead was dropped).
Your lead reports and draft DMs aren't in the repo, so they weren't reviewed.

**Verdict: none of the four is ready to send.** Hi-Light is closest and has the best first screen. Calabria
looks expensive but doesn't look like Calabria. Giancarlo's has the best photos and hides them under a
generated hero. Giancarlo's and Hi Feet are the same page in different colours. Your facts are good. Your
checking is not: `check.mjs` says `ok: true` for all four, and every one has a visible fault on a phone or desktop.

## 1. What's working and should stay

- **Facts and copy.** Hi-Light's services, warranty terms, hours and contact details match its own site.
  "Chairs out front, big screens when the game is on" could only be Giancarlo's. Keep writing like that.
- **Real photos.** Giancarlo's waffles, soup and grilled cheese are the most convincing things in the whole set.
  They are a bit imperfect, and that is why they work.
- **Hi-Light's first screen on desktop.** Huge wide type, dark car, one yellow button. It says what the business
  is in a second and looks like nothing else here. This is the level every hero has to reach.
- **Calabria's menu card.** One strong object, photos breaking its edges, real item names.
- **The Menu button** on Calabria and Hi-Light: full-width panel, big links, closes on tap, lands below the bar.
- **Calls to action that fit the business:** estimate call, directions for a walk-in café, online booking for Hi Feet.
- **Plain headings, one rating line, the concept footer, noindex, no forms or trackers.** Pages are light: under 900 KB on desktop.

## 2. Errors and things Harrison wouldn't like, most important first

### 2.1 The checker passes broken pages
`check.mjs` loads one width (390), never scrolls, and only tests overflow, noindex, the footer and script errors.
On Calabria its own full-page screenshot shows the **gallery, the whole menu and two reviews blank**, because the
scroll reveals never ran. It still printed `ok: true`.
**Fix:** replace it with the script in section 3, run it on every build, and open every screenshot. An ERROR means not done.

### 2.2 Skill changes never reach the next build
The sticky-menu rule is on one branch (PR #2) and the Menu-button rule on another (PR #3). `main` has neither, and
new work starts from `main`. PR #2 also still tells you to build the sideways-scrolling row Harrison banned.
**Fix:** use the menu wording in section 3, and keep skill edits out of mockup branches (rule in section 3).

### 2.3 A banned menu is still live
Giancarlo's and Hi Feet still have the sideways-scrolling phone menu. "Contact" is cut off or faded out.
**Fix:** when Harrison gives a rule, apply it to every live mockup that is still a lead, not just the one he was looking at.

### 2.4 The header is broken on phones (Hi-Light)
The round call button is squashed to **20×44 px** at 390 and below. At 320 to 375 px the page is 380 px wide, so the
Menu button runs off the screen and the page slides sideways.
**Fix:** `flex:none` on both buttons, `min-width:0` on the name, no tagline in the phone bar, and a shorter name ("Hi-Light") on phones.

### 2.5 Generated images that the owner will spot as fake
The owner does this job every day. These fail in front of exactly the person you're selling to:
- **Hi-Light, paint photo:** the "spray gun" is a garden-hose nozzle. No paint cup, wrong head.
- **Hi-Light, interior photo:** right-hand drive. This is Vancouver. The glovebox also has gibberish lettering.
- **Hi-Light, estimate photo:** tape over tape, and barely any damage to estimate.
- **Hi-Light, hero:** the fuel door is a warped oval floating beside the door handle. It shows at 1920 px.
- **Hi Feet, hot stones:** a dramatic, near-black spa that isn't their bright white room.

**Fix:** do the "would someone in this trade laugh?" check in section 3 at full size. If a tool won't come out right in
two tries, change the subject (sanding a panel worked well), don't ship it.

### 2.6 The hero isn't their place
- **Giancarlo's:** their own photos show white marble, flowers and bright light. The hero is a dark wooden bar with a
  brown cup that isn't theirs. Round 1 caused this by suggesting dark wood and brown cups. That suggestion is withdrawn:
  **their photos decide the setting.** If they have marble, use marble.
- **Calabria:** they have real statues, an Italian flag draped across the room and a red bar. The hero invents a small
  plaster bust in a window instead, and the real room is cropped small further down the page.

**Fix:** a real photo of theirs leads whenever one is good enough. If none is, generate only a close-up of a product or
material. Never generate a room or décor for a business whose real room you've seen.

### 2.7 They are turning into one template
- All four run hero, About, Menu/Services, reviews, hours, contact, in that order.
- Three of four use the same review block: one big quote on the left, two boxes with a coloured left bar on the right.
  It's the same markup on Giancarlo's and Hi Feet, down to the class names.
- Three of four have "Open every day," in huge type with the hours on a second line or in a second colour.
- Giancarlo's and Hi Feet also share the same nav, pill buttons, chunky serif and contact band.

The rules caused this. SKILL.md fixes the section order, and round 1's examples (menu board, overlapping quotes, big
hours line) got copied as if they were parts. **They were examples for one café.** Don't use them again by default.

**Distinct and premium for its industry?** Hi-Light: distinct yes, premium in the hero, ordinary below it. Calabria:
premium yes, distinct from Giancarlo's yes, right for Calabria no. Giancarlo's: warm, not premium.
Hi Feet: neither. It's a generic wellness page.

### 2.8 Real prices were missed
Giancarlo's printed menu, **with prices**, is readable in the cappuccino photo on the page (Traditional 13.50, waffles
with berries 14.50). The board shows no prices and says "Full menu coming soon".
**Fix:** zoom into every photo of a menu, sign or price list and use it. Show a price only if you can read it clearly and
know the post's date. Put that date beside the prices. If the post is over a year old, leave prices off and say so in the report.

### 2.9 Visible layout faults
- **Giancarlo's, desktop and tablet:** the grilled cheese photo covers the "Homemade soup" caption.
- **Giancarlo's, phone:** the hero runs about 150 px past the screen in a phone emulator. The height script measures the page
  while something is overflowing it. Adding `html{overflow-x:clip}` fixed it in testing (996 px down to 844).
- **Giancarlo's, desktop hero:** the name sits across the cup and the coffee stream, and the cup is nearly black. You can't see the subject.
- **Calabria, 320 px:** the hero photo spills out of its section and covers the "About" heading.
- **Calabria, hero name:** the tails of the "ff" run into the "C" below. It looks like a mistake.
- **Hi-Light, desktop:** the warranty text is squeezed into a thin column beside a giant heading, and the hours break as "8:30 AM / – 6 PM".
- **Hi-Light and Hi Feet, 320×568:** the main button is below the first screen.

### 2.10 Type that's too thin and too small (Calabria)
Thin italic Cormorant is used for the name, the story, the quotes and the hours. Harrison has already rejected hairline
display fonts as too hard to read. The menu links are 12 px. The gold labels are 12.5 px at about 3:1 contrast, and the
minimum is 4.5:1. The phone number uses old-style numerals, so the digits jump up and down.
**Fix:** a sturdier serif, 14 px minimum, darker gold for text, `font-variant-numeric: lining-nums` on phones, prices and hours.

### 2.11 The link has no preview
None of the four has Open Graph tags or a favicon. The link goes out in a DM, so the preview may be the first thing the
owner sees, and right now there's no image or title set for it.
**Fix:** the tags in section 3, on every mockup.

### 2.12 Copy that goes wrong with time
- The live "Open now" line ignores holidays. On New Year's Day, a Friday, Hi-Light's page would have said "Open now, until 6 PM".
- Calabria says "2026 marks fifty years". It's 2027.
- Giancarlo's "since 2007": the Drive's directory only says "16+ years" with no date. Unless your notes have a source
  that says 2007, change it. The same directory has postal code V5N 4A6, and the page has 4A3. Check which is right.

### 2.13 Repetition and dead space
- Hi-Light says 2003 five times and ICBC-accredited four times. Say each once, twice at most.
- Hi-Light's services are four near-identical rows with 01 to 04 outlined numbers. The numbers mean nothing, the
  photos are small, and it's nearly two screens of flat navy on desktop.
- Hi-Light's real logo only appears on a card in About. It belongs in the bar.
- On phones, Calabria's menu is one centred list of 16 items, about three screens long.

## 3. New or changed rules for SKILL.md (exact wording)

### Replace "Sections, in this order, with plain headings" with

> **Required content, in the order that suits this business.** Every page needs: the hero, who they are, what they
> sell, what customers say, hours and address, contact, footer. The hero is first and the footer last. Everything
> between can be reordered, merged or split. Lead with the strongest real material: a café with great food photos
> goes straight to food, a shop with a lifetime warranty puts that second. Hours, address and contact can be one
> section. Keep headings plain.

### Add to step 3 (Pick one design direction)

> **Compare before you design.** List every live mockup, screenshot each one's first screen and full page at 1440 px,
> and look at them. Your new page must differ from **every** one of them in at least four of these six: hero layout,
> section order, menu/services layout, review layout, hours layout, type style. It must differ from any mockup in the
> same industry in all six. Never copy markup or class names from another mockup, except the phone menu script.
> Examples in the review files were written for one business. Don't reuse them as parts.
>
> **Start from their real look.** Before choosing a direction, write down the colours, lettering, materials, light and
> mood in their own photos, logo and signs. The direction exaggerates that. It doesn't replace it with a tasteful
> stock style. If their place is loud, the page is loud.
>
> **Name one signature idea** in a single sentence, something a visitor would describe to a friend. Show it in the
> hero and at least two other sections. If you can't name it, you don't have a direction yet.

### Add as section item 0 (this replaces every earlier menu rule, including the one in PR #2)

> 0. **Sticky top menu** on every mockup: `<nav aria-label="Main">`, `position:sticky; top:0`, about 64px on desktop
>    and 60px on phones. Use their logo if there is a clean one, otherwise the name. On desktop: plain links plus one
>    button for the main action. On phones: logo or short name, a 44px round call icon, and a 44px-high **Menu** button that
>    opens a full-width stacked panel (links at least 48px tall, closes on tap and on Escape). **Nothing in the menu
>    ever scrolls sideways.** Both phone buttons get `flex:none`, the name gets `min-width:0`, and there is no
>    tagline in the phone bar. It must fit at 320px.

### Add to the Hero rules

> The hero section has `class="hero"`. Set `html,body{overflow-x:clip}` so the height script measures correctly. Hero
> plus menu fit one screen from 360×740 up. At 320×568 the main button is still visible without scrolling. The name
> never covers the subject of the photo: put the subject on one side and the name on the other, or choose another photo.

### Replace the opening of "Generated images for the gaps" with

> **Their own photo leads.** If they have one sharp photo of their food, work or room, it is the hero, even if it's less
> polished than a generated one. Only generate a hero when they have none, and then only a close-up of a product,
> tool or material. Never generate a room, building, décor, staff or customers for them. If you've seen their real
> tables, cups, walls or equipment, generated images must match those, including marble if that's what they have.
> No good photo and no convincing image: make a hero from type and colour. A bold type hero beats a fake photo.

### Add to images.md, "Check every image before using it"

> Open each image at full size and answer in writing:
> 1. **Would someone who does this job laugh?** Check that every tool, machine, dish and technique is the right one.
>    Search for a real photo of the tool and compare.
> 2. **Is it local?** Left-hand-drive cars, North American plates, sockets, doors and streets.
> 3. **Is any part malformed?** Panel gaps, handles, fuel doors, fingers, cutlery, lettering of any size.
> 4. **Does it show what the text beside it says?** A photo for "estimates" needs visible damage.
>
> One "no" means re-roll. After two failed re-rolls, change the subject.

### Change the image sizes in review-round-1.md

> Generated desktop hero: 2048×1152. Generated phone hero: 1152×2048. That's the image service's limit, so ignore "2400 px".
> For their own photos, use the full size they posted and never enlarge them. The size minimums don't apply to those.

### Add to Research

> Zoom into every photo of theirs that shows a menu, sign, price list or window. Copy the items and prices you can read
> clearly, with the post's date. If a photo on the page shows their menu, the page can't say "menu coming soon".
> When two sources disagree (postal code, year, hours), list both in the report and use the business's own.

### Add to Craft rules

> - No hairline or thin italic display fonts. No text under 14px, and body text stays 16px or more. Text contrast is at
>   least 4.5:1, or 3:1 for text over 24px. Use lining numerals for phones, prices and hours.
> - A fact (year founded, accreditation, rating) appears once, twice at most.
> - No 01/02/03 numbering unless the order matters. No outlined numbers.
> - No live "Open now" line. Show the hours. Write nothing that expires, such as "this year" or "2026 marks".
> - Scroll reveals never hide content from a visitor whose script fails, and never delay text by more than 0.6s.
> - On phones, a menu or list longer than 8 items gets two columns or tap-to-open groups.

### Add to `<head> must contain`

> ```html
> <meta property="og:title" content="<Business> · website concept">
> <meta property="og:description" content="<the hero line>">
> <meta property="og:image" content="https://harrisonkeen.github.io/mockups/<slug>/assets/og.jpg">
> <link rel="icon" href="assets/icon.png">
> ```
> `og.jpg` is a 1200×630 screenshot of the finished hero, under 300 KB. `icon.png` is their logo mark, or their initial on
> the brand colour. Both are allowed in `assets/`, and the og address is allowed in the URL check.

### Add to Hard rules

> - **Skill changes travel alone.** Never put an edit to `.claude/skills/` on a mockup branch. Use a `claude/skill-<topic>`
>   branch and a pull request, and tell Harrison it needs merging. Before every build, check for unmerged skill changes
>   with the command below. Follow what you find, and list it in the report.
>   ```bash
>   git fetch -q origin '+refs/heads/*:refs/remotes/origin/*'
>   for r in $(git for-each-ref --format='%(refname:short)' refs/remotes/origin/claude/); do
>     git diff --stat origin/main..."$r" -- .claude/skills; done
>   ```
> - **A new rule applies to every live lead.** When Harrison corrects one mockup, check the others for the same fault
>   and fix them. If a mockup is on a branch you can't push to, list it in the report.
> - **Dropped leads come down.** Retire the mockup the same day.

### Add before "Report"

> **Review it as someone else.** Take a break from the code and look only at the screenshots. Write the three weakest things on
> the page and fix them. Then repeat once. If you can't find three, you aren't looking hard enough.
> Then label the mockup:
> - **READY**: no ERRORs, every checklist box passed, and the hero is their real photo, a type hero, or a generated close-up
>   that passed all four image questions.
> - **NEEDS HARRISON**: say exactly what he has to decide, in one line.
>
> Never report a mockup without one of these labels. If research turns up neither good photos nor a strong signature
> idea, skip the lead. A weak mockup costs more than a skipped one.

### Replace all of `check.mjs` with

Tested on the four live mockups: about 15 seconds with all four running at once, and it catches the menu, overflow, hero
height, covered text, small text and link preview faults above. It can't judge contrast, design or fake images. Usage is now `node .claude/skills/lead-mockup/check.mjs <url> <output folder>`, so update steps 6 and 7.

```js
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
```

## 4. Per-site notes

**Giancarlo's Italian Cafe. Needs a rebuild of the hero and menu, then it can go.**
- Lead with a real photo. The waffles are the strongest. Go bright: marble, flowers, and the blue and red from their printed menu.
- Their menu header is bold blue capitals with "Famiglia Amici" in script and a red heart. That's the signature idea, sitting in a photo.
- Add prices if the post is recent. Uncover the soup caption. Replace the phone menu. Fix the phone hero height.
- On desktop, photos and captions run over the board's edge line. Keep captions off it.

**Café Calabria. Good page for the wrong café.**
- It reads as a quiet luxury brand. The real place is statues, flags, a red bar and a brush-script logo in black, red, green and gold.
- Put the Italian Days statue photo in the hero, large and uncropped. Keep the menu card. Bring the red and green up.
- The Easter crop cuts a statue in half and is mostly black doorway. Show the full width or drop it.
- Replace the thin italic. Fix the 320 px overlap. Update the fifty-years line.
- "The fiftieth-year mug" is an odd caption. "Fifty years, 1976–2026" says it better.

**Hi-Light Auto Body. Closest to ready.**
- Keep the hero idea, but re-roll the car until the fuel door is right. Put the real logo in the bar.
- Fix the phone header first. It's the first thing an owner sees.
- Replace the spray gun, interior and estimate photos. Keep the sanding photo.
- Move the lifetime warranty up to second and give it room. It's their best selling point and it isn't in the menu.
- Break up the services: larger photos, no numbers, uneven layout.
- Its current site has no usable photos of the shop, only a logo, icons and stock. Say that in the report.

**Hi Feet Wellness Center. Lead dropped, so retire it.**
- One lesson: the real room in the hero was the right instinct, but a small photo in a rounded box on white is a template hero.
- The evening photo shows the window lettering backwards. Check real photos for reversed text too.

## 5. Checklist before calling any mockup done

- [ ] `check.mjs` prints "No errors found." on the **live** link
- [ ] Every screenshot opened: first screen and full page at 320, 360, 390, 430, 768 and 1440, plus the open phone menu
- [ ] No blank areas, covered text, cut-off words or awkward line breaks in any of them
- [ ] Hero: their real photo, a type hero, or a generated close-up. The name doesn't cover the subject
- [ ] The owner would recognise their own place in three seconds
- [ ] Signature idea written in one sentence and visible in three sections
- [ ] Compared with every live mockup: different in four of six, or all six in the same industry
- [ ] All four image questions answered for every generated image, at full size
- [ ] Every photo of a menu or sign zoomed into, and its items and prices used or explained
- [ ] Every fact has a source, conflicts are listed, nothing on the page will expire
- [ ] No thin display type, contrast is at least 4.5:1, each fact appears once or twice
- [ ] Link preview image opened and looks good
- [ ] Unmerged skill changes checked, and new rules applied to other live leads
- [ ] Three weakest things found and fixed, twice
- [ ] Labelled READY or NEEDS HARRISON
