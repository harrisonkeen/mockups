# Lead mockups: review of round 1 (Giancarlo's Italian Cafe)

Read this before every build, along with SKILL.md. Where they disagree, `review-round-2.md` and SKILL.md win
(they were updated later). The examples below were for Giancarlo's only: don't reuse them as parts.

Harrison reviewed `giancarlo-cafe` (2026-12-16). The facts and the rules were handled well. The
visuals and the layout are why it would not sell. The test for every mockup is this: **the owner
opens the link and thinks "that's my café" within three seconds.** A page that could belong to
any café on earth fails that test, even if every box on the Done checklist is ticked.

## What to keep doing

- Facts are traceable: phone, address, Instagram handle, directions link, rating with a date.
- The hero CTA matches how they actually work ("Call ahead", a real `tel:` link).
- The About copy is specific to them: brother and sister, regulars by name, chairs out front,
  the game on the big screens. This is the strongest part of the page. Write all copy like this.
- The legal lines (noindex, concept footer, AI-samples line), no sideways scroll, today's row in the hours.

## Mistakes to fix (in order of how much they cost the sale)

### 1. The photos look like stock, and they say nothing about this café
All five images are the same white marble table by the same window with the same white crockery.
Together they read as one AI stock set. Nothing in them is Giancarlo's: not their counter, cups,
awning, street or screens.
- Every generated image gets its **own setting, surface, angle and light**. Never default to
  "white marble table, window light". Write the setting from what you learned in research and match
  what their own photos show, including marble if that's what they have. Never invent
  their interior and pass it off as theirs.
- Change the lens and angle across the set: one overhead, one 45°, one close-up, one wide.
- Before you place the set, put all the images side by side. If two could swap places without
  anyone noticing, regenerate one.

### 2. Each image was used two or three times
Four images filled nine slots. The coffee is in the hero and the menu, the sandwich is in About
and the menu, the soup is in About and the menu, and the tall coffee is in Hours. **One image, one
place, once per page.** If you run short, use fewer image slots (see 5), not repeats.

### 3. The dishes were guessed
Nobody could tell where "eggs & bacon", "homemade soups" or "iced coffee" came from. Every dish
on the page now needs a source tier, and you write it in the report:
| Tier | Source | What you may show |
|---|---|---|
| A | Their own menu, sign, post or caption names it | The dish by name, with a generated photo |
| B | A review names that specific dish | The dish by name, with a generated photo |
| C | Only the cuisine is known ("Italian café") | No named dish. Show atmosphere instead: crema close-up, beans, a sidewalk table |
| D | Nothing found | Leave it out |

In the report, each menu item gets a line: `Breakfast sandwich (B: John Pozer's Google review)`.
Never generate a plated dish that is tier C or D.

### 4. The images were too small and too compressed
They were 1024 px wide at 26–48 KB, stretched across a 1440 px hero on retina screens, so they
look soft. Generate at the model's largest size. Hero: 2048×1152 for desktop
and 1152×2048 for phone, both WebP at quality 85–90 (up to ~600 KB is fine). Other images: 1536 px,
quality 85. Their own photos: the full size they posted, never enlarged. A photo under 100 KB is almost always over-compressed. Re-encode it.

### 5. Theme colours on a generic stack
The layout is hero → split About → 3-column cards → 3 quote cards → split Hours → contact band.
That is the default template with blue paint on it. SKILL.md step 3 says one bold direction
carried through every section. For this café that would look like:
- **Menu as a menu board.** A big typographic board (the café's own colours, real ruled lines,
  item names in the display face) rather than six image cards. One or two dish photos overlap its
  edges. Items without a photo just sit on the board.
- **Never an empty image card.** The two striped "Sandwiches" and "Iced coffee" cards looked
  broken. If an item has no image, it goes in a list or on the board, never in a card shaped for one.
- **Reviews with depth:** quotes overlapping a real or atmospheric photo, at different sizes,
  not three equal boxes.
- **Hours as a statement:** when every day is the same, write one line, "Open every day,
  7:30 AM – 3 PM", set large. A seven-row table of identical rows wastes a screen.

### 6. Code-drawn objects and hero clutter
- The scalloped CSS awning is an object drawn in CSS. Harrison's rule is no CSS/SVG drawings of
  real things, because they look cheap. If they have an awning, use their photo of it. If not, leave it out.
- No eyebrow pill above the name ("ITALIAN CAFÉ · COMMERCIAL DRIVE"). The hero is a title card,
  not an ad. The lede line already says what and where.
