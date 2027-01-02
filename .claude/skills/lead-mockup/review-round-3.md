# Lead mockups: review of round 3 (the unattended test)

To the Claude that builds these mockups. Read this with SKILL.md before every build. Where it disagrees with rounds 1 or 2, this file wins.

Reviewed 2027-01-02, live, at 320 to 1920 px wide: `heathers-hair-design`, `cafe-algarve`, `blossom-market`. Every quote, rating,
phone number, address and set of hours was checked against Google Maps. The Leads cards were read too. This repo is public, so card
contents and draft wording aren't repeated here.

## 1. Verdict

**No. Don't run this on a schedule yet.** None of the three was ready to send, and all three were labelled READY.

- Your **facts are reliable**. All nine review quotes match word for word. Ratings, hours, phones and addresses match Google.
- Your **first screens are much better**. Each one looks like that shop's sign, at once. Keep that.
- Your **judgement of your own work is not reliable**. You passed fake-looking photos, two review layouts you'd been told not to repeat
  or had just used elsewhere, and an unfinished note on a live page. That is the part a schedule depends on.

What has to change first:
1. Use the new `check.mjs` and `compare.mjs`. The old checker found nothing real on these pages. The new one finds 17 problems.
2. Rework these three and get each to zero errors in both scripts.
3. Build three more, one at a time, under the new rules. If Harrison would send all three with no more than small notes, turn the schedule on.
4. Scheduled runs take only leads Harrison can message. All three of these have only a phone number, so he has nowhere to send the link.

## 2. Rules broken or half followed, most important first

### 2.0 Colour everywhere, pointing nowhere (Harrison's main note)
Harrison looked at all three himself, and this was his main thought. The amount of colour isn't the problem. You can't tell where you're
meant to look. Strong colour should be chosen on purpose, to pull the eye to photos, graphics and buttons. Blur each page and see:
- **Algarve:** the button red is also on 13 things nobody can click: the hero band, every heading bar, the review topics, the day tiles
  and the footer. "Get directions" is one of the quietest red things on the page.
- **Blossom:** about a quarter of the page is strong colour, before counting photos. The yellow hero competes with the bouquet, and the
  brightest thing lower down is a quote card. The goods tiles shout and do nothing. The button red is also used for script lines and small labels.
- **Heather's:** the glowing words "Drop-ins", "Trust" and "Friendly" are brighter than any button near them, and the phone number glows
  louder than the button under it.

SKILL.md already said to keep the full-strength accent for things people can click, so this was a broken rule. The first version of this
review missed it.
**Fix:** the **Colour points the eye** steps in SKILL.md.

### 2.1 "Would someone who does this job laugh?" Yes, on all three
- **Heather's, hair close-up:** it looks like the end of a broom. This is the only picture of hair on a hair salon's site.
- **Heather's, colour bowl:** it looks like chocolate icing with a pastry brush in it.
- **Blossom, orchid:** a straight, jointed stem like bamboo, blooms stuck on sideways at the tip, and leaves from a different plant.
  A florist sees this immediately.
- **Blossom, buckets:** roses and gerberas share one bucket of dark water, and a large yellow bloom floats beside the bucket.
- **Algarve, sausages:** the morcela looks like charcoal or rubber. The chouriço looks like a ring of raw salami.
- **Algarve, pie:** the filling is dark purple, so it reads as cherry or berry. The page says rhubarb and strawberry.

**Fix:** re-roll or change the subject. The natas and the hero bouquet are good: one clear subject, plain wall behind.

### 2.2 Invented rooms (SKILL.md, Images: "Never generate a room")
The pie sits in a black-framed café, the sausages in a shop with shelves, the buckets in an outdoor market, the white bouquet in a wooden
room. None of these is theirs. Blurring it doesn't help. **Fix:** plain wall or plain surface behind every subject.

### 2.3 They are drifting back to one template (round 2, 2.7)
- **Blossom's reviews** are one big quote on the left and two small ones with a coloured left bar on the right. Round 2 named that exact
  block as the thing to stop copying.
