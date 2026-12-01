import { getCollection, type CollectionEntry } from "astro:content";

export type Guide = CollectionEntry<"guides">;

/** Published guides, newest first. Drafts are left out. */
export async function publishedGuides(): Promise<Guide[]> {
  const guides = await getCollection("guides", ({ data }) => !data.draft);
  return guides.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}
