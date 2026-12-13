import fs from "node:fs";
import path from "node:path";
import type { L } from "./i18n";

export type MediaItem = {
  /** public 폴더 기준 경로. 예: /images/pica/hero.jpg — 파일이 없으면 자리표시 박스가 보입니다 */
  src: string;
  /** 가로/세로 비율. 예: "3/2", "4/5", "16/9" */
  ratio?: string;
  /** 플립북: 이 사진들이 빠르게 넘어가며 하나의 타일로 보입니다 (첫 프레임 = src) */
  frames?: string[];
  /** 영상 파일 경로 (src 는 포스터 사진). 상세 화면에서 소리와 함께 재생됩니다 */
  video?: string;
  alt?: L;
  caption?: L;
  /** 커서를 올리면 바뀌어 보일 사진 (같은 비율로 미리 잘라 둔 파일) */
  hover?: string;
};

/** 빌드/렌더 시점에 public 폴더에 실제 파일이 있는지 확인 */
export function mediaExists(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

export { IMAGE_QUALITY } from "./image-quality";

export const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);
