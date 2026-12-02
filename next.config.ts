import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Photography is the product here: serve modern formats, and allow a
    // higher quality step for the large hero and feature images (92 is the hero bride's).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 92],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920, 2400],
  },
  async redirects() {
    return [
      // The women's edit is the home page.
      { source: "/women", destination: "/", permanent: true },
      { source: "/mens", destination: "/men", permanent: true },
    ];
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
