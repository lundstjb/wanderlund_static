// Fail the build if a page's title or meta description is too long for search
// results, or if it has no social preview image.
//
// Runs on the built site, so it sees the final titles after Layout adds the
// " | Wanderlund" suffix. Pages marked noindex are skipped.
//
// Usage: node scripts/check-meta.mjs [dist]

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

const ENTITIES = { "&amp;": "&", "&quot;": '"', "&lt;": "<", "&gt;": ">" };

/** @param {string} text */
function decode(text) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&(amp|quot|lt|gt);/g, (m) => ENTITIES[m]);
}

/**
 * List the metadata problems on one built page.
 * @param {string} html
 * @param {string} path Site path, used in messages.
 * @returns {string[]}
 */
export function checkPage(html, path) {
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) return [];
  const problems = [];
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  if (title.length > MAX_TITLE) {
    problems.push(`${path}: title is ${title.length} chars (max ${MAX_TITLE})`);
  }
  if (description.length > MAX_DESCRIPTION) {
    problems.push(`${path}: description is ${description.length} chars (max ${MAX_DESCRIPTION})`);
  }
  if (!/<meta property="og:image" content="[^"]+"/.test(html)) {
    problems.push(`${path}: missing og:image`);
  }
  return problems;
}

/** @param {string} dir @returns {string[]} */
function listPages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listPages(path);
    return name === "index.html" ? [path] : [];
  });
}

function main() {
  const root = process.argv[2] ?? "dist";
  const pages = listPages(root);
  const problems = pages.flatMap((file) => {
    const sitePath = "/" + relative(root, file).split(sep).join("/").replace(/index\.html$/, "");
    return checkPage(readFileSync(file, "utf8"), sitePath);
  });
  for (const problem of problems) console.log(`::error::${problem}`);
  if (problems.length > 0) {
    console.error(`\n${problems.length} metadata problem(s). See the list above.`);
    process.exit(1);
  }
  console.log(`Metadata OK on ${pages.length} pages.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
