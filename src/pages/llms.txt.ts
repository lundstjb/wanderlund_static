import type { APIRoute } from "astro";
import { properties } from "../data/properties";
import { llmsSummary } from "../lib/llms";
import { publishedGuides } from "../lib/guides";

/** Plain-text site summary for AI agents, generated from property data. */
export const GET: APIRoute = async () => {
  const guides = (await publishedGuides()).map((g) => ({ slug: g.id, ...g.data }));
  return new Response(llmsSummary(properties, guides), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
