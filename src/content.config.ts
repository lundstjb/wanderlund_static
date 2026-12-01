import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Local guides for guests and owners, one Markdown file each in
 * src/content/guides/. The guides-writer agent drafts these; the file name
 * becomes the URL (/guides/<file-name>/).
 */
const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    /** Under 60 so it fits in search results with " | Wanderlund" added. */
    title: z.string().max(58),
    /** Meta description and card summary. */
    description: z.string().min(50).max(160),
    audience: z.enum(["guest", "owner"]),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Drafts build locally but are left out of the live site and llms.txt. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
