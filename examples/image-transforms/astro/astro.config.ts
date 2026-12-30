import { defineConfig } from "astro/config";

/**
 * Lets Astro resize pictures from Vumbnail.
 *
 * @see {@link https://vumbnail.com/examples/image-transforms/?lang=astro Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export default defineConfig({
  image: { domains: ["vumbnail.com"] },
});
