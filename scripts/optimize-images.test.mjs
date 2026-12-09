import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { afterEach, describe, expect, it } from "vitest";
import { optimizeFile, shouldResize } from "./optimize-images.mjs";

describe("shouldResize", () => {
  it("resizes a full-size camera photo", () => {
    expect(shouldResize({ width: 5327, height: 4000, size: 23_200_000 })).toBe(true);
  });

  it("leaves an image already within limits", () => {
    expect(shouldResize({ width: 1600, height: 1067, size: 400_000 })).toBe(false);
  });
});

describe("optimizeFile", () => {
  let dir;
  afterEach(() => dir && rmSync(dir, { recursive: true, force: true }));

  it("shrinks to a 2000px long edge, then skips on a second run", async () => {
    dir = mkdtempSync(join(tmpdir(), "optimize-"));
    const file = join(dir, "photo.jpg");
    await sharp({ create: { width: 3000, height: 2000, channels: 3, background: "#888" } })
      .jpeg()
      .toFile(file);

    const first = await optimizeFile(file);
    expect(first).not.toBeNull();
    const meta = await sharp(file).metadata();
    expect(Math.max(meta.width, meta.height)).toBe(2000);

    expect(await optimizeFile(file)).toBeNull();
  });
});
