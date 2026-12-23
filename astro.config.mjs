// @ts-check
import { existsSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { includeInSitemap } from "./src/lib/sitemap.ts";

// `astro dev` returns 404 for folders in public/ (such as /jackson-flat-3d/),
// although the built site serves their index.html. Do the same in dev.
const publicFolderIndex = {
  name: "public-folder-index",
  hooks: {
    "astro:config:setup": ({ config, command, updateConfig }) => {
      if (command !== "dev") return;
      updateConfig({
        vite: {
          plugins: [
            {
              name: "public-folder-index",
              configureServer(server) {
                server.middlewares.use((req, _res, next) => {
                  const [path, query] = (req.url ?? "").split("?");
                  if (
                    /^\/[\w-]+(\/[\w-]+)*\/$/.test(path) &&
                    existsSync(new URL(`.${path}index.html`, config.publicDir))
                  ) {
                    req.url = `${path}index.html${query ? `?${query}` : ""}`;
                  }
                  next();
                });
              },
            },
          ],
        },
      });
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: "https://www.wanderlund.com",
  integrations: [
    publicFolderIndex,
    sitemap({
      filter: includeInSitemap,
      // Standalone pages in public/, which Astro does not list by itself.
      customPages: [
        "https://www.wanderlund.com/jackson-flat-3d/",
        "https://www.wanderlund.com/white-lily-3d/",
        "https://www.wanderlund.com/lilys-landing-3d/",
        "https://www.wanderlund.com/sokno-101-3d/",
      ],
    }),
  ],
});
