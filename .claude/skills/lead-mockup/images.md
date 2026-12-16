# HK image service (for Duet)

`https://hk-images.keen-ha.workers.dev`: Harrison's Cloudflare Worker. It runs FLUX image models
on his free Workers AI allowance and looks up business facts on Google Places. The key is in
the environment variable `HK_IMAGE_KEY`. Never print it, write it to a file, or put it in a
commit or report: this repo is public.

## Generate an image

```bash
mkdir -p /tmp/<slug>-raw
python3 - <<'PY' > /tmp/req.json
import json; print(json.dumps({
  "prompt": "Photograph of ...",   # see the template in review-round-1.md
  "width": 2048, "height": 1152,   # multiples of 16, 256–2048
  "model": "klein-4b",             # default; see Models
}))
PY
curl -sS -o /tmp/<slug>-raw/gen-hero.jpg -w '%{http_code}\n' \
  -X POST https://hk-images.keen-ha.workers.dev/image \
  -H "authorization: Bearer $HK_IMAGE_KEY" -H 'content-type: application/json' -d @/tmp/req.json
```

A `200` returns a JPEG at exactly the size you asked for. Anything else returns JSON with `error`.
To get a different take on the same prompt, add `"seed": <any integer>`.

## Budget: about 10,000 neurons a day, shared, reset at 00:00 UTC (4 PM Vancouver)

When it runs out, `/image` answers **429**. Stop generating at that point and use the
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

Then convert: WebP, quality 85–90, metadata stripped, saved under `<slug>/assets/gen-*.webp`.
Keep the JPEGs in /tmp and out of the repo.

## Google Places facts (`POST /places`)

`GET /` shows `"places": true` once Harrison adds his Google key. Until then, `/places` answers 503.

```bash
curl -sS -X POST https://hk-images.keen-ha.workers.dev/places \
  -H "authorization: Bearer $HK_IMAGE_KEY" -H 'content-type: application/json' \
  -d '{"query":"cafes on Commercial Drive Vancouver"}'
```

Each search returns up to 20 businesses: name, type, status, address, phone, `website` (`null` =
no website), hours, rating, review count, Maps link. Pass `nextPageToken` back as `pageToken` for the next 20.
- **Use it to find leads** (`website: null` and `status: OPERATIONAL` = a priority 1 lead) and to
  check facts (hours, phone, whether it's still open).
- **Budget: ~30 searches a day** (a hard cap Google enforces). Use 1–3 per lead.
- It never returns review text or photos, by design. Google's terms forbid copying those onto
  our pages. Quotes still come from the full review pages, and photos from their own channels.
