import type { Property } from "../data/properties";

export const SUFFIX = " | Wanderlund";
/** Longest title search results show without cutting it off. */
export const MAX_TITLE = 60;
export const MAX_DESCRIPTION = 160;
/** Cut point for fallback descriptions, leaving room for the ellipsis. */
const FALLBACK_LENGTH = 155;

/** Full page title: adds the brand suffix only when the result still fits in 60 chars. */
export function pageTitle(title: string): string {
  const full = `${title}${SUFFIX}`;
  return full.length <= MAX_TITLE ? full : title;
}

/** Meta description for a property: its own, or the listing text cut at a word boundary. */
export function metaDescriptionFor(p: Property): string {
  if (p.metaDescription) return p.metaDescription;
  if (p.description.length <= MAX_DESCRIPTION) return p.description;
  const cut = p.description.slice(0, FALLBACK_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:&]+$/, "")}…`;
}
