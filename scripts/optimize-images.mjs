/**
 * 원본 사진(_originals/images)을 Figma 디자인에서 보이는 영역대로 잘라
 * 웹용 JPG/PNG로 public/images/pica 에 저장합니다.
 *
 * 실행: npm run images
 *
 * 레티나(2배) 화면 기준 해상도로 만들고, 최종 압축은 Next.js(next/image, 품질 90)가 합니다.
 *
 * 사진은 팀이 보정한 원본을 사용하고, Figma는 배치(어느 부분이 보이는지)만 참고합니다.
 * crop 값은 원본 픽셀 기준(left, top, width, height)입니다.
 * Figma에서 사진 위치를 바꾸면 이 값을 다시 계산해야 합니다.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "_originals";
const OUT = "public/images/pica";

const jobs = [
  // Figma 1748:122 — 히어로 1920×1080
  { src: "images/제품단독(4)_스튜디오_sellect.jpg", out: "hero.jpg", crop: [0, 518, 9951, 5598], width: 3840 },
  // 1752:597 — 가방 930×1068
  { src: "images/가방_스튜디오_sellect.jpg", out: "bag.jpg", crop: [1544, 0, 2739, 3146], width: 2048 },
  // 1748:10 — 삼각대 설치 (오른쪽으로 흘러나감) 1531×734
  { src: "images/삼각대 설치 _ 스튜디오_.jpg", out: "tripod.jpg", crop: [0, 792, 4840, 2320], width: 3200 },
  // 1752:602 — 잔디 930×1068
  // 원본이 업스케일본이라 Figma만큼 확대하면 흐려짐 → 같은 지점 중심으로 약 1.4배 넓게 자름
  { src: "images/DSC02804 1.png", out: "grass-wide.jpg", crop: [8601, 1740, 4800, 5512], width: 2048 },
  // 1752:604 — 코어 디테일 930×1068
  { src: "images/코어디테일(4)_스튜디오_sellect.JPG", out: "core.jpg", crop: [118, 1601, 3773, 4333], width: 2048 },
  // 1752:713 — 사람 1920×615
  { src: "images/Person_수정본.jpg", out: "person-edited.jpg", crop: [0, 291, 11174, 3579], width: 3840 },
  // 1752:598 — 그래픽 4장 (반복 애니메이션)
  { src: "images/Frame 2147227990.png", out: "graphic-1.png", width: 2048 },
  { src: "images/Frame 2147227989.png", out: "graphic-2.png", width: 2048 },
  { src: "images/Frame 2147227987.png", out: "graphic-3.png", width: 2048 },
  { src: "images/Frame 2147227988.png", out: "graphic-4.png", width: 2048 },
];

sharp.cache(false);
fs.mkdirSync(OUT, { recursive: true });

for (const job of jobs) {
  const input = path.join(SRC, job.src);
  if (!fs.existsSync(input)) {
    console.warn(`skip (없음): ${input}`);
    continue;
  }
  let img = sharp(input, { limitInputPixels: false }).rotate();
  if (job.crop) {
    const [left, top, width, height] = job.crop;
    img = img.extract({ left, top, width, height });
  }
  img = img.resize({ width: job.width, withoutEnlargement: true });
  img = job.out.endsWith(".png")
    ? img.png({ compressionLevel: 9 }) // 선 가장자리 보존을 위해 색 수 줄이지 않음
    : img.jpeg({ quality: 92, mozjpeg: true, progressive: true, chromaSubsampling: "4:4:4" });
  const info = await img.toFile(path.join(OUT, job.out));
  console.log(`${job.out}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}
