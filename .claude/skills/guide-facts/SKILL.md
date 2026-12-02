---
name: guide-facts
description: Sourcing, placeholder and travel-time rules for wanderlund.com guides. Use whenever a guide states a fact.
---

# Guide facts

A wrong fact on a hospitality site costs a booking and trust. Be specific where you can prove it and leave a placeholder where only the owner knows.

## Three kinds of fact

**1. Public facts** (venues, event schedules, city rules, what a place is). Fetch the page. Link the source inline where a reader would want it. If you cannot confirm a fact, leave it out. Prefer primary sources (city, university, venue, official schedule) over blogs.

**2. Facts already in the repo** (bedrooms, sleeps, amenities, rating, listing descriptions in src/data/properties.ts, and PRODUCT.md). Use freely and match the wording of the source. Do not stretch them: "free parking" is not "parking for four cars."

**3. Owner knowledge** (personal tips, parking instructions, check-in rules, fees, restaurant picks, game-day advice, how many homes Wanderlund manages, anything "we" did or recommend). Write `{{FILL: what the owner should supply}}` exactly in that form, inside a sentence that reads well once filled. Never invent a tip, quote, rating, number or experience. Never quote a guest review text that is not already in properties.ts.

## Travel times from our homes

Homes have rounded coordinates (about 1 km) in src/data/properties.ts under `geo`. Use them. Do not look up or publish exact addresses.

1. Find the landmark's coordinates from a fetched public source (Wikipedia, the venue, OpenStreetMap). Note the source for the PR.
2. Run `node scripts/travel-time.mjs <home lat> <home lng> <landmark lat> <landmark lng>`. It returns rounded miles, walk minutes and drive minutes.
3. Publish only the rounded figures, worded as estimates: "about a 30-minute walk" or "roughly 1.5 miles". Never "exactly" or to the minute.
4. Because the home coordinates are rounded, the true figure can differ by up to 10 or so minutes on foot. Prefer words that keep the reader safe: for a walk over 30 minutes, say it is better done by rideshare.
5. Game-day, event-night and rush-hour drive times cannot be computed. Do not state them. Write a placeholder for the owner's advice, or tell the reader to allow extra time.
6. Add every figure to the PR checklist under "Verify travel times" with the home, the landmark and the figure, so the owner can spot-check it in a map app.

## Never publish

Exact street addresses, unit numbers, door codes, guest names, private notes, or anything from Hospitable that is not already public on a listing.