- **Heather's and Algarve have the same review section:** ruled rows, a big word on the left, the quote on the right. They were built at
  the same time, so neither was compared with the other.
- **Blossom, Algarve and Giancarlo's have the same hero:** name on the left, one line, two buttons, photo on the right. Blossom and
  Giancarlo's even share the script line under bold capitals. Two cafés must differ in all six things, and Algarve and Giancarlo's don't.
- **Algarve's font (wide Archivo) is Hi-Light's font.**
- All three directions are the same sentence: "the page is their shop sign". It worked once each. It's now a formula.

**Distinct and premium?** Algarve: the best of the three, distinct in colour, ordinary below the fold. Heather's: distinct hero, not
premium, and generic after the first screen. Blossom: true to the sign, but it reads as a grocery flyer more than a florist.

### 2.4 The pages don't say what customers love
You had the reviews open and used them only for quotes.
- **Blossom:** customers confirm they deliver and take orders by phone, and Google lists delivery. The page says "Call and ask about
  delivery". Reviews also praise the tropical house plants, which get one small card with the fake orchid.
- **Algarve:** several reviews single out the salted cod, and one calls this the best place in Vancouver to buy it. It's one word in a list. The other theme is a neighbourhood meeting place where people chat in Portuguese. The page never mentions it.
- **Heather's:** several customers rave about the colour work. The page says "Ask about colour when you call."

**Fix:** the top two things people praise get their own space in the top half of the page.

### 2.5 Wrong order (round 2: "lead with the strongest real material")
Heather's shows threading, waxing and laser hair removal before haircuts. It's a hair salon. Hair goes first.

### 2.6 The page tells the owner you weren't sure
Blossom shows "Hours to confirm" in a dashed box directly under the hours. SKILL.md was contradictory here, and that's now fixed:
doubts go in the lead card, never on the page.

### 2.7 Phone heroes (SKILL.md, Images: "their own tall generation, never a crop")
- **Algarve** crops the desktop photo on phones. A tall one was in the request file but isn't on the page.
- **Blossom** generated its phone picture wide (1536×1024) and crops it to fit.
- **Algarve's desktop hero** is 1536×864, not 2048×1152, so it's soft on a sharp screen.

### 2.8 Visible layout faults
- **Algarve, menu bar:** the bottoms of the "f" and "g" are sliced off the name, on nearly every screen size. It's their name.
- **Heather's, desktop:** the hours card should overlap the hero, as it does on phones. It starts about 20 px below it, so it looks like a mistake.
- **Heather's, name:** the card says their sign is script, but the lettering is a round 1970s disco font. The "arch" is three straight
  words tilted at different angles.
- **Phone links too small to tap:** Algarve's number is 21 px tall and Blossom's is 31 px. The minimum is 44.

### 2.9 Padding, labels and fake buttons
- Small labels above headings: "ALSO IN THE WINDOW", "MAKE YOUR OWN", "READY TO GO", "MADE FOR YOU", "TO KEEP". The last four repeat
  the headings beneath them.
- Algarve lists water and pop as menu highlights, mentions the natas in four sections, and says "Prices are on the board by the
  espresso machine", which helps nobody reading a website. Its phone menu also has a "Top" link nobody needs.
- Algarve's solid red day tiles and Blossom's outlined boxes ("SNACKS", "NEWSPAPERS") look like buttons and do nothing.
- Heather's writes its phone number five times and has three "Get directions" buttons.

### 2.10 "Three weakest things, twice" left no trace
Heather's has one published version, and the lead was sent 85 seconds after that commit. If you did the review, nothing shows it.
From now on the six weaknesses and their fixes go in the report.

### 2.11 The draft messages
- All three are nearly the same message with the name swapped. None mentions anything only that owner would recognise.
- All three are written as DMs to businesses with only a phone number. That should have been NEEDS HARRISON.
- One offers to send a quote. Leave that out. It also drops the easy closing question.
- Two run straight on from the link with no line break.
- One card's notes include details about a different lead. One card, one business.
- Good: the link comes first, they're short, and the tone is plain and friendly.

