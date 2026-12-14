import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Local guides for guests and owners, one Markdown file each in
 * src/content/guides/. The guides-writer agent drafts these; the file name
 * becomes the URL (/guides/<file-name>/).
 */
const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    /** At most 58 so it fits in search results; titles over 47 chars drop the " | Wanderlund" suffix. */
    title: z.string().max(58),
    /** Meta description and card summary. */
    description: z.string().min(50).max(160),
    audience: z.enum(["guest", "owner"]),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Hero photo. Must be a file committed under public/images/. */
    image: z
      .object({
        src: z
          .string()
          .startsWith("/images/")
          .refine((src) => existsSync(join("public", src)), "image file not found under public/"),
        /** Describes what the photo shows, for screen readers. */
        alt: z.string().min(10).max(125),
        /** Required for downloaded photos (under /images/guides/), for example "Photo: Name, CC BY-SA 4.0, via Wikimedia Commons". */
        credit: z.string().optional(),
        /** Link for the credit, such as the Commons file page, so the license is one click away. */
        creditUrl: z.string().url().optional(),
      })
      .refine((img) => !img.src.startsWith("/images/guides/") || Boolean(img.credit), {
        message: "images under /images/guides/ need a credit",
        path: ["credit"],
      })
      .optional(),
    /** Drafts build locally but are left out of the live site and llms.txt. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
