import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local images in /public — no external domains needed yet
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
