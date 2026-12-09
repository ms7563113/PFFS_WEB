import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 사진 위주 사이트라 기본(75)보다 높은 90을 사용 — src/lib/media.ts 의 IMAGE_QUALITY
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
