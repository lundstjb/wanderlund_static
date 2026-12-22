// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { includeInSitemap } from "./src/lib/sitemap.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://www.wanderlund.com",
  integrations: [
    sitemap({
      filter: includeInSitemap,
      // Standalone pages in public/, which Astro does not list by itself.
      customPages: ["https://www.wanderlund.com/jackson-flat-3d/"],
    }),
  ],
});
