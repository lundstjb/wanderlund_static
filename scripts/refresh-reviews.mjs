// Refresh each property's review count and average from Hospitable.
//
// Updates only `count`, `average` and `asOf` inside each property's `reviews`
// block in src/data/properties.ts. Excerpts stay hand-picked: new 5-star
// public reviews are listed in the PR body for the owner to choose from.
// Private guest feedback is never read into the output.
//
// Usage: HOSPITABLE_TOKEN=... node scripts/refresh-reviews.mjs [--body-file path]

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const API = "https://public.api.hospitable.com/v2";
const DATA_FILE = "src/data/properties.ts";

/** Site slug -> Hospitable property UUID. Add a line when a property is added. */
export const PROPERTY_UUIDS = {
  "jackson-flat-old-city-knoxville": "32cfa1fb-46a9-4f77-912a-ae6103332bfa",
  "white-lily-old-city-knoxville": "c91f5baa-71c4-44e7-8f88-d1cba2d2d41a",
  "sokno-101": "1a17bc55-00f2-4da3-b8b9-264a40d7713c",
  "lilys-landing-old-city-knoxville": "ea930efa-481c-46fd-8245-e3a19c181994",
};

/**
 * Count and average of star ratings, ignoring reviews without one.
 * @param {{ public?: { rating?: number | null } }[]} reviews
 */
export function summarize(reviews) {
  const ratings = reviews.map((r) => r.public?.rating).filter((n) => typeof n === "number" && n > 0);
  if (ratings.length === 0) return null;
  const average = ratings.reduce((a, b) => a + b, 0) / ratings.length;
  return { count: ratings.length, average: Math.round(average * 100) / 100 };
}

