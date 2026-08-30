import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://ultrabrush.com.au",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/privacy") && !page.includes("/terms"),
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date(),
      serialize(item) {
        if (item.url === "https://ultrabrush.com.au/") {
          item.priority = 1.0;
          item.changefreq = "weekly";
        } else if (item.url.includes("/services")) {
          item.priority = 0.9;
          item.changefreq = "weekly";
        } else if (item.url.includes("/contact") || item.url.includes("/gallery")) {
          item.priority = 0.8;
        }
        return item;
      },
    }),
  ],
  build: {
    format: "directory",
  },
});
