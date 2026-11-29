import type { NextConfig } from "next";

// Static export for GitHub Pages. The repo is "aliramdhan" (a project site),
// so it is served under /aliramdhan/ — basePath must match the repo name.
// cacheComponents / partialPrefetching are intentionally off: they rely on a
// server to stream dynamic content, which a static export doesn't have.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/aliramdhan",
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
