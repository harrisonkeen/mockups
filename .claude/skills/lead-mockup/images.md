# HK image service (for Duet)

`https://hk-images.keen-ha.workers.dev` is Harrison's Cloudflare Worker. It runs FLUX image
models on his free Workers AI allowance and looks up business facts on Google Places.

**No key.** The repo is the credential: you commit the prompts to your `claude/...` branch, and
the Worker reads them from GitHub itself. It only runs prompts that are committed in
`harrisonkeen/mockups` at a branch's latest commit, and anything sent in the request body
besides `branch`, `slug` and `name` is ignored.

## 1. Write the request file

`.image-requests/<slug>.json` at the repo root (a dot folder, so it is never published to Pages):

```json
{
  "images": [
    { "name": "gen-hero", "prompt": "Photograph of ...", "width": 2048, "height": 1152 },
    { "name": "gen-hero-tall", "prompt": "Photograph of ...", "width": 1152, "height": 2048 },
    { "name": "gen-soup", "prompt": "Photograph of ...", "width": 1536, "height": 1024, "seed": 7 }
  ],
  "places": ["cafes on Commercial Drive Vancouver"]
}
```

- `name` must match `gen-<words>` and becomes the file name (`gen-soup` → `assets/gen-soup.webp`).
- Each image takes `prompt`, `width` and `height` (multiples of 16, 256–2048), plus optional
  `model` (default `klein-4b`, see Models) and `seed`. Write prompts from the template in review-round-1.md.
- **To re-roll an image**, change its `seed` (or prompt), then commit and push again. An unchanged
  entry returns the same cached image for free.

## 2. Commit, push, then call

```bash
git add .image-requests/<slug>.json
git -c user.name="Harrison Keen" -c user.email="62984420+Sylennce@users.noreply.github.com" \
  commit -m "Image requests: <slug>"
git push -u origin HEAD
BR=$(git branch --show-current); mkdir -p /tmp/<slug>-raw
for n in gen-hero gen-hero-tall gen-soup; do
  curl -sS -o /tmp/<slug>-raw/$n.jpg -w "$n %{http_code}\n" -X POST \
    https://hk-images.keen-ha.workers.dev/duet/image -H 'content-type: application/json' \
    -d "{\"branch\":\"$BR\",\"slug\":\"<slug>\",\"name\":\"$n\"}"
done
```

A `200` returns a JPEG at exactly the size you asked for. Anything else returns JSON with an
`error` that says what to fix (not pushed yet, name not in the file, bad size). The Worker reads
the branch's latest commit, so always push before you call. Header `x-cache: hit` means the image came from the cache.

## Budget: about 10,000 neurons a day, shared, reset at 00:00 UTC (4 PM Vancouver)

When it runs out, `/duet/image` answers **429**. Stop generating at that point and use the
"Image pass needed" fallback in review-round-1.md. Don't retry in a loop. Cost depends on output
size in 512 px tiles:

| Use | Size | klein-4b cost |
|---|---|---|
| Desktop hero | 2048×1152 | ~313 |
| Phone hero (its own generation, never a crop) | 1152×2048 | ~313 |
| Section image | 1536×1024 | ~156 |
| Card / square | 1024×1024 | ~104 |

A typical mockup (2 heroes + 6 section/card images, a few re-rolls) costs ~1,500–2,000, so the
allowance covers about 5 mockups a day. The response header `x-neurons-estimate` shows each image's cost.

## Models

- `klein-4b` (FLUX.2 klein 4B): **use this.** Photoreal, ~4 s an image.
- `klein-9b`: a little richer, but ~1,550 per image (about 6 a day). Use it only for a hero that
  klein-4b has failed twice.
- `schnell` (FLUX.1): cheap and older, with a fixed 1024 px size. Last resort.
- `lucid-origin`: never. One hero would use most of the day.

## Check every image before using it

Open each file and look at it. Regenerate (new seed, adjusted prompt) when you see:
- **Lettering.** Signs, menus or window text come out as gibberish ("ESBRESA"). Keep shopfronts
  and signs out of frame, or far out of focus, and say "no signage" in the prompt.
- Melted or doubled objects, warped cups and cutlery, extra handles, impossible table shapes.
- Two images in the set that look like the same photo (see review-round-1.md, mistake 1).

Open each image at full size and answer in writing:
1. **Would someone who does this job laugh?** Check that every tool, machine, dish and technique is the right one.
   Search for a real photo of the tool and compare.
2. **Is it local?** Left-hand-drive cars, North American plates, sockets, doors and streets.
3. **Is any part malformed?** Panel gaps, handles, fuel doors, fingers, cutlery, lettering of any size.
4. **Does it show what the text beside it says?** A photo for "estimates" needs visible damage.

5. **Is anything behind the subject?** A room, window, shelf, stall or street that isn't theirs is a "no".
6. **Shown small, does it look like something else?** Shrink it to 300 px. Hair that looks like a broom is a "no".

Write the six answers for every image in the report, one line per image. One "no" means re-roll. After two failed re-rolls, change the subject.

Then convert: WebP, quality 85–90, metadata stripped, saved under `<slug>/assets/gen-*.webp`.
Keep the JPEGs in /tmp and out of the repo.

## Google Places facts (`POST /duet/places`)

`GET https://hk-images.keen-ha.workers.dev/health` shows `"places": true` once Harrison adds his
Google key. Until then, `/duet/places` answers 503. Add the exact query to the `places` list in
the request file, push, then:

```bash
curl -sS -X POST https://hk-images.keen-ha.workers.dev/duet/places -H 'content-type: application/json' \
  -d "{\"branch\":\"$BR\",\"slug\":\"<slug>\",\"query\":\"cafes on Commercial Drive Vancouver\"}"
```

Each search returns up to 20 businesses: name, type, status, address, phone, `website` (`null` =
no website), hours, rating, review count, Maps link. Send the returned `nextPageToken` as `"pageToken"` for the next 20.
- **Use it to find leads** (`website: null` and `status: OPERATIONAL` = a priority 1 lead) and to
  check facts (hours, phone, whether it's still open). For a lead search before you have a slug,
  use a request file named after the area, e.g. `.image-requests/leads-commercial-drive.json`.
- **Budget: ~30 searches a day across everything** (a hard cap Google enforces), and each committed
  query runs at most 3 times a day. Save the results in your notes; don't re-run a query.
- It never returns review text or photos, by design. Google's terms forbid copying those onto
  our pages. Quotes still come from the full review pages, and photos from their own channels.