- The orange apostrophe in "Giancarlo's" looks like a typo. Never colour a single glyph.
- The wow on load must come from something real: their photo with a slow push-in, steam over a
  real cup, the name settling in. Not a decorative light sweep.

### 7. Repetition and filler
- The "4.7 from 124 Google reviews" line appeared twice (About and Reviews). Show it once.
- "Full menu and prices to confirm" in a dashed box reads as unfinished. Use one quiet line in
  the body font instead: "Menu highlights. Full menu coming soon." The report covers the rest.
- On phones, the Hours section ended with a full-screen stock latte under the directions button,
  which is a whole scroll of nothing. On phones, drop any decorative image that carries no information.
- Pick review quotes from presentable names. "Phat Boy" is a real name as displayed, but on a
  business's homepage it looks like a joke. Choose another review for that theme.

### 8. The check only looked at the phone
check.mjs takes a 390 px screenshot only. Also take a 1440×900 desktop screenshot, open **both**,
and do the three-second owner test on each before you report.

## Getting images (the hard part)

You cannot use Gemini in a browser, and Claude-drawn art is banned. In order:

1. **Their own photos, first and always.** These sell better than anything generated, because
   the owner recognises them. Try every route: Instagram signed in as Harrison (read-only, per
   SKILL.md), their Facebook page photos, their old site, and listing photos uploaded by the
   business itself (Yelp shows "From the business"). In the report, list every route you tried
   and what blocked it. Giancarlo's has @giancarloscafe, yet zero of their own photos were used,
   and the report has to say why.
2. **The HK image service**: Harrison's Cloudflare Worker, running FLUX.2 on his free daily
   allowance (about 5 mockups' worth a day). **Read `images.md` in this folder for how to call it,
   the budget, and the image checks.** It needs no key: you commit your prompts and it reads them
   from your branch.
3. **Any image connector you have** (Hugging Face, Canva once `media.canva.com` is allowed). Check
   the remaining quota first, and spend it on the hero and the tier A/B dishes only.
4. **Nothing left:** don't fill the page with a weak lookalike set. Build a design that works on
   type, colour and their real details, leave a few labelled photo placeholders, and add an
   **Image pass needed** block to the report: one ready-to-paste prompt per slot, with the size
   and filename (`gen-hero.webp`, 2048×1152). Harrison generates these with Gemini on his Mac, and
   only for the leads he decides to send.

Prompt template for food (fill every bracket, and vary them across the set):
`Photograph of [dish exactly as named] at a [their kind of place, area], on [surface], [crockery].
[Angle/lens: overhead | 45° 50mm | close-up 100mm macro], [light: morning window | warm tungsten |
overcast patio]. Natural, unstyled, real café photography, shallow depth of field. No people, no
text, no logos, not an illustration.`

## Phone menu (Harrison, Dec 19, from the Café Calabria review)

The sticky top menu stays, but **on phones it never scrolls sideways.** A row of links you have to
swipe is out, even if it fits on a wide phone. Where SKILL.md says to keep the phone links on one
horizontally scrollable row, or says "no hamburger, no JS", this wins:
- The phone bar shows the business name, a 44px round call icon with an `aria-label`, and a 44px
  **Menu** button (`aria-expanded`, `aria-controls`).
- The button opens a full-width panel under the bar with one stacked link per section, each at
  least 48px tall, styled in the site's own direction.
- A few lines of inline JS toggle it, swap the label to Close, and close it when a link is tapped,
  on Escape, and when the screen widens past the phone breakpoint. Desktop keeps plain links.
- Nothing in the bar overflows at 320px.

## Before you report: add these to the Done checklist

- [ ] Three-second owner test passed on both the desktop and phone screenshots
- [ ] No image file used in more than one place (`grep -o 'assets/[^"]*' index.html | sort | uniq -d` prints nothing)
- [ ] Every dish shown is tier A or B, and the report lists its source
- [ ] The generated set varies in setting, angle and light; nothing defaults to marble and a window
- [ ] Generated hero ≥ 2000 px wide, other generated images ≥ 1400 px, none under 100 KB unless very small on the page
- [ ] No CSS/SVG drawing of an object, no eyebrow pill, no single-glyph colour
- [ ] No empty image cards; each stat (rating, hours) appears once
- [ ] Their own photos: routes tried and results are in the report
- [ ] Phone menu doesn't scroll sideways (`grep -nE 'overflow-x: *(auto|scroll)' index.html` prints
      nothing); at phone width the Menu button opens the panel, and a tapped link closes it and lands
      below the bar