## 3. What to keep

- Real sign colours in the hero, used big once, and Heather's neon flicker on load.
- The Menu button, sticky bar and 320 px layouts. No sideways scroll anywhere.
- Light pages: 460 to 800 KB on first load.
- Link preview images and icons. All three look good.
- Plain copy such as "Look for the red neon in the window."

## 4. New or changed rules (exact wording)

*All of these are now in SKILL.md and images.md. They stay here as the record of what changed.*

**Colour**
> **Colour points the eye (Harrison, 2027-01-02).** Lots of colour is fine. Colour with no purpose isn't. Before you write any CSS:
> 1. For each screen, write down the **one thing** the visitor should look at first (a photo, a graphic, the button), then the second.
> 2. Split the palette roughly 60-30-10: 60% a calm base, 30% structure (text, bands, cards), 10% accent.
> 3. Keep one colour for the button and use it on **nothing that can't be clicked**: no headings, labels, day tiles, lines or footers. If
>    their sign colour fills large areas, the button gets a different colour of theirs, or a dark or white one that stands out against it.
> 4. Their sign colour goes big **once**, normally in the hero. Below that it drops to small touches on a calm base, so photos stand out.
> 5. Two strong colours never compete on one screen. If everything is bright, nothing is.
>
> Then open `1440-squint.png`, the blurred page `check.mjs` saves. On each screen the first thing you notice must be the thing you wrote
> down in step 1. If it's a heading bar, a tile or an empty band, turn that down. Put the list in the report under `Eye:`.

**Skip rule**
> **Scheduled runs only:** it has no Instagram, Facebook page or public email. Harrison can't send a link to a shop that only has a phone
> number. List it in the report as `PHONE ONLY` and build it only when he asks.

**Research**
> Read **at least 20 full reviews**, or all of them if there are fewer. Count what comes up, and write down the top three with the number
> of reviews for each. Note anything customers confirm that the listing doesn't say (delivery, phone orders, same-day visits).
>
> Conflicting hours: use the business's own page or sign; if it has none, use Google's. Put the conflict in the lead's `gaps`, never on
> the page. Nothing found: write "Call for hours".

**Design**
> **Build a batch one at a time**, and compare each page with the ones before it. Parallel builds can't see each other.
>
> **Used up, don't build these again:** name and two buttons on the left with a photo on the right; a big word on the left with its quote
> on the right, in ruled rows; one big quote beside two small ones; a centred phone number with two buttons under it.
>
> **Copying their shop sign is a starting point, not a whole direction.** It gives you colours and lettering. The layout still needs its own
> idea, one that comes from what customers love about the place. If their sign is script, the lettering is script.

