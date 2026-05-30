import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    contentDispositionType: "inline",
    formats: ["image/webp"],
    unoptimized: true,
  },
};

export default nextConfig;
