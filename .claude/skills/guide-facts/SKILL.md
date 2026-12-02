---
name: guide-facts
description: Sourcing, placeholder and travel-time rules for wanderlund.com guides. Use whenever a guide states a fact.
---

# Guide facts

A wrong fact on a hospitality site costs a booking and trust. Be specific where you can prove it and leave a placeholder where only the owner knows.

## Three kinds of fact

**1. Public facts** (venues, event schedules, city rules, what a place is). Fetch the page. Link the source inline where a reader would want it. If you cannot confirm a fact, leave it out. Prefer primary sources (city, university, venue, official schedule) over blogs.

**2. Facts already in the repo** (bedrooms, sleeps, amenities, rating, listing descriptions in src/data/properties.ts, and PRODUCT.md). Use freely and match the wording of the source. Do not stretch them: "free parking" is not "parking for four cars."

**3. Owner knowledge** (check docs/owner-facts.md first; anything confirmed there can be stated as written. Otherwise: personal tips, parking instructions, check-in rules, fees, restaurant picks, game-day advice, how many homes Wanderlund manages, anything "we" did or recommend). Write `{{FILL: what the owner should supply}}` exactly in that form, inside a sentence that reads well once filled. Never invent a tip, quote, rating, number or experience. Never quote a guest review text that is not already in properties.ts.

## Match the listing wording

State a home's features in the listing's own words and no stronger. Check each one against src/data/properties.ts per home, not per group:

- "free parking" only where the listing says free (Jackson Flat, White Lily, SoKno 101). Lily's Landing says "dedicated parking"; say that.
- Name a building only where that home's listing names it. Do not carry a building name or "historic" from one home to its neighbors.
- Capacity, beds and "sleeps" come from the listing. Do not rank homes by room unless the numbers differ.
- When a group of homes shares a trait, name the exceptions ("two of the three", "all but Lily's Landing") or split the sentence by home.
- A neighborhood's character ("quiet", "lively") is a view. Attribute it ("guests describe it as quiet", "the listing promises...").
- The description and title promise only what the body delivers. If the description says "bar crawl", a section must cover it.

## Advice and opinion need a source

Every tip, recommendation or claim about how things work must trace to one of: a page you fetched, src/data/properties.ts (listing text and review excerpts), PRODUCT.md, docs/owner-facts.md, or the owner (placeholder). Otherwise cut it. Common offenders:

- Generic logistics advice: "arrive the day before", "book early", "leave early", "use a rideshare to a drop point away from the gates".
- Claims that something changes: "lanes and shuttle stops change each season", "rates vary by game".
- Descriptions of a neighborhood's character, noise or walkability. Use only what the listings and reviews say, and make the sentence say whose view it is ("guests describe it as quiet").
- Anything about a page you could not read. If a fetch fails (403, timeout), try another primary source. If none works, link the page without describing what is on it.

In the PR body, list each recommendation in the guide next to the line in properties.ts or the URL it came from.

## Time-bound facts: link, do not quote

Prices, fares, hours, gate and lot opening times, road closures, shuttle schedules, ticket rules and event line-ups expire. A guide stays live for years, and a stale number is worse than none.

- Do not quote them, even with a year attached ("for the 2025 season, parking cost $60"). Name the provider and link its current page: "KAT runs game-day shuttles from Old City; current fares and stops are on the KAT site."
- Describe that something exists (a shuttle, a parking page, a ticketing app) without its price, time or rule, unless the fact is stable (a venue's capacity, a building's location).
- Never lead a section with last season's details. If the only source is dated, link the source and say nothing else.
- Trivia that does not help the reader choose or plan (ceremony times, ticket-format rules) stays out.

## Travel times from our homes

First read docs/owner-facts.md. If it lists the home and landmark pair, use that figure word for word and do not recompute. Only compute pairs that are missing, and mark each one "unverified" in the PR checklist. List any new facts a reader would want under "Suggested additions to docs/owner-facts.md" in the PR body. Never edit that file yourself.

For pairs that are not listed:

Homes have rounded coordinates (about 1 km) in src/data/properties.ts under `geo`. Use them. Do not look up or publish exact addresses.

1. Find the landmark's coordinates from a fetched public source (Wikipedia, the venue, OpenStreetMap). Note the source for the PR.
2. Run `node scripts/travel-time.mjs <home lat> <home lng> <landmark lat> <landmark lng>`. It returns rounded miles, walk minutes and drive minutes.
3. Homes with identical coordinates (the Old City homes) share one figure. State it once for the group ("from our Old City homes") and list them together in the PR checklist. Do not repeat identical numbers home by home.
4. Publish only the rounded figures, worded as estimates: "about a 30-minute walk" or "roughly 1.5 miles". Never "exactly" or to the minute.
5. Because the home coordinates are rounded, the true figure can differ by up to 10 or so minutes on foot. Do not add advice about whether to walk or ride. State the walk and drive figures and let the reader choose.
6. Leave out walk times over 45 minutes. Give the drive time only. Also leave out walk times for any route that crosses the Tennessee River or an interstate (for example from South Knoxville to downtown or campus), because a straight-line estimate does not follow the real route. In a table, show the drive figure alone.
7. Game-day, event-night and rush-hour drive times cannot be computed. Do not state them. Write a placeholder for the owner's advice.
8. Add every figure to the PR checklist under "Verify travel times" with the home, the landmark and the figure, so the owner can spot-check it in a map app.

## Never publish

Exact street addresses, unit numbers, door codes, guest names, private notes, or anything from Hospitable that is not already public on a listing.
