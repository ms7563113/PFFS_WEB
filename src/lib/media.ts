import fs from "node:fs";
import path from "node:path";
import type { L } from "./i18n";

export type MediaItem = {
  /** public 폴더 기준 경로. 예: /images/pica/hero.jpg — 파일이 없으면 자리표시 박스가 보입니다 */
  src: string;
  /** 가로/세로 비율. 예: "3/2", "4/5", "16/9" */
  ratio?: string;
  alt?: L;
  caption?: L;
};

/** 빌드/렌더 시점에 public 폴더에 실제 파일이 있는지 확인 */
export function mediaExists(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

/** next/image 품질 — next.config.ts 의 images.qualities 에 들어 있어야 함 */
export const IMAGE_QUALITY = 90;

export const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);
