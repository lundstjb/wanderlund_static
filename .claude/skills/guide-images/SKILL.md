---
name: guide-images
description: How to choose, source, credit and describe photos for wanderlund.com guides. Use when drafting any guide.
---

# Guide images

Every guide gets a hero photo (frontmatter `image`) and, where it helps the reader, one or two inline photos. Photos show something the text describes. Do not add pictures for decoration.

## Where photos may come from

1. **Wanderlund's own photos** in public/images/ (property photos listed in src/data/properties.ts, and public/images/knoxville-skyline.jpg). Use them in place, no copying. Prefer them whenever the guide is about one of our homes.
2. **Wikimedia Commons**, for public landmarks and places we do not own photos of (a stadium, a district, a trail). Only files with a free license that allows reuse: CC0, public domain, CC BY, CC BY-SA. Never "fair use" files, never non-commercial or no-derivatives licenses.

No other source. No stock sites, no search-engine images, no photos from venue or news sites, no generated images.

## Sourcing a Commons photo

1. Search commons.wikimedia.org for the subject and open the file page. Read the license, author and the description.
2. Confirm the photo shows what you will say it shows, and that it is recent enough not to mislead (a stadium before a renovation, a closed business).
3. Download with the script, never with curl: `node scripts/fetch-commons-image.mjs "<File name on Commons>" <slug>-<subject>.jpg`. The output name is lowercase letters, digits and hyphens, with a .jpg, .png or .webp extension matching the file. The script saves into public/images/guides/, accepts only Wikimedia hosts, and keeps the file under 400 KB. It prints the path and size. If it fails, pick another photo.
4. Record the credit exactly: `Photo: <author>, <license name>, via Wikimedia Commons`, and the Commons file page URL as `creditUrl`. Both are mandatory for any downloaded photo; the build fails without a credit.

## Writing the frontmatter

```yaml
image:
  src: /images/guides/vols-game-day-neyland.jpg
  alt: Neyland Stadium from the river on a fall afternoon, orange seats filling the lower bowl
  credit: "Photo: Author Name, CC BY-SA 4.0, via Wikimedia Commons"
  creditUrl: https://commons.wikimedia.org/wiki/File:Example.jpg
```

- `src` must be a file that exists under public/. The build fails otherwise.
- `alt` describes what you can see, in one sentence, 10 to 125 characters (the build enforces the range). Open the image with the Read tool and describe it; do not guess from the filename. No "image of" or "photo of".
- Leave `credit` out only for Wanderlund's own photos already in the repo (property photos, the skyline).

## Inline photos

Use plain Markdown: `![alt text](/images/...)`. For a Commons photo, add a line directly below it in italics with the same credit text. At most two inline photos. Never place a photo between a heading and its first sentence.

## Choosing

- Neighborhood, city or "where to stay" guides lead with a place, not a room: `public/images/knoxville-skyline.jpg` (the Sunsphere at dusk) or a free-licensed Commons photo of the area. Reserve room and exterior photos of a home for guides about that one home, and use them inline near the recommendation.
- Hero: wide, bright, one clear subject. The page crops it to 3:2 so keep the subject central.
- For a guide about a home or neighborhood stay, lead with a room or exterior of the matching home.
- For a landmark guide (stadium, venue, trail), lead with the landmark and put a home photo inline near the recommendation.
- Do not show identifiable people close up, license plates or street numbers. Never use a photo that reveals an exact home address.

## PR body

Add a "Images" section: for each photo, the file, where it came from (own photo path, or Commons file page URL), the author, the license, and what the alt text says. The owner checks licenses before merging.
