// Fail the build if any {{FILL: ...}} placeholder is left in site source.
//
// Agents draft pages with placeholders wherever a fact only the owner knows
// is needed (walk times, parking, owner results). This check keeps an
// unfinished draft from ever reaching production.
//
// Usage: node scripts/check-placeholders.mjs [dir ...]   (default: src)

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const MARKER = /\{\{FILL:([^}]*)\}\}/g;
const TEXT_EXTENSIONS = /\.(astro|md|mdx|ts|js|mjs|json|txt|html|css)$/;

/**
 * Find every placeholder in a block of text.
 * @param {string} text
 * @returns {{ line: number, note: string }[]}
 */
export function findPlaceholders(text) {
  const hits = [];
  text.split("\n").forEach((content, i) => {
    for (const match of content.matchAll(MARKER)) {
      hits.push({ line: i + 1, note: match[1].trim() });
    }
  });
  return hits;
}

/** @param {string} dir @returns {string[]} */
function listFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listFiles(path);
    return TEXT_EXTENSIONS.test(name) ? [path] : [];
  });
}

function main() {
  const dirs = process.argv.slice(2);
  const files = (dirs.length ? dirs : ["src"]).flatMap(listFiles);
  let total = 0;
  for (const file of files) {
    for (const { line, note } of findPlaceholders(readFileSync(file, "utf8"))) {
      total++;
      // GitHub Actions annotation, so each blank shows up on the PR's Files tab.
      console.log(`::error file=${file},line=${line}::Fill in before publishing: ${note}`);
    }
  }
  if (total > 0) {
    console.error(`\n${total} placeholder(s) still need real facts. See the list above.`);
    process.exit(1);
  }
  console.log(`No placeholders left in ${files.length} files.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
