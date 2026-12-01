import type { APIRoute } from "astro";
import { properties } from "../data/properties";
import { llmsFull } from "../lib/llms";
import { publishedGuides } from "../lib/guides";

/** Full-text site content for AI agents, generated from property data. */
export const GET: APIRoute = async () => {
  const guides = (await publishedGuides()).map((g) => ({ slug: g.id, ...g.data }));
  return new Response(llmsFull(properties, guides), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
