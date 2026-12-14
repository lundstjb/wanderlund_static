import type { ImageMetadata } from "astro";

/**
 * Card photos live in src/assets/properties/<slug>.<ext> so Astro can resize
 * them and serve WebP. The originals stay in public/ for OG tags, schema and
 * carousels, which need stable URLs.
 */
const cards = import.meta.glob<ImageMetadata>(
  "../assets/properties/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

/** Return the card image for a property slug; throws so a missing file fails the build. */
export function cardImage(slug: string): ImageMetadata {
  const match = Object.entries(cards).find(([path]) =>
    path.replace(/^.*\//, "").replace(/\.[^.]+$/, "") === slug,
  );
  if (!match) {
    throw new Error(`No card image for "${slug}". Add src/assets/properties/${slug}.jpg`);
  }
  return match[1];
}
