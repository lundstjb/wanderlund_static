// Resize oversized photos in place so the site never ships camera originals.
//
// Each JPEG or PNG whose long edge is over 2000px, or whose file is over 1 MB,
// is re-encoded as a quality-80 JPEG no larger than 2000px on the long edge.
// Paths stay the same, so src/data/properties.ts needs no changes. Running it
// again leaves already-optimized files alone.
//
// Usage: node scripts/optimize-images.mjs [dir ...]   (default: public/images/properties)

import { readdirSync, renameSync, statSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

export const MAX_EDGE = 2000;
export const MAX_BYTES = 1_000_000;
export const QUALITY = 80;

const IMAGE = /\.(jpe?g|png)$/i;

/**
 * Whether an image is too big in pixels or bytes.
 * @param {{ width: number, height: number, size: number }} meta
 */
export function shouldResize({ width, height, size }) {
  return Math.max(width, height) > MAX_EDGE || size > MAX_BYTES;
}

/**
 * Resize one file in place.
 * @param {string} path
 * @returns {Promise<{ before: number, after: number } | null>} null when skipped.
 */
export async function optimizeFile(path) {
  const before = statSync(path).size;
  const { width = 0, height = 0 } = await sharp(path).metadata();
  if (!shouldResize({ width, height, size: before })) return null;

  const tmp = `${path}.tmp`;
  await sharp(path)
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toFile(tmp);
  const after = statSync(tmp).size;

  // Already at most 2000px but still over 1 MB: keep the original unless
  // re-encoding saves real space, so repeat runs don't degrade the photo.
  if (Math.max(width, height) <= MAX_EDGE && after > before * 0.9) {
    unlinkSync(tmp);
    return null;
  }
  renameSync(tmp, path);
  return { before, after };
}

/** @param {string} dir @returns {string[]} */
function listImages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listImages(path);
    return IMAGE.test(name) ? [path] : [];
  });
}

async function main() {
  const dirs = process.argv.slice(2);
  const files = (dirs.length ? dirs : ["public/images/properties"]).flatMap(listImages);
  let saved = 0;
  let changed = 0;
  for (const file of files) {
    const result = await optimizeFile(file);
    if (!result) continue;
    changed++;
    saved += result.before - result.after;
    console.log(`${file}: ${(result.before / 1e6).toFixed(1)} MB -> ${(result.after / 1e6).toFixed(2)} MB`);
  }
  console.log(`Resized ${changed} of ${files.length} images, saved ${(saved / 1e6).toFixed(0)} MB.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main();
