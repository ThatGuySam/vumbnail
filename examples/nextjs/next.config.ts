import type { NextConfig } from "next";

// Only needed if you take out "unoptimized".
const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "vumbnail.com" }],
  },
};

export default config;
