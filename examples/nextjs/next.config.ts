import type { NextConfig } from "next";

/**
 * Lets Next.js load Vumbnail pictures. Only needed if you take out
 * "unoptimized".
 *
 * @see {@link https://vumbnail.com/docs/nextjs/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "vumbnail.com" }],
  },
};

export default config;