/** "December 2026" */
export function monthLabel(date) {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** TypeScript number literal that keeps one decimal, e.g. 5 -> "5.0". */
function formatAverage(n) {
  return Number.isInteger(n) ? n.toFixed(1) : String(n);
}

/**
 * Rewrite count/average/asOf in one property's reviews block.
 * Returns the source unchanged if the slug or its reviews block isn't found.
 * @param {string} source
 * @param {string} slug
 * @param {{ count: number, average: number, asOf: string }} stats
 */
export function updateReviewStats(source, slug, stats) {
  const slugAt = source.indexOf(`slug: "${slug}"`);
  if (slugAt === -1) return source;
  const nextSlug = source.indexOf("slug: ", slugAt + 1);
  const end = nextSlug === -1 ? source.length : nextSlug;
  const block = source.slice(slugAt, end);
  if (!/reviews:\s*\{/.test(block)) return source;
  const updated = block
    .replace(/(reviews:\s*\{\s*count:\s*)\d+/, `$1${stats.count}`)
    .replace(/(average:\s*)[\d.]+/, `$1${formatAverage(stats.average)}`)
    .replace(/(asOf:\s*)"[^"]*"/, `$1"${stats.asOf}"`);
  return source.slice(0, slugAt) + updated + source.slice(end);
}

/**
 * Current count and average for a slug, or null if it has no reviews block.
 * @param {string} source
 * @param {string} slug
 */
export function readReviewStats(source, slug) {
  const slugAt = source.indexOf(`slug: "${slug}"`);
  if (slugAt === -1) return null;
  const nextSlug = source.indexOf("slug: ", slugAt + 1);
  const block = source.slice(slugAt, nextSlug === -1 ? undefined : nextSlug);
  const m = block.match(/reviews:\s*\{\s*count:\s*(\d+),\s*average:\s*([\d.]+)/);
  return m ? { count: Number(m[1]), average: Number(m[2]) } : null;
}

/**
 * Reasons a refresh needs a human look before merging, or [] if it looks normal.
 * Counts only grow, and averages move slowly; anything else suggests a data problem.
 * @param {{ count: number, average: number }} before
 * @param {{ count: number, average: number }} after
 */
export function sanityIssues(before, after) {
  const issues = [];
  if (after.count < before.count) issues.push(`count fell from ${before.count} to ${after.count}`);
  if (Math.abs(after.average - before.average) > 0.1)
    issues.push(`average moved from ${before.average} to ${after.average}`);
  return issues;
}

/** Excerpt texts already shown for a slug, so they aren't suggested again. */
function excerptTexts(source, slug) {
  const slugAt = source.indexOf(`slug: "${slug}"`);
  const nextSlug = source.indexOf("slug: ", slugAt + 1);
  const block = source.slice(slugAt, nextSlug === -1 ? undefined : nextSlug);
  return [...block.matchAll(/text:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
}

async function fetchReviews(uuid, token) {
  const all = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`${API}/properties/${uuid}/reviews?per_page=100&page=${page}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`Hospitable ${res.status} for ${uuid}: ${await res.text()}`);
    const json = await res.json();
    all.push(...json.data);
    if (!json.meta || json.meta.current_page >= json.meta.last_page) return all;
  }
}

async function main() {
  const token = process.env.HOSPITABLE_TOKEN;
  if (!token) throw new Error("Set HOSPITABLE_TOKEN");
  const bodyIdx = process.argv.indexOf("--body-file");
  const bodyFile = bodyIdx > -1 ? process.argv[bodyIdx + 1] : null;
  const flagIdx = process.argv.indexOf("--flag-file");
  const flagFile = flagIdx > -1 ? process.argv[flagIdx + 1] : null;
  const problems = [];

  let source = readFileSync(DATA_FILE, "utf8");
  const asOf = monthLabel(new Date());
  const lines = [];
  const candidates = [];

  for (const [slug, uuid] of Object.entries(PROPERTY_UUIDS)) {
    const reviews = await fetchReviews(uuid, token);
    const stats = summarize(reviews);
    if (!stats) {
      lines.push(`- ${slug}: no rated reviews returned, left unchanged`);
      continue;
    }
    const current = readReviewStats(source, slug);
    if (!current) {
      lines.push(`- ${slug}: not updated (no reviews block in ${DATA_FILE}); Hospitable has ${stats.average} from ${stats.count}`);
      continue;
    }
    const issues = sanityIssues(current, stats);
    problems.push(...issues.map((i) => `${slug}: ${i}`));
    source = updateReviewStats(source, slug, { ...stats, asOf });
    lines.push(
      `- ${slug}: ${current.average} from ${current.count} -> ${stats.average} from ${stats.count}` +
        (issues.length ? ` (check: ${issues.join("; ")})` : ""),
    );

    const shown = new Set(excerptTexts(source, slug));
    const cutoff = Date.now() - 90 * 24 * 3600 * 1000;
    for (const r of reviews) {
      const text = r.public?.review?.trim();
      if (r.public?.rating !== 5 || !text || text.length < 80 || shown.has(text)) continue;
      if (Date.parse(r.reviewed_at) < cutoff) continue;
      const platform = r.platform === "vrbo" ? "VRBO" : r.platform === "airbnb" ? "Airbnb" : r.platform;
      candidates.push(`- **${slug}** (${platform}, ${monthLabel(new Date(r.reviewed_at))}): ${text.replace(/\s+/g, " ")}`);
    }
  }

  writeFileSync(DATA_FILE, source);
  console.log(lines.join("\n"));
  if (flagFile && problems.length) writeFileSync(flagFile, problems.join("\n"));

  if (bodyFile) {
    const body = [
      `Monthly refresh of review counts and averages from Hospitable, as of ${asOf}.`,
      "",
      ...lines,
      "",
      problems.length
        ? `**Not merged automatically.** These changes are unusual, so please compare them with Airbnb and VRBO before merging:\n\n${problems.map((p) => `- ${p}`).join("\n")}`
        : "Only `count`, `average` and `asOf` changed. This PR merges itself once tests and the build pass.",
      "",
      candidates.length
        ? "### New 5-star reviews you could feature\n\nNot added automatically. To feature one, copy it into the property's `excerpts` in `src/data/properties.ts`, or comment `@claude add the <property> review from <month> as an excerpt`.\n\n" +
          candidates.slice(0, 12).join("\n")
        : "No new 5-star reviews long enough to feature in the last 90 days.",
    ].join("\n");
    writeFileSync(bodyFile, body);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
