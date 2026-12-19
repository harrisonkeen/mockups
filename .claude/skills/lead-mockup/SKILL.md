---
name: lead-mockup
description: Use when given a small-business lead (name, what they do, area, Google Maps listing, socials or old site) to turn into a free one-page website mockup for HK websites, published to GitHub Pages with a shareable link and a draft first message for Harrison to send himself. Also covers batches of leads, skipping thin leads, and retiring a mockup. Never contacts the business.
---

# Lead → mockup (HK websites)

For each lead: research public info, choose one design direction, build one polished single-page
concept site, publish it at `https://harrisonkeen.github.io/mockups/<slug>/`, check it live at
phone width, and report the link plus a draft first message. **Harrison reviews everything and
sends the first message himself.**

**Before every build, read `review-round-1.md` in this folder** (Harrison's review of the first
mockup). Where it and this file disagree, it wins, and its checklist items join the Done checklist.

## Hard rules

- **Never contact the business.** No messages, emails, calls, form submissions, reviews, follows, likes
  or comments. No signing in anywhere, except Instagram: with Harrison's own account, signed in only
  through the app's secure sign-in form (never type or see his password), and only to read. Never
  like, follow, comment, DM or save while signed in. Reading is the whole interaction.
- **Public info only, nothing invented.** No prices, awards, staff or owner names, "since 19xx",
  certifications, menu items, service areas or guarantees unless a public source shows them. If
  something is unconfirmed, leave it out or use a marked placeholder. Never estimate a price.
- **Images: theirs first, then generated, never hotlinked** (see **Images**). Their own photos
  and logo are fine; photos posted by customers or anyone else are not. Never draw art yourself in
  CSS/SVG: it looks cheap.
- **Push only your own working branch** (`claude/...`). Never push to `main`, never force-push,
  never edit or delete another slug's folder.
