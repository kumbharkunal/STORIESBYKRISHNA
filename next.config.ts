import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Next 16 requires an explicit qualities allowlist; only the default is used.
    qualities: [75],
    // Masters are at most 2000 px (most Instagram frames 1080 to 1440), so the default
    // 2048 and 3840 widths only bloat every srcset. 750 covers 412 px phones at 1.75x.
    deviceSizes: [384, 640, 750, 828, 1080, 1280, 1600, 1920],
    imageSizes: [64, 128, 256],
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
