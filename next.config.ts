import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Next 16 requires an explicit qualities allowlist; only the default is used.
    qualities: [75],
    // Most masters are Instagram frames, 1080 to 1440 px wide, and every photo renders at
    // 560 CSS px or less (1120 at 2x). Only the dim full-bleed backgrounds and the lightbox
    // ever asked for more, so 1280 is the largest width. 750 covers 412 px phones at 1.75x.
    deviceSizes: [384, 640, 750, 828, 1080, 1280],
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
