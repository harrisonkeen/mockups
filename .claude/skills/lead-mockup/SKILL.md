---
name: lead-mockup
description: Use when given a small-business lead (name, what they do, area, Google Maps listing, socials or old site) to turn into a free one-page website mockup for HK websites, published to GitHub Pages with a shareable link and a draft first message for Harrison to send himself. Also covers batches of leads, skipping thin leads, and retiring a mockup. Never contacts the business.
---

# Lead → mockup (HK websites)

For each lead: research public info, choose one design direction, build one polished single-page
concept site, publish it at `https://harrisonkeen.github.io/mockups/<slug>/`, check it live at
phone width, and report the link plus a draft first message. **Harrison reviews everything and
sends the first message himself.**

**Before every build, read `review-round-1.md`, `review-round-2.md` and `review-round-3.md` in this folder** (Harrison's
reviews). The newest round wins, and the rules from rounds 2 and 3 are already written into this file. Their examples were for one business each: never
reuse them as parts.

## Hard rules

- **Never contact the business.** No messages, emails, calls, form submissions, reviews, follows, likes
  or comments. No signing in anywhere, except Instagram: with Harrison's own account, signed in only
  through the app's secure sign-in form (never type or see his password), and only to read. Never
  like, follow, comment, DM or save while signed in. Reading is the whole interaction.
- **Public info only, nothing invented.** No prices, awards, staff or owner names, "since 19xx",
  certifications, menu items, service areas or guarantees unless a public source shows them. If
  something is unconfirmed, leave it out. Never estimate a price.
- **Images: theirs first, then generated, never hotlinked** (see **Images**). Their own photos
  and logo are fine; photos posted by customers or anyone else are not. Never draw art yourself in
  CSS/SVG: it looks cheap.
- **Push only your own working branch** (`claude/...`). Never push to `main`, never force-push,
  never edit or delete another slug's folder.
- **The repo is public.** Nothing goes in it except the mockup folders and image request files
  (`.image-requests/<slug>.json`, see `images.md`). The only other file is
  `.leads/<slug>.sha256` (step 8), which is a fingerprint, not the lead. Research notes, sources, contacts and the
  draft message never go in the repo.
- **Skill changes travel alone.** Never put an edit to `.claude/skills/` on a mockup branch. Use a `claude/skill-<topic>`
  branch and a pull request, and tell Harrison it needs merging. Before every build, check for unmerged skill changes
  with the command below. Follow what you find, and list it in the report.
  ```bash
  git fetch -q origin '+refs/heads/*:refs/remotes/origin/*'
  for r in $(git for-each-ref --format='%(refname:short)' refs/remotes/origin/claude/); do
    git diff --stat origin/main..."$r" -- .claude/skills; done
  ```
  Ignore pull requests #1, #2 and #3 (branches ending `ud61uv`, `p8iyfp`, `umiiq2`): this file already replaces them, and #2 still
  describes a sideways-scrolling menu that is banned.
- **Use the skill from `main`.** If your branch started before the latest change, its copy is out of date. Read the current one with
  `git show origin/main:.claude/skills/lead-mockup/SKILL.md` (same for the other files here) and run the checker from there too.
- **A new rule applies to every live lead.** When Harrison corrects one mockup, check the others for the same fault
  and fix them. If a mockup is on a branch you can't push to, list it in the report.
- **Dropped leads come down.** Retire the mockup the same day.

## Repo and publishing

- Repo: `harrisonkeen/mockups` (public, GitHub org `harrisonkeen`, same org as every HK websites
  site). Production branch: `main`. Your branch: whatever `claude/...` branch the session gives you.
- Each mockup is one folder at the repo root: `<slug>/index.html` (self-contained).
- `.github/workflows/pages.yml` deploys on every push to `main` or `claude/**`. It collects every
  slug folder from **every** branch (newest commit wins for a slug) into one Pages site, so your
  push goes live without wiping mockups that live on other branches.
- Live link format: `https://harrisonkeen.github.io/mockups/<slug>/` (keep the trailing slash).
- Commit as Harrison's public no-reply identity so no personal email enters public history:
  `git -c user.name="Harrison Keen" -c user.email="62984420+Sylennce@users.noreply.github.com" commit -m "Mockup: <Business> (<slug>)"`

## 1. Take the lead

Input per lead: business name, what they do, area, Google Maps listing, socials and/or old site.
With several leads, do **priority 1 (no website)** before **priority 2 (weak website)**. A weak
site is one that is broken, not usable on a phone, missing hours or contact, a builder's default
template, or clearly years out of date.

**Skip the lead** (build nothing, report it in one line with the reason and what you found) when:

