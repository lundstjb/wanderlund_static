// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { includeInSitemap } from "./src/lib/sitemap.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://www.wanderlund.com",
  integrations: [sitemap({ filter: includeInSitemap })],
});
