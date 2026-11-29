import type { NextConfig } from "next";

// Static export for GitHub Pages (https://aliramdhan.github.io).
// cacheComponents / partialPrefetching are intentionally off: they rely on a
// server to stream dynamic content, which a static export doesn't have.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
