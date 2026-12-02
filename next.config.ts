import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Next 16 requires an explicit qualities allowlist; only the default is used.
    qualities: [75],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 days: masters only change when the pipeline re-runs
  },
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
