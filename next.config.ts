import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 사진 위주 사이트라 기본(75)보다 높은 90을 사용 — src/lib/media.ts 의 IMAGE_QUALITY
    qualities: [75, 90],
    // AVIF는 제품 표면 질감을 뭉개서 WebP만 사용
    formats: ["image/webp"],
  },
};

export default nextConfig;
