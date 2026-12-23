import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";

export default defineConfig({
  site: "https://www.ggappraisals.com",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  markdown: {
    processor: satteri({
      features: { smartPunctuation: false },
    }),
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/component-test"),
    }),
  ],
});
