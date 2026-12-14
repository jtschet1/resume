// @ts-check
import { defineConfig } from "astro/config";

// Served by GitHub Pages at https://jtschet1.github.io/resume/.
// If you move to a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: "https://jtschet1.github.io",
  base: "/resume",
  trailingSlash: "ignore",
});