- **The repo is public.** Nothing goes in it except the mockup folders and image request files
  (`.image-requests/<slug>.json`, see `images.md`). Research notes, sources
  and the draft message go in the report, never in a file.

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
| Hours | Only from a listing or their own page. Conflicting sources → note both, show neither as fact. |
| Address or service area | Exactly as listed. Mobile/trade businesses: service area only. |
| Phone, public email, socials | Business contact only, as publicly listed. Never a staff member's personal number. |
| Tone | How they talk: casual, family, premium, technical, playful. Quote 2–3 of their own phrases. |
| Brand colours | From signage, logo, old site CSS or a consistent social look. Give hex values and where you saw them. None visible → say so; the direction picks the palette. |
| Review themes | 2 or 3 things customers repeatedly mention (e.g. "fast call-outs", "the sourdough", "kind with nervous kids"). Note rating + review count + date only if you saw them. |
| Review quotes | For each theme, one short review that says it well: the **exact** words as shown on the full review, the reviewer's name exactly as displayed, the platform, the review URL. Search snippets don't count (they're cut off and sometimes mixed up between reviews). |
| Their photos | Best 8–15 images the business posted itself (site, own socials, owner listing photos), with URLs. Food: which dishes they show. |
| Gaps | Everything you looked for and couldn't confirm. |

## 3. Pick one design direction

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
<script>
  (() => { if (!matchMedia('(pointer: coarse)').matches) return;
    const r = document.documentElement; let w = 0;
    const pin = () => { if (innerWidth === w) return; w = innerWidth; r.style.setProperty('--screen', innerHeight + 'px'); };
    pin(); addEventListener('resize', pin); })();
</script>
```

Update `mockup-build` on every push: step 7 uses it to prove the new version is live.

**Sections, in this order, with plain headings** (say what the section is: "Services", "Menu",
"Hours & location". No wordplay headings, no subtitles under headings):

0. **Sticky top menu** (every mockup, Harrison's rule): a `<nav class="nav" aria-label="Main">`
   before the hero, `position:sticky; top:0`, solid or near-solid background in the direction's
   colours, height in a `--nav-h` variable (about 64px desktop, 56–60px phone). Business name on the
   left, one link per section (`#about`, `#menu` or `#services`, `#reviews`, `#hours`, `#contact`)
   and the main call to action as a small button on the right (a `tel:` call button for most
   leads). On desktop these are plain links, no JS.
   **On phones the menu never scrolls sideways** (Harrison's rule, Dec 19): never a horizontally
   scrolling row of links. Show the business name, a 44px round call icon with an `aria-label`,
   and a 44px **Menu** button (`aria-expanded`, `aria-controls`) that opens a full-width panel
   under the bar with one stacked link per section, each at least 48px tall. A few lines of inline
   JS toggle it, swap the label to Close, and close it when a link is tapped, on Escape, and when
   the screen widens past the phone breakpoint. Nothing in the bar may overflow at 320px.
   Give `[id]{scroll-margin-top:calc(var(--nav-h) + 8px)}` so anchors land below the bar, use
   `overflow-x:clip` (not `hidden`) on `body` so sticky keeps working, and offset any other sticky
   element by `--nav-h`. Check it at phone width: tap two links and confirm the bar stays pinned
   and the section heading isn't hidden under it.
1. **Hero**: business name readable within a second, one line on what they do and where, and a clear
   call to action that matches how they actually take customers: *Call now* (`tel:`), *Book*,
   *Order*, *Get directions*. One secondary link at most. Height
   `calc(var(--screen, 100svh) - var(--nav-h))` so hero plus menu bar fill the first screen, phone
   min-height ≤ 520px. The wow lands on load: one foreground thing moves (a shape assembling, light
   sweeping, a pattern drawing in). Never `vh`/`svh` elsewhere in or around the hero.
2. **About**: 2–4 sentences from what they say about themselves and what reviews confirm. No invented history.
3. **Services or menu highlights**: 4–8 items as cards or a menu board, depth not a flat grid. Show
   their published prices where they have them (exactly as published, with a small "Prices as listed
   <Month YYYY>" line). Where they publish none, show none: never "from $X" or a guess.
4. **What customers say**: 2–3 real review quotes, one per theme. In quotation marks only when the
   words are **exactly** the reviewer's: trim with "…" but never reword, merge two reviews or fix
   spelling. Credit them as displayed ("Priya S., Google review"). If you couldn't read a full review
   for a theme, write that theme as a plain summary with no quotation marks or name ("Customers keep
   mentioning how fast they turn up"). Rating + count + "as of <Month YYYY>" only if you saw it.
5. **Hours & location**: confirmed hours as a table (today's row highlighted with a few lines of
   JS); address; a *Get directions* link to
   `https://www.google.com/maps/search/?api=1&query=<url-encoded name + address>`. No map iframe.
6. **Contact**: tap-to-call, public email, social links. Buttons and links only, **no form**.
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
2. **Generated images for the gaps.** Use the **HK image service** first (`images.md` in this
   folder; no key needed). Only if it answers 429 or is unreachable, check which other
   image connector you have (Hugging Face, Canva, OpenRouter, Higgsfield).
   - **Food businesses: show the food.** Generate their actual menu items by name (e.g. "lamb
     shawarma plate with garlic sauce and pickled turnips"), matching their cuisine and the plating,
     crockery and setting you saw in their own posts. Photoreal food photography: natural light, shallow
     depth of field, tabletop or 45° angle. The hero gets their signature dish.
   - **Other businesses:** their kind of work and setting (a finished bathroom for a plumber, a
     styled chair and mirror for a salon, a planted garden bed for a landscaper), plus atmosphere,
     textures and backgrounds in the direction's style.
   - Never: their storefront or signage presented as real, faces posing as their staff or customers,
     text, logos or watermarks inside an image.
   - Wide images for desktop; phone backgrounds get their own tall (9:16) generation, never a crop.
3. **No image tool and no photos of theirs:** CSS shapes and gradients (abstract only) plus marked
   placeholders, and say so in the report.

All images: saved under `<slug>/assets/` as WebP (≤ 1600px wide, ≤ 400 KB each, metadata stripped:
re-save with Pillow), referenced by relative path, 12 at most. Name files by where they came from:
`own-*.webp` (theirs) and `gen-*.webp` (generated). If any generated image is on the page, the footer
gets a second line: `Some photos are AI-generated samples, to be replaced with your own.`
The report lists every image with its source URL or the tool and prompt used.

**Placeholders.** Where a photo would go, use a styled block (gradient or pattern in the palette)
with a small visible label: `Photo placeholder: storefront`. Text you couldn't confirm (e.g. hours)
gets a dashed-outline note: `Hours to confirm`. Keep placeholders few and deliberate.

**Craft rules (how HK websites sites are built):**

- Depth on every screen: back, middle, front layers. One element breaks an edge. Backgrounds change
  every section or two; no two same-colour sections touching.
- Any CSS art stays abstract: shapes, gradients, patterns, type. Never draw illustrations,
  scenery or objects in CSS/SVG (it reads as cheap). Small inline SVG icons (phone, pin, clock) are fine.
- Readable type: body ≥ 16px at weight ≥ 400; no hairline or skinny condensed fonts for small text;
  pick a display face with enough weight. Two font families at most.
- Full-strength accent colour only on things you can click.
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
node .claude/skills/lead-mockup/check.mjs "http://localhost:8123/" /tmp/<slug>-local.png
```

(Run from the repo root; step 7 shows how to install Playwright. `node_modules/` is gitignored.)
Look at the screenshot, fix what's wrong, then `kill $SERVER`. Run the **Done checklist** below. Then:

```bash
git add <slug>/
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
node .claude/skills/lead-mockup/check.mjs "$URL?v=$(date +%s)" /tmp/<slug>-390.png
```

`check.mjs` loads the page at 390×844 (iPhone-sized), prints JSON (sideways overflow, noindex, concept
line, console errors) and saves a full-page screenshot. **Open the screenshot and look at it**:
hero fits and its call to action is visible without scrolling, no text over text, nothing cut off,
sections read in order, footer line visible. Fix, push, re-verify until clean.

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
- [ ] All six sections present in order, plain headings, hero call to action uses their real
      phone/booking/ordering route.
- [ ] Sticky top menu present (`grep -c 'class="nav"' <slug>/index.html` ≥ 1), links reach every
      section, stays pinned and clears headings at phone width.
- [ ] Phone menu doesn't scroll sideways: `grep -nE 'overflow-x: *(auto|scroll)' <slug>/index.html`
      prints nothing, and at phone width the Menu button opens the panel, a tapped link closes it and
      lands below the bar.
- [ ] `grep -c 'content="noindex, nofollow"' <slug>/index.html` ≥ 1
- [ ] `grep -c 'Concept mockup by' <slug>/index.html` ≥ 1, and `<title>` ends `· website concept`
- [ ] `grep -nE '<iframe|<form|http://' <slug>/index.html` prints nothing
- [ ] `grep -nE '(src=|url\().?https?:' <slug>/index.html` prints nothing (every image is local, in `assets/`)
- [ ] `ls <slug>/assets/` holds only `own-*.webp` / `gen-*.webp`, each ≤ 400 KB; no customer photos
- [ ] Hero and most sections carry a real or generated image (food business: real dishes from their menu)
- [ ] Generated images present → the "AI-generated samples" footer line is present
- [ ] `grep -oE 'https://[^"<> )]+' <slug>/index.html | sort -u` lists only Google Fonts, the
      Google Maps directions link, harrisonkeen.tech and the business's own public pages
- [ ] `mockup-build` stamp updated for this push
- [ ] Live URL serves the new stamp; phone check done (visual, or reported as code-only)
- [ ] No sideways scroll at 390px (`scrollWidth` = `innerWidth` in check.mjs output); no console errors
- [ ] Reduced motion shows finished states (`prefers-reduced-motion` block present)
- [ ] Only files inside `<slug>/` and `.image-requests/<slug>.json` changed in your commit (`git show --stat HEAD`)

## 8. Report

One block per lead, in this order:

```
<Business> — <live link>
Priority: 1 (no website) | 2 (weak site: <why weak>)
Direction: <name>. <Sentence one.> <Sentence two.>
Phone check: visual at 390px ✓ | code-only (why)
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
- No price, no deadline, no pressure. Say "website" and "link" (or "URL"), never "domain".
- Priority 2 leads: never knock their current site; say it's a fresh take.
- Address the business, or the owner only if a public source names them as the owner.
- Ends with an easy question or "feel free to ask".

Example (priority 1):

> Hi Corner Loaf! I made a concept website for you: https://harrisonkeen.github.io/mockups/corner-loaf/
> I'm Harrison, I build websites for small businesses in Vancouver. I noticed you don't have a site
> yet, so I put this together from your Google listing and reviews. It's free to look at and easy to
> change. If you've got any questions, feel free to ask.

**Never send it.** It goes in the report for Harrison to review and send.

## Retiring a mockup

When Harrison says a lead passed or said no: delete `<slug>/` and `.image-requests/<slug>.json` on your branch, commit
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
| Draft message buries the link | Link in the first sentence |