**Content**
> **Sell what customers praise.** The top two things get their own space above the halfway point of the page. What the business is named for
> comes before its extras: a hair salon shows hair before waxing. If customers confirm a service, state it plainly ("They deliver, and take
> orders by phone"), never "call and ask about it".
>
> **Never put "to confirm" on the page.**

**Images**
> **Backgrounds count.** A blurred shop, window, shelf, market stall or wooden room behind the subject is an invented room. Write "plain
> wall" or "plain surface, nothing behind" in the prompt, and re-roll if a place shows up.
>
> **At least one image shows the result the customer pays for**, not only tools and textures. If no tool gets it right, use type and colour.
>
> Two more questions for every image: 5. Is anything behind the subject? 6. Shown small, does it look like something else? Write all six
> answers in the report, one line per image.

**Craft**
> The phone number is written at most four times, including the menu. Hero and contact get the buttons; sections between them get one at most.
> No small label above a heading. No coloured bar down the side of a quote. Nothing looks like a button unless it is one. Don't pad.
> Large type with a tight line height never gets `overflow:hidden`.

**Message**
> **One detail only they would recognise**, from their reviews or their place. If the message still works with another business's name in
> it, rewrite it. The sentence after the link starts on a new line. No quote.
>
> **Phone-only leads:** label `needs`, with `need` = "Phone only: walk in or call." Write the message so it can be texted or emailed after he
> has talked to them.

**Report**
> Put all six weaknesses, and what you changed for each, under `Weakest:`. Add `Compare:` and `Loved for:` lines. A report without them isn't done.

## 5. Checker changes

`check.mjs` missed real faults. It now also reports:
- letters cut off by a tight line height
- a phone hero that reuses the desktop image
- phone and directions links under 44 px tall on phones
- quotes with a coloured left bar, and small labels above headings
- "to confirm" or "TBC" on the page
- a phone number written more than four times
- text contrast, where the background is a plain colour. Text over photos and gradients is still yours to judge
- the button colour used on things nobody can click, and a hero with no solid button
- how much of the page is strong colour, not counting photos
- two more sizes: 1366×650 (a small laptop) and 1920×1080

Two of its own faults are fixed. Its full-page screenshots could drop animated text (Blossom's intro line looked blank when it wasn't), and a
slow image could be reported as broken. Full-page pictures are now taken with reduced motion on, so **a blank area in one is a real fault**.

It also saves `1440-squint.png`, the page blurred, which shows what the eye lands on first. The script can't judge that picture, and it missed
Heather's glowing words because they're a different red from the button. Look at it yourself.

`compare.mjs` is new. It puts your page beside the live ones and reports a hero, review layout or heading font that's already used. On these
three pages it finds the shared heroes, the shared review rows and the shared font in 2.3. `check.mjs` catches Blossom's quote bars. That all three
directions were the same idea is something only you can notice.

Neither script can tell a fake photo, a weak idea or a dull page. That's your job, and it's where this round failed.

## 6. Per-site notes for the rework

**Café Algarve. Closest. Fix this one first.**
- Keep the red awning in the hero, the mint and the natas photo. Below the hero, take the red off headings, day tiles and the footer,
  so the button is the only red thing left. Fix the cut-off name in the bar.
- New hero layout, and different lettering from Hi-Light's.
- Make the salted cod and the neighbourhood regulars the two big sections. Drop water, pop and the espresso machine line.
- Replace the sausage and pie photos. New review layout. Day tiles that don't look like buttons.

**Blossom Market. Good sign, too much flyer.**
- Keep their yellow, green and red, and the hero bouquet. Use the yellow big once, calm the rest, and keep red for the button only. Let the flowers take up far more of the page than the lettering.
- Say they deliver and take phone orders, near the top.
- Give house plants a real section, with a plant you can generate convincingly (a pothos or a succulent, not an orchid).
- Replace the reviews block and the "Hours to confirm" note. Cut the corner store to one line.

**Heather's Hair Design. Needs the most work.**
- Keep the neon and the grille, but only the name glows. Nothing below the hero glows brighter than the button. Use real script lettering on a true curve.
- Hair first, then beauty services in one short line. Give colour its own section.
- Drop both salon photos. Show one finished haircut from behind, on a plain wall, or go with type only.
- Make the sections below the hero feel like the same place. Right now the neon stops and a standard page starts.

**Also:** Hi-Light's contact number is under 44 px tall at 320 and 360 px. Calabria uses its button red on menu headings and small text, so the
buttons blend in. Giancarlo's passes the new checker.

## 7. Before you call any mockup done

- [ ] `check.mjs` prints "No errors found." and `compare.mjs` prints "No measured match.", both on the **live** link
- [ ] On every screen of `1440-squint.png`, the eye lands on the photo, graphic or button you chose
- [ ] All six image questions answered in writing for every generated image
- [ ] Top two things customers praise are in the top half of the page
- [ ] Six weaknesses and their fixes are in the report
- [ ] The message has one detail only that owner would recognise, and there's a way to send it
- [ ] Labelled READY only if Harrison could send it without changing anything
