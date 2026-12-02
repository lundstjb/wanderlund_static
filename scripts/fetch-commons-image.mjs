// Download one Wikimedia Commons image into public/images/guides/.
// Usage: node scripts/fetch-commons-image.mjs "<File name on Commons>" <output-name.jpg>
// Only Wikimedia hosts (commons, upload, thumb), only jpg/png/webp, and
// the saved file is kept under MAX_BYTES by asking for smaller widths.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const OUT_DIR = "public/images/guides";
export const MAX_BYTES = 400 * 1024;
export const WIDTHS = [1600, 1200, 960, 800];
const OUT_NAME = /^[a-z0-9][a-z0-9-]*\.(jpg|jpeg|png|webp)$/;
const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

/** True when the output file name is a safe, plain image name. */
export function validOutName(name) {
  return OUT_NAME.test(name);
}

/** Commons redirect URL for a file name ("File:" prefix optional) at a width. */
export function commonsUrl(fileName, width) {
  const bare = fileName.replace(/^File:/i, "").trim().replace(/ /g, "_");
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(bare)}?width=${width}`;
}

/** True when a URL's host is one of the two Wikimedia hosts we allow. */
export function allowedHost(url) {
  const { protocol, hostname } = new URL(url);
  return protocol === "https:" && ["commons.wikimedia.org", "upload.wikimedia.org", "thumb.wikimedia.org"].includes(hostname);
}

/** True when the file extension agrees with the content type returned. */
export function extensionMatches(outName, contentType) {
  const ext = TYPES[contentType.split(";")[0].trim()];
  const want = outName.split(".").pop().replace("jpeg", "jpg");
  return ext === want;
}

async function main(fileName, outName) {
  if (!fileName || !outName || !validOutName(outName)) {
    console.error('Usage: node scripts/fetch-commons-image.mjs "<Commons file name>" <lowercase-name.jpg>');
    process.exit(1);
  }
  for (const width of WIDTHS) {
    const res = await fetch(commonsUrl(fileName, width));
    if (!res.ok) throw new Error(`Commons returned ${res.status} for ${fileName}`);
    if (!allowedHost(res.url)) throw new Error(`Redirected to a disallowed host: ${res.url}`);
    const type = res.headers.get("content-type") ?? "";
    if (!extensionMatches(outName, type)) throw new Error(`Content type ${type} does not match ${outName}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length <= MAX_BYTES || width === WIDTHS.at(-1)) {
      if (bytes.length > MAX_BYTES) throw new Error(`Still ${bytes.length} bytes at ${width}px`);
      mkdirSync(OUT_DIR, { recursive: true });
      writeFileSync(join(OUT_DIR, outName), bytes);
      console.log(JSON.stringify({ path: `/images/guides/${outName}`, bytes: bytes.length, width }));
      return;
    }
  }
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file://").href) {
  main(process.argv[2], process.argv[3]).catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