- You can't confirm the basics: name, what they do, and the area, from at least one public source.
- Fewer than **two** of these are confirmable: a list of services or menu items; opening hours; an
  address or service area; 3+ public reviews; an active social account (a post in the last 6 months).
- It appears permanently closed, has moved without a findable new listing, or the listing conflicts
  on basics (two different addresses, two different trades) and you can't resolve it.
- It's a chain or franchise location (head office controls the website).
- It already has a strong, modern, phone-friendly site (not a priority 1 or 2 lead).
- **Scheduled runs only:** it has no Instagram, Facebook page or public email. Harrison can't send a link to a shop that only has
  a phone number. List it in the report as `PHONE ONLY` and build it only when he asks.
- A mockup for the same business already exists on any branch (see step 4's check). Report its link
  instead of building a second one.

## 2. Research (public sources only)

Work through, as available: the Google Maps listing, a web search for `"<Business>" <area>`,
review sites (Google, Yelp, TripAdvisor, Facebook), their socials, their old site, local
directories. Google Maps and Instagram often don't load for a fetch: use search-result snippets
and other directories, and say in the report what you couldn't open. Instagram can be read signed
in as Harrison (see **Hard rules**): the business's own posts, captions and photos are fair to read.

Record, each with the source URL:

| Field | Notes |
|---|---|
| Services / menu highlights | 4–8 items, in their own words where possible. |
| Prices | Only where they publish them (menu, price list, listing, old site, a pinned post). Copy exactly, with the source and the date you saw it. Never estimate, average or round. |
| Hours | Only from a listing or their own page. Conflicting sources → use the business's own page or sign; if it has none, use Google's. Put the conflict in the lead's `gaps`, never on the page. Nothing found → write "Call for hours". |
| Address or service area | Exactly as listed. Mobile/trade businesses: service area only. |
| Phone, public email, socials | Business contact only, as publicly listed. Never a staff member's personal number. |
| Tone | How they talk: casual, family, premium, technical, playful. Quote 2–3 of their own phrases. |
| Brand colours | From signage, logo, old site CSS or a consistent social look. Give hex values and where you saw them. None visible → say so; the direction picks the palette. |
| Review themes | 2 or 3 things customers repeatedly mention (e.g. "fast call-outs", "the sourdough", "kind with nervous kids"). Note rating + review count + date only if you saw them. |
| What they're loved for | Read **at least 20 full reviews**, or all of them if there are fewer. Count what comes up, and write down the top three with the number of reviews for each. Note anything customers confirm that the listing doesn't say (delivery, phone orders, same-day visits). |
| Review quotes | For each theme, one short review that says it well: the **exact** words as shown on the full review, the reviewer's name exactly as displayed, the platform, the review URL. Search snippets don't count (they're cut off and sometimes mixed up between reviews). |
| Their photos | Best 8–15 images the business posted itself (site, own socials, owner listing photos), with URLs. Food: which dishes they show. |
| Gaps | Everything you looked for and couldn't confirm. |

Zoom into every photo of theirs that shows a menu, sign, price list or window. Copy the items and prices you can read
clearly, with the post's date. If a photo on the page shows their menu, the page can't say "menu coming soon".
When two sources disagree (postal code, year, hours), list both in the report and use the business's own.
Show prices only with the date they were posted beside them. If that's over a year ago, leave them off and say so in the report.

## 3. Pick one design direction

**Compare before you design.** List every live mockup, screenshot each one's first screen and full page at 1440 px,
and look at them. Your new page must differ from **every** one of them in at least four of these six: hero layout,
section order, menu/services layout, review layout, hours layout, type style. It must differ from any mockup in the
same industry in all six. Never copy markup or class names from another mockup, except the phone menu script.
Examples in the review files were written for one business. Don't reuse them as parts.

**Start from their real look.** Before choosing a direction, write down the colours, lettering, materials, light and
mood in their own photos, logo and signs. The direction exaggerates that. It doesn't replace it with a tasteful
stock style. If their place is loud, the page can be loud in one place per screen, not everywhere (see **Colour points the eye**).

**Run `compare.mjs`** against every live mockup, once before you design (on the existing ones) and once on your finished page:
```bash
git fetch -q origin '+refs/heads/*:refs/remotes/origin/*'   # every live slug except yours:
LIVE=$(for r in $(git for-each-ref --format='%(refname)' refs/remotes/origin/); do git ls-tree -d --name-only "$r"; done | grep -v '^\.' | sort -u | grep -vx "<slug>")
node .claude/skills/lead-mockup/compare.mjs /tmp/<slug>-compare "<your page's url>" $LIVE
```
It saves two side-by-side pictures and prints an ERROR for a hero, review layout or heading font that is already taken. Open both
pictures. **Build a batch one at a time**, and compare each page with the ones before it. Parallel builds can't see each other.

**Used up, don't build these again:** name and two buttons on the left with a photo on the right; a big word on the left with its quote on
the right, in ruled rows; one big quote beside two small ones; a centred phone number with two buttons under it.

**Copying their shop sign is a starting point, not a whole direction.** It gives you colours and lettering. The layout still needs its
own idea, one that comes from what customers love about the place. If their sign is script, the lettering is script.

**Colour points the eye (Harrison, 2027-01-02).** Lots of colour is fine. Colour with no purpose isn't. Before you write any CSS:
1. For each screen, write down the **one thing** the visitor should look at first (a photo, a graphic, the button), then the second.
2. Split the palette roughly 60-30-10: 60% a calm base, 30% structure (text, bands, cards), 10% accent.
3. Keep one colour for the button and use it on **nothing that can't be clicked**: no headings, labels, day tiles, lines or footers. If
   their sign colour fills large areas, the button gets a different colour of theirs, or a dark or white one that stands out against it.
4. Their sign colour goes big **once**, normally in the hero. Below that it drops to small touches on a calm base, so photos stand out.
5. Two strong colours never compete on one screen. If everything is bright, nothing is.

Then open `1440-squint.png`, the blurred page `check.mjs` saves. On each screen the first thing you notice must be the thing you wrote
down in step 1. If it's a heading bar, a tile or an empty band, turn that down. Put the list in the report under `Eye:`.

**Name one signature idea** in a single sentence, something a visitor would describe to a friend. Show it in the
hero and at least two other sections. If you can't name it, you don't have a direction yet.

Choose **one** direction and carry it through every section: one bold style, not a theme colour on
a generic stack. Write the reason in **exactly two sentences** (what about the business it fits,
and how it uses their colours/tone). Starting points, adapt or invent:

| Business feel | Direction |
|---|---|
| Bakery, café, deli | **Warm craft**: cream and crust tones, a confident serif, cut-paper shapes (clip-path), a slow steam/rise motion |
| Trades (plumber, electrician, auto, roofing) | **Bold trade**: high contrast, heavy grotesk, hazard-stripe or blueprint-grid accents, big call button |
| Salon, barber, boutique | **Editorial**: magazine grid, large type, generous white space, one accent colour |
| Clinic, dental, physio | **Clean care**: soft light palette, rounded shapes, calm motion, very clear hours and booking |
| Restaurant, bar | **Night table**: dark ground, warm light pools (radial gradients), menu as the star |
| Florist, spa, yoga, garden | **Botanical calm**: layered organic blobs, muted greens, slow drift |
| Landscaping, carpentry, cleaning | **Workshop**: textured neutrals, sturdy slab type, before/after placeholders |
| Kids, pets, play | **Playful**: rounded type, bright blocks, small bouncy shapes (keep it classy) |

Their real brand colours beat the table's palette. If the old site has a recognisable look, keep
the recognisable part (colour, name style) and improve everything else.

## 4. Slug

- From the business name: lowercase ASCII, accents stripped, `&` → `and`, apostrophes dropped,
  other punctuation → `-`, no double or trailing hyphens. Drop legal suffixes (Ltd, Inc, LLC, Corp).
  Keep a leading "the" only if it's how they're known. Max 40 characters.
  `Joe's Bakery & Café Ltd.` → `joes-bakery-and-cafe`.
- Must match `^[a-z0-9]+(-[a-z0-9]+)*$` (the deploy workflow ignores anything else).
- Before building, check the slug across every branch:
  ```bash
  git fetch -q origin '+refs/heads/*:refs/remotes/origin/*'
  for r in $(git for-each-ref --format='%(refname)' refs/remotes/origin/); do
    git cat-file -e "$r:<slug>/index.html" 2>/dev/null && echo "taken on $r"; done
  ```
  Same business → skip (step 1). A different business → add the area: `joes-bakery-kitsilano`.

## 5. Build

One page: `<slug>/index.html`, inline CSS and a little inline JS, plus images in `<slug>/assets/`
(see **Images**). No build step, no npm packages in the page. The only external resource allowed is
Google Fonts, over `https://`.

**`<head>` must contain:**

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="Website concept for <Business>. Not their official site.">
<meta name="mockup-build" content="<slug>-<UTC yyyymmddHHMMSS>">
<title><Business> · website concept</title>
<meta property="og:title" content="<Business> · website concept">
<meta property="og:description" content="<the hero line>">
<meta property="og:image" content="https://harrisonkeen.github.io/mockups/<slug>/assets/og.jpg">
<link rel="icon" href="assets/icon.png">
<script>
  (() => { if (!matchMedia('(pointer: coarse)').matches) return;
    const r = document.documentElement; let w = 0;
    const pin = () => { if (innerWidth === w) return; w = innerWidth; r.style.setProperty('--screen', innerHeight + 'px'); };
    pin(); addEventListener('resize', pin); })();
</script>
```

Update `mockup-build` on every push: step 7 uses it to prove the new version is live.

`og.jpg` is a 1200×630 screenshot of the finished hero, under 300 KB. `icon.png` is their logo mark, or their initial on
the brand colour. Both are allowed in `assets/`, and the og address is allowed in the URL check.

**Required content, in the order that suits this business.** Every page needs: the hero, who they are, what they
sell, what customers say, hours and address, contact, footer. The hero is first and the footer last. Everything
between can be reordered, merged or split. Lead with the strongest real material: a café with great food photos
goes straight to food, a shop with a lifetime warranty puts that second. Hours, address and contact can be one
section. Keep headings plain.

**Sell what customers praise.** The top two things from *What they're loved for* each get their own space above the halfway point
of the page. What the business is named for comes before its extras: a hair salon shows hair before waxing. If customers confirm a
service, state it plainly ("They deliver, and take orders by phone"), never "call and ask about it".

What each part needs (the numbers are for reference, not an order; say what a section is: no wordplay headings, no
subtitles under headings):

0. **Sticky top menu** on every mockup: `<nav aria-label="Main">`, `position:sticky; top:0`, about 64px on desktop
   and 60px on phones. Use their logo if there is a clean one, otherwise the name. On desktop: plain links plus one
   button for the main action. On phones: logo or short name, a 44px round call icon, and a 44px-high **Menu** button that
   opens a full-width stacked panel (links at least 48px tall, closes on tap and on Escape). **Nothing in the menu
   ever scrolls sideways.** Both phone buttons get `flex:none`, the name gets `min-width:0`, and there is no
   tagline in the phone bar. It must fit at 320px.
1. **Hero**: business name readable within a second, one line on what they do and where, and a clear
   call to action that matches how they actually take customers: *Call now* (`tel:`), *Book*,
   *Order*, *Get directions*. One secondary link at most. Height
   `calc(var(--screen, 100svh) - var(--nav-h))`, phone min-height ≤ 440px. The wow lands on load: one foreground thing moves (a shape assembling, light
   sweeping, a pattern drawing in). Never `vh`/`svh` elsewhere in or around the hero.
   The hero section has `class="hero"`. Set `html,body{overflow-x:clip}` so the height script measures correctly. Hero
   plus menu fit one screen from 360×740 up. At 320×568 the main button is still visible without scrolling. The name
   never covers the subject of the photo: put the subject on one side and the name on the other, or choose another photo.
2. **About**: 2–4 sentences from what they say about themselves and what reviews confirm. No invented history.
3. **Services or menu highlights**: 4–8 items as cards or a menu board, depth not a flat grid. Show
   their published prices where they have them (exactly as published, with a small "Prices as listed
   <Month YYYY>" line). Where they publish none, show none: never "from $X" or a guess.
4. **What customers say**: 2–3 real review quotes, one per theme. In quotation marks only when the
   words are **exactly** the reviewer's: trim with "…" but never reword, merge two reviews or fix
   spelling. Credit them as displayed ("Priya S., Google review"). If you couldn't read a full review
   for a theme, write that theme as a plain summary with no quotation marks or name ("Customers keep
   mentioning how fast they turn up"). Rating + count + "as of <Month YYYY>" only if you saw it.
5. **Hours & location**: confirmed hours, as a table only when the days differ (no live "Open now" line); address; a *Get directions* link to
   `https://www.google.com/maps/search/?api=1&query=<url-encoded name + address>`. No map iframe.
6. **Contact** (can share a section with hours): tap-to-call, public email, social links. Buttons and links only, **no form**.
7. **Footer**: exactly this line, visible:
   ```html
   <p class="concept">Concept mockup by <a href="https://harrisonkeen.tech/websites/" rel="noopener">HK websites</a> · not the official site of <Business></p>
   ```
   Plus the AI-samples line from **Images** when any generated image is used.

**Images.** Visuals sell the site: aim for a real photo or a generated image in the hero and in most
sections. Work in this order:

1. **Their own images.** Download the best photos the business itself has posted: its old website,
   its own social posts, owner-uploaded photos on its listing, and its logo. Not customer review
   photos (those belong to the customers). Pick sharp, well-lit shots, ideally 1000px+ wide; skip
   blurry ones, screenshots, images with text overlays and near-duplicates. Photos the business
   posted itself on Instagram can be downloaded when signed in as **Hard rules** allows (never
   photos other accounts posted or tagged). Instagram and Google Maps often block downloads: try,
   and note in the report what you couldn't get.
2. **Generated images for the gaps.** **Their own photo leads.** If they have one sharp photo of their food, work or room, it is the hero, even if it's less
   polished than a generated one. Only generate a hero when they have none, and then only a close-up of a product,
   tool or material. Never generate a room, building, décor, staff or customers for them. If you've seen their real
   tables, cups, walls or equipment, generated images must match those, including marble if that's what they have.
   No good photo and no convincing image: make a hero from type and colour. A bold type hero beats a fake photo.
   Use the **HK image service** first (`images.md` in this
   folder; no key needed). Only if it answers 429 or is unreachable, check which other
   image connector you have (Hugging Face, Canva, OpenRouter, Higgsfield).
   - **Food businesses: show the food.** Generate their actual menu items by name (e.g. "lamb
     shawarma plate with garlic sauce and pickled turnips"), matching their cuisine and the plating,
     crockery and setting you saw in their own posts. Photoreal food photography: natural light, shallow
     depth of field, tabletop or 45° angle. Only dishes their menu, posts or reviews name.
   - **Other businesses:** their kind of work and setting (a finished bathroom for a plumber, a
     styled chair and mirror for a salon, a planted garden bed for a landscaper), plus close-up
     materials and textures in the direction's style.
   - **Backgrounds count.** A blurred shop, window, shelf, market stall or wooden room behind the subject is an invented room. Write
     "plain wall" or "plain surface, nothing behind" in the prompt, and re-roll if a place shows up.
   - **At least one image shows the result the customer pays for** (the finished haircut from behind, the finished bouquet), not only
     tools and textures. If no tool gets it right, use type and colour.
   - Never: their storefront or signage presented as real, faces posing as their staff or customers,
     text, logos or watermarks inside an image.
   - Wide images for desktop; phone backgrounds get their own tall (9:16) generation, never a crop.
3. **No image tool and no photos of theirs:** CSS shapes and gradients (abstract only) plus marked
   placeholders, and say so in the report.

All images: saved under `<slug>/assets/` as WebP (heroes 2048px wide, others ≤ 1600px, ≤ 600 KB for a hero and ≤ 400 KB for the rest, metadata stripped:
re-save with Pillow), referenced by relative path, 12 at most. Name files by where they came from:
`own-*.webp` (theirs) and `gen-*.webp` (generated). If any generated image is on the page, the footer
gets a second line: `Some photos are AI-generated samples, to be replaced with your own.`
The report lists every image with its source URL or the tool and prompt used.

**Placeholders.** Where a photo would go, use a styled block (gradient or pattern in the palette)
with a small visible label: `Photo placeholder: storefront`. Keep them few and deliberate. **Never put "to confirm" on the page.**
It makes the site look unfinished and tells the owner you got something wrong. Doubts go in the lead's `gaps`.

**Craft rules (how HK websites sites are built):**

- Depth on every screen: back, middle, front layers. One element breaks an edge. Backgrounds change
  every section or two; no two same-colour sections touching.
- No hairline or thin italic display fonts. No text under 14px, and body text stays 16px or more. Text contrast is at
  least 4.5:1, or 3:1 for text over 24px. Use lining numerals for phones, prices and hours.
- A fact (year founded, accreditation, rating) appears once, twice at most. The phone number is written at most four times,
  including the menu. Hero and contact get the buttons; sections between them get one button at most.
- No small label above a heading (`ALSO IN THE WINDOW`, `MADE FOR YOU`). The heading says it. No coloured bar down the side of a quote.
- Nothing looks like a button unless it is one: no solid accent-colour tiles for days, no outlined boxes for a list of goods.
- Don't pad. If a line under an item only repeats its name ("Colour: ask about colour when you call"), delete it. Water and pop
  aren't menu highlights.
- Large type with a tight line height needs room for the tails of g, y and f. Never put `overflow:hidden` on it.
- No 01/02/03 numbering unless the order matters. No outlined numbers.
- No live "Open now" line. Show the hours. Write nothing that expires, such as "this year" or "2026 marks".
- Scroll reveals never hide content from a visitor whose script fails, and never delay text by more than 0.6s.
- On phones, a menu or list longer than 8 items gets two columns or tap-to-open groups.
- Any CSS art stays abstract: shapes, gradients, patterns, type. Never draw illustrations,
  scenery or objects in CSS/SVG (it reads as cheap). Small inline SVG icons (phone, pin, clock) are fine.
- Readable type: body ≥ 16px at weight ≥ 400; no hairline or skinny condensed fonts for small text;
  pick a display face with enough weight. Two font families at most.
- The button colour goes only on things you can click (see **Colour points the eye**).
- Motion: animate `transform` and `opacity` only. No `@property` tweens (they snap in Firefox), never
  animate a large blurred or masked layer, and big glows are `radial-gradient`s, not huge blurs.
  `prefers-reduced-motion: reduce` shows every finished state with no motion.
- No sideways scroll anywhere from 320px to 430px wide. Tap targets ≥ 44px.
- No analytics, trackers, third-party scripts, iframes, forms or `http://` URLs.
- Copy sounds like the business (step 2's tone), specific to them, short. No filler like
  "Welcome to our website" or "Quality you can trust".

## 6. Check locally, then publish

```bash
python3 -m http.server 8123 --directory <slug> >/dev/null 2>&1 & SERVER=$!; sleep 1
node .claude/skills/lead-mockup/check.mjs "http://localhost:8123/" /tmp/<slug>-local
```

(Run from the repo root; step 7 shows how to install Playwright. `node_modules/` is gitignored.)
Open every screenshot in that folder, fix what's wrong, then `kill $SERVER`. Run the **Done checklist** below. Then:

```bash
git add <slug>/ $(ls .image-requests/<slug>.json 2>/dev/null)
git -c user.name="Harrison Keen" -c user.email="62984420+Sylennce@users.noreply.github.com" \
  commit -m "Mockup: <Business> (<slug>)"
git push -u origin HEAD
```

If the push is rejected, read the error; don't retry blindly and never force.

## 7. Verify live at phone width

Pages takes 1–3 minutes after the push. Wait until the new build stamp is served (the query string
gets past the CDN cache):

```bash
URL="https://harrisonkeen.github.io/mockups/<slug>/"; STAMP="<the mockup-build value>"
for i in $(seq 1 30); do curl -fsS "$URL?v=$(date +%s)" | grep -q "$STAMP" && echo live && break; sleep 20; done
```

Not live after 10 minutes: read the latest run for your branch (public repo, no token needed):
`curl -s "https://api.github.com/repos/harrisonkeen/mockups/actions/runs?branch=<branch>&per_page=1"`.
If it failed because the branch isn't allowed to deploy to `github-pages`, or the workflow didn't
run at all, use the **Fallback** below.

Once live, check it in a real browser at phone size:

```bash
npm i --no-save playwright@1 >/dev/null 2>&1 && npx playwright install chromium >/dev/null 2>&1 \
  || npx playwright install --with-deps chromium
node .claude/skills/lead-mockup/check.mjs "$URL?v=$(date +%s)" /tmp/<slug>-live
```

`check.mjs` opens the page at 320, 360, 390, 430, 768, 1366, 1440 and 1920 px, scrolls it, uses the phone menu, prints every ERROR and
saves a first-screen and full-page screenshot of each size. **An ERROR means the mockup isn't done.** No errors isn't
enough either: **open every screenshot and look.** Fix, push, re-verify until clean.

**Review it as someone else.** Take a break from the code and look only at the screenshots. Write the three weakest things on
the page and fix them. Then repeat once. If you can't find three, you aren't looking hard enough.
Put all six weaknesses, and what you changed for each, in the report under `Weakest:`. A report without them isn't done, and the
fixes must show up as a new `mockup-build` after the first live one.
Then label the mockup:
- **READY**: no ERRORs, every checklist box passed, and the hero is their real photo, a type hero, or a generated close-up
  that passed all six image questions.
- **NEEDS HARRISON**: also used whenever the only contact is a phone number, or a fact on the page is in doubt. Say exactly what he has to decide, in one line.

Never report a mockup without one of these labels. If research turns up neither good photos nor a strong signature
idea, skip the lead. A weak mockup costs more than a skipped one.

If no browser can be installed (network blocked), do the curl check plus the Done checklist greps,
and say plainly in the report: "Phone check was code-only, not visual."

**Fallback (deploy from branches not working):** open a pull request from your branch to `main`
titled `Mockup: <Business> (<slug>)`, body = the report. Harrison merges it; the push to `main`
deploys. Say in the report that the link goes live only after the merge.

## Done checklist

Every box must pass before you report a mockup as done:

- [ ] Lead not skipped for a reason in step 1; slug passes step 4's check.
- [ ] Every fact on the page traces to a source in your notes. No prices, awards, staff names or
      dates you didn't see; prices match the source exactly.
- [ ] Every quoted review matches the full review word for word (re-open it and compare) and is
      credited as displayed; anything you couldn't verify is an unquoted summary instead.
- [ ] One direction, carried through every section; reason written in two sentences.
- [ ] All required content present, plain headings, hero call to action uses their real
      phone/booking/ordering route.
- [ ] `grep -c 'content="noindex, nofollow"' <slug>/index.html` ≥ 1
- [ ] `grep -c 'Concept mockup by' <slug>/index.html` ≥ 1, and `<title>` ends `· website concept`
- [ ] `grep -nE '<iframe|<form|http://' <slug>/index.html` prints nothing
- [ ] `grep -nE '(src=|url\().?https?:' <slug>/index.html` prints nothing (every image is local, in `assets/`)
- [ ] `ls <slug>/assets/` holds only `own-*.webp`, `gen-*.webp`, `og.jpg` and `icon.png`, within the size limits; no customer photos
- [ ] Hero and most sections carry a real or generated image (food business: real dishes from their menu)
- [ ] Generated images present → the "AI-generated samples" footer line is present
- [ ] `grep -oE 'https://[^"<> )]+' <slug>/index.html | sort -u` lists only Google Fonts, the
      Google Maps directions link, harrisonkeen.tech, the `og:image` address and the business's own public pages
- [ ] `mockup-build` stamp updated for this push
- [ ] Live URL serves the new stamp; phone check done (visual, or reported as code-only)
- [ ] Reduced motion shows finished states (`prefers-reduced-motion` block present)
- [ ] Only files inside `<slug>/`, `.image-requests/<slug>.json` and `.leads/<slug>.sha256` changed in your commit (`git show --stat HEAD`)

From round 2:

- [ ] `check.mjs` prints "No errors found." on the **live** link
- [ ] Every screenshot opened: first screen and full page at every width `check.mjs` saves, plus the open phone menu
- [ ] No blank areas, covered text, cut-off words or awkward line breaks in any of them
- [ ] Hero: their real photo, a type hero, or a generated close-up. The name doesn't cover the subject
- [ ] The owner would recognise their own place in three seconds
- [ ] Signature idea written in one sentence and visible in three sections
- [ ] `compare.mjs` on the **live** link prints "No measured match."
- [ ] Top two things customers praise are above the halfway point, and every service customers confirm is stated plainly
- [ ] `1440-squint.png` opened: on every screen the eye lands on the photo, graphic or button you chose
- [ ] No generated image has a room, shop or street behind the subject
- [ ] Compared with every live mockup: different in four of six, or all six in the same industry
- [ ] All six image questions answered for every generated image, at full size
- [ ] Every photo of a menu or sign zoomed into, and its items and prices used or explained
- [ ] Every fact has a source, conflicts are listed, nothing on the page will expire
- [ ] No thin display type, contrast is at least 4.5:1, each fact appears once or twice
- [ ] Link preview image opened and looks good
- [ ] Unmerged skill changes checked, and new rules applied to other live leads
- [ ] Three weakest things found and fixed, twice
- [ ] Labelled READY or NEEDS HARRISON
- [ ] Lead sent to the Leads tab and the answer was `"ok": true` (step 8)

## 8. Send it to Harrison's Leads tab, then report

Harrison reviews mockups and sends messages from the **Leads** tab of his Reel Autopilot phone app. Every finished mockup
goes there. Write the lead to a file **outside the repo** (it holds contacts and the draft message, and the repo is public):

```json
{
  "slug": "joes-bakery",
  "name": "Joe's Bakery",
  "trade": "Bakery",
  "area": "Commercial Drive",
  "label": "ready",
  "need": null,
  "build": "<the live mockup-build value>",
  "message": "<the draft first message, with the mockup link>",
  "emailSubject": "A website concept for Joe's Bakery",
  "instagram": "joesbakery",
  "facebook": null,
  "email": "hello@joesbakery.ca",
  "phone": "604-555-0100",
  "best": "instagram",
  "why": "No website.",
  "direction": "<the two sentences>",
  "images": "5 theirs (Instagram), 1 generated",
  "gaps": "<what you couldn't confirm>"
}
```

- `label` is `ready` or `needs`. With `needs`, put the one thing he has to decide in `need`.
- Contacts are the business's own public ones. `instagram` is the handle and `facebook` is the page name from its address, never
  links. Leave out what you couldn't confirm. Give at least one, and name the best one in `best`.
- The message is at most 1,000 characters and contains the exact live link.

Only the file's fingerprint is committed. Once the page is live and the lead file is final:

```bash
F=/tmp/<slug>-lead.json; BR=$(git branch --show-current); mkdir -p .leads
python3 -c "import hashlib,sys;print(hashlib.sha256(open(sys.argv[1],'rb').read()).hexdigest())" "$F" > .leads/<slug>.sha256
git add .leads/<slug>.sha256
git -c user.name="Harrison Keen" -c user.email="62984420+Sylennce@users.noreply.github.com" commit -m "Lead: <slug>"
git push -u origin HEAD
curl -sS -X POST -H 'content-type: application/json' --data-binary @"$F" \
  "https://hk-images.keen-ha.workers.dev/duet/lead?branch=$BR&slug=<slug>"
```

`{"ok": true}` means the card is in his app and he has been emailed. Any other answer says what to fix. If you change the
file, hash, commit, push and send it again. If it says he already marked the lead sent or skipped, leave it alone.

**When he pastes notes on a mockup:** fix them, check the other live leads for the same fault, run steps 6 and 7 again with a new
`mockup-build`, then send the lead again. His card comes back by itself. If he edited the message, his version is kept.

Then report here:

One block per lead, in this order:

```
<Business>: <live link>
Label: READY | NEEDS HARRISON (<what he has to decide>)
Leads tab: sent | failed (<the error>)
Priority: 1 (no website) | 2 (weak site: <why weak>)
Direction: <name>. <Sentence one.> <Sentence two.>
Check: no errors, all screenshots opened | code-only (why)
Compare: no match, both pictures opened | <what matches and why it stays>
Weakest: <six things you found, and the fix for each>
Loved for: <top three, with the number of reviews for each>
Eye: <for each section, what the visitor looks at first, checked against 1440-squint.png>
Images: <n> theirs (sources) · <n> generated with <tool/model> | CSS only (no photos, no image tool)
Prices: shown, from <source, date seen> | none published
Built from: <source URLs, one per line>
Couldn't confirm: <hours / services / colours / anything left as a placeholder or left out>
Send via: <the business's own public channel: IG DM @handle / listed email / Facebook page>

Draft first message (not sent):
<message>
```

Skipped leads: `SKIPPED <Business>: <reason>. Found: <what you did find>.`

### The first message, in Harrison's voice

- The mockup link is in the **first sentence**.
- 3–4 short sentences, under 70 words. Plain and friendly, like a person, not a pitch. At most one
  exclamation mark, no emojis, no hype words ("stunning", "elevate", "game-changer").
- Who he is: Harrison, makes websites for small businesses (add "in Vancouver" only for a Greater
  Vancouver lead). Say it was built from their public listing and reviews and is easy to change.
- **One detail only they would recognise**, from their reviews or their place ("a few of your reviews mention the salted cod").
  If the message still works with another business's name in it, rewrite it.
- The sentence after the link starts on a new line.
- **Phone-only leads:** label `needs`, with `need` = "Phone only: walk in or call." A shop phone is usually a landline, so a text may
  never arrive. Write the message so it can be texted or emailed after he has talked to them: "Hi, it's Harrison, here's the
  website idea I mentioned: <link>".
- No price, no quote, no deadline, no pressure. Say "website" and "link" (or "URL"), never "domain".
- Priority 2 leads: never knock their current site; say it's a fresh take.
- Address the business, or the owner only if a public source names them as the owner.
- Ends with an easy question or "feel free to ask".

Example (priority 1):

> Hi Corner Loaf! I made a concept website for you: https://harrisonkeen.github.io/mockups/corner-loaf/
> I'm Harrison, I build websites for small businesses in Vancouver. I noticed you don't have a site
> yet, so I put this together from your Google listing and reviews. It's free to look at and easy to
> change. If you've got any questions, feel free to ask.

**Never send it to the business.** It goes in the lead file and the report. Harrison sends it.

## Retiring a mockup

When Harrison says a lead passed or said no: delete `<slug>/`, `.image-requests/<slug>.json` and `.leads/<slug>.sha256` on your branch, commit
`Retire mockup: <slug>`, push. Any other branch still holding that slug will keep it live, so check
every branch (step 4's loop) and tell him which branches still carry it, since you can't push to
those. Once no branch has it, the next deploy removes the page.

## Common mistakes

| Mistake | Fix |
|---|---|
| Hours or prices "filled in" to look complete | Only what they publish, copied exactly |
| A quote reworded, or taken from a search snippet | Exact words from the full review, or an unquoted summary |
| Their photo hotlinked, or a customer's photo used | Download their own posts into assets/; generate the rest |
| Generic stock-looking food | Generate their actual dishes by name, styled like their own posts |
| Same template look for every lead | Re-read step 3; one committed direction per business |
| Reporting "live" from the push alone | Wait for the build stamp, then the phone check |
| Notes or sources committed to the public repo | Report only |
| Anything about another lead in this lead's card | One card, one business |
| Draft message buries the link | Link in the first sentence |
