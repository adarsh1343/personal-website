import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let phones and other devices on the same network use the dev server by IP
  // (e.g. http://10.226.73.113:3000). Without this, Next blocks the dev
  // scripts and live-reload socket for any host but localhost, so the page
  // never becomes interactive. Private network ranges only; dev server only.
  allowedDevOrigins: ["10.*.*.*", "192.168.*.*", "172.*.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
