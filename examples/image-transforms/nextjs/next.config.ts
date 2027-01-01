import type { NextConfig } from "next";

/**
 * Lets Next.js resize pictures from Vumbnail.
 *
 * @see {@link https://vumbnail.com/examples/image-transforms/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "vumbnail.com" }],
  },
};

export default config;
